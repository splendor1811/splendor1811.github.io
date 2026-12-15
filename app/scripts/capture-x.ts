import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// Uses the normal, logged-in browser UI. No cookies, tokens or private APIs.
// Usage: bun scripts/capture-x.ts --tab TAB_ID [--window WINDOW_ID] [--pages 250] [--resume] [--bookmarks]
const args = process.argv.slice(2);
const bookmarks = args.includes("--bookmarks");
const tabId = args[args.indexOf("--tab") + 1];
if (!args.includes("--tab") || !tabId) throw new Error("Pass the ID of an Edge tab on the requested X page.");
const windowId = args.includes("--window") ? args[args.indexOf("--window") + 1] : undefined;
if (windowId && !/^\d+$/.test(windowId)) throw new Error("--window must be an Edge window ID");
if (!/^\d+$/.test(tabId)) throw new Error("--tab must be an Edge tab ID");
const limit = args.includes("--pages") ? Number(args[args.indexOf("--pages")+1]) : 1;
if (!Number.isInteger(limit) || limit < 1 || limit > 500) throw new Error("--pages must be 1–500");
const out = resolve(import.meta.dir, "../../.local-audit/x");
// Bound incremental checks by the previous feed, even when a new repost
// points at an old article. Bookmarks and reposts have separate histories.
const inventory = JSON.parse(readFileSync(resolve(import.meta.dir, "../../Library/intake.json"), "utf8"));
const prefix = bookmarks ? "x-bookmark-" : "x-repost-";
const known = new Set<string>(inventory.entries
  .filter((entry: {id:string})=>entry.id.startsWith(prefix))
  .map((entry: {id:string})=>entry.id.slice(prefix.length)));
const overlap = new Set<string>();
mkdirSync(out,{recursive:true});
const startedAt = new Date().toISOString();
const posts = new Map<string, unknown>();
const frames: unknown[] = [];
let originalScrollY: number | null = null;
let stopReason = "page-limit";
let noNew = 0;
const matchedPosts = new Set<string>();
let knownInSequence = 0;

function execute(javascript: string) {
  // Direct lookup avoids hundreds of Apple Events when the owner has many tabs.
  // Edge exposes Apple Event IDs as strings; numeric byId() can hang indefinitely.
  const lookup = windowId
    ? `const target=app.windows.byId(${JSON.stringify(windowId)}).tabs.byId(${JSON.stringify(tabId)});`
    : `let target=null; for(const w of app.windows()) { const matches=w.tabs.whose({id:${JSON.stringify(tabId)}})(); if(matches.length){target=matches[0];break;} }`;
  const expected = bookmarks
    ? /^https:\/\/(?:www\.)?(?:x|twitter)\.com\/i\/(?:bookmarks|history)\/?(?:[?#].*)?$/i
    : /^https:\/\/(?:www\.)?(?:x|twitter)\.com\/Splendor1811(?:\/|$|\?)/i;
  const guard = bookmarks ? `(() => {
    const selected = document.querySelector('[role="tab"][aria-selected="true"]')?.innerText.trim();
    const profile = document.querySelector('[data-testid="AppTabBar_Profile_Link"]')?.pathname;
    if (!/^\\/Splendor1811\\/?$/i.test(profile || '') ||
        (location.pathname.startsWith('/i/history') && !/^(Bookmarks|Dấu trang)$/i.test(selected || '')))
      throw Error('Expected the owner’s Bookmarks tab');
  })();` : "";
  const jxa = `const app=Application("Microsoft Edge"); ${lookup} if(!target) throw Error("Tab no longer exists"); if(!${expected}.test(target.url())) throw Error("Unexpected X page"); target.execute({javascript:${JSON.stringify(guard + javascript)}});`;
  return execFileSync("osascript",["-l","JavaScript","-e",jxa],{encoding:"utf8",timeout:25000,maxBuffer:5*1024*1024}).trim();
}

const snapshot = `JSON.stringify({url:location.href,title:document.title,scrollY:scrollY,scrollHeight:document.documentElement.scrollHeight,text:document.body.innerText.slice(-1800),articles:[...document.querySelectorAll('article[data-testid="tweet"]')].map(a=>{const date=a.querySelector('time');const status=date?.closest('a')?.href||[...a.querySelectorAll('a[href*="/status/"]')].map(x=>x.href).find(x=>/\\/status\\/\\d+$/.test(x));return {statusUrl:status||null,originalPublishedAt:date?.dateTime||null,repostedAt:null,socialContext:a.querySelector('[data-testid="socialContext"]')?.innerText.trim()||'',author:a.querySelector('[data-testid="User-Name"]')?.innerText||'',text:a.querySelector('[data-testid="tweetText"]')?.innerText||'',isTruncated:!!a.querySelector('[data-testid="tweet-text-show-more-link"]'),links:[...a.querySelectorAll('a[href]')].filter(l=>l.href.includes('/status/')||!/^https:\\/\\/(?:www\\.)?(?:x|twitter)\\.com\\//.test(l.href)).map(l=>({url:l.href,label:l.textContent})),quotedText:[...a.querySelectorAll('[data-testid="tweetText"]')].slice(1).map(t=>t.innerText)};})})`;

function save() {
  const report = {
    startedAt, finishedAt:new Date().toISOString(),
    profile:bookmarks ? "https://x.com/i/bookmarks" : "https://x.com/Splendor1811/reposts",
    coverage:{status:"unproven",stopReason,overlap:overlap.size,explanation:"Visible UI captures cannot prove complete coverage. Original tweet dates must not be treated as activity dates."},
    posts:[...posts.values()],frames
  };
  const name = `${bookmarks ? "bookmarks" : "timeline"}-${startedAt.replace(/[:.]/g,"-")}.json`;
  writeFileSync(resolve(out,name),JSON.stringify(report,null,2)+"\n");
  return resolve(out,name);
}

try {
  if (!args.includes("--resume")) {
    const initial = JSON.parse(execute("JSON.stringify({scrollY:window.scrollY,focused:document.hasFocus()})"));
    if (args.includes("--skip-focused") && initial.focused) throw new Error("Scheduled capture skipped because the repost tab is currently focused");
    if (args.includes("--preserve-scroll")) originalScrollY = initial.scrollY;
    execute("window.scrollTo({top:0,behavior:'instant'}); 'top'");
    await Bun.sleep(1600);
  }
  for(let page=0;page<limit;page++) {
    if (args.includes("--skip-focused") && JSON.parse(execute("JSON.stringify({focused:document.hasFocus()})")).focused) {
      stopReason="scheduled-capture-stopped-when-tab-became-focused";
      break;
    }
    const frame=JSON.parse(execute(snapshot));
    const observedAt=new Date().toISOString();
    let added=0;
    for(const article of frame.articles) {
      if(!article.statusUrl) continue;
      const id = article.statusUrl.match(/\/status\/(\d+)/)?.[1];
      const inFeed = bookmarks || ["You reposted", "Bạn đã đăng lại"].includes(article.socialContext);
      if (inFeed && id && !matchedPosts.has(id)) {
        matchedPosts.add(id);
        if (known.has(id)) {
          overlap.add(id);
          knownInSequence++;
        } else knownInSequence = 0;
      }
      // Keep repost and non-repost observations distinct so a pinned original
      // cannot overwrite a later repost observation of the same status.
      const key=article.statusUrl+"|"+(bookmarks ? "bookmark" : article.socialContext);
      if (bookmarks) article.savedAt = null;
      if(!posts.has(key)){posts.set(key,{...article,observedAt,timelinePage:page});added++;}
    }
    frames.push({page,observedAt,url:frame.url,scrollY:frame.scrollY,scrollHeight:frame.scrollHeight,articleCount:frame.articles.length,newCount:added});
    noNew=added?0:noNew+1;
    console.log(JSON.stringify({page,captured:posts.size,newCount:added}));
    // Old links can appear above gaps. Continue until a run of distinct
    // familiar posts spans multiple scrolling frames.
    if (known.size && knownInSequence >= Math.min(bookmarks ? 2 : 20, known.size) && (bookmarks || page >= 3)) {
      stopReason = "previous-feed-checkpoint";
      break;
    }
    // Keep a recoverable checkpoint if the browser closes or the run is interrupted.
    if(page%20===0) save();
    if(/rate limit|try again later|something went wrong|giới hạn tốc độ/i.test(frame.text) && !frame.articles.length){stopReason="browser-error-or-rate-limit";break;}
    if(noNew>=8){stopReason="no-new-visible-posts-not-proof-of-completeness";break;}
    if(page+1<limit){execute("window.scrollBy(0, Math.max(320, innerHeight * .7)); 'scrolled'");await Bun.sleep(1400);}
  }
} catch(error){stopReason="capture-error";console.error(String(error));process.exitCode=1;}
finally {
  if (originalScrollY !== null) {
    try {
      execute(`if(!document.hasFocus())window.scrollTo({top:${originalScrollY},behavior:'instant'});'restored-or-user-focused'`);
    } catch(error) { console.error(`Could not restore the repost tab position: ${String(error)}`); }
  }
}
console.log(JSON.stringify({output:save(),captured:posts.size,stopReason,complete:false}));
