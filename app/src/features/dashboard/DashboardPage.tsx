import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLiveQuery } from "dexie-react-hooks";
import { Search, BookOpen, BookMarked, Repeat2, Bookmark, Layers, Library, Plus } from "lucide-react";
import { PageContainer } from "@/components/PageHeader";
import { TopicIcon } from "@/components/TopicIcon";
import { ResourceRow } from "@/components/ResourceRow";
import { Button } from "@/components/ui/primitives";
import { topics, topicBySlug, priorityQueue } from "@/lib/content";
import { useResources, useAddedTimestamps } from "@/hooks/publishing";
import { useProgressMap, useReviewCount } from "@/hooks/personal";
import { db } from "@/lib/db";
import { getIntakeOrigin, intake, latestCheck as date, reviewPeriod, reposts } from "@/lib/intake";
import { calendarLabel, captureDay, timelineGroups } from "@/lib/source-timeline";
import { compareRecentlyAdded } from "@/lib/recent";
import { cn } from "@/lib/utils";

const feeds = [
  {origin:"x", name:"X reposts", Icon:Repeat2},
  {origin:"bookmarks", name:"X bookmarks", Icon:Bookmark},
  {origin:"linkedin", name:"LinkedIn saved", Icon:BookMarked},
] as const;
const batch = intake.entries.filter(e => date && captureDay(e.capturedAt) === date);
const highlightedIds = new Set(batch.map(e=>e.resourceId).filter(Boolean));
const trending = timelineGroups(batch.filter(e=>e.domainSlug),true).slice(0,5);

export function DashboardPage() {
  const navigate = useNavigate();
  const resources = useResources();
  const addedAt = useAddedTimestamps();
  const progress = useProgressMap();
  const reviews = useReviewCount();
  const [query, setQuery] = useState("");
  const [selection,setSelection] = useState("");
  const notes = useLiveQuery(async () => (await db.notes.toArray()).filter(n => n.body.trim()).length, [], 0);
  const reading = resources.filter(r => progress.get(r.id) === "reading");
  const byUrl = new Map(resources.map(r=>[r.url,r]));
  const priorities = priorityQueue.flatMap(p=>byUrl.get(p.url) ?? []);
  const picks = [...new Set([...priorities, ...resources.filter(r=>r.markers.star)])];
  const fresh = picks.filter(r=>highlightedIds.has(r.id));
  const choices = (fresh.length ? fresh : picks).slice(0,3);
  const spotlight = choices.find(r=>r.id===selection) ?? choices.find(r=>progress.get(r.id)!=="completed") ?? choices[0];
  const recent = [...resources].sort((a,b)=>compareRecentlyAdded(a,b,addedAt)).slice(0,4);
  const topic = spotlight && topicBySlug.get(spotlight.topicSlug);

  return <PageContainer className="max-w-[1220px]">
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Reading desk</h1>
        <Link to="/sources?when=latest" className="mt-1 inline-flex min-h-10 items-center gap-2 text-sm font-semibold underline underline-offset-4 lg:hidden">
          {batch.length} new sources · {reviewPeriod}
        </Link>
      </div>
      <form onSubmit={e=>{e.preventDefault();navigate("/library"+(query.trim()?"?q="+encodeURIComponent(query.trim()):""));}}
        className="hidden w-full items-center gap-2 rounded-lg border border-border bg-surface py-0.5 pl-4 pr-1 sm:flex sm:w-80">
        <input aria-label="Search your research library" value={query} onChange={e=>setQuery(e.target.value)} placeholder={"Search "+resources.length+" resources"} className="h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"/>
        <Button type="submit" size="icon" variant="ghost" aria-label="Search library"><Search size={19}/></Button>
      </form>
    </header>

    {reading[0] && <Link className="mb-5 flex min-h-12 items-center gap-3 rounded-lg border border-border/30 bg-surface px-4 py-2 hover:border-border" to={"/resource/"+reading[0].id}>
      <BookOpen size={18}/><span className="shrink-0 text-sm font-semibold">Continue reading</span><span className="truncate">{reading[0].title}</span>
    </Link>}
    <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(280px,1fr)]">
      {spotlight && <section className="pulse-panel flex min-w-0 flex-col overflow-hidden" aria-label="Reading picks">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/30 bg-accent px-5 py-3 text-accent-foreground sm:px-6">
          <h2 className="inline-flex items-center gap-2 font-display text-xl font-semibold"><BookOpen size={19}/>Read first</h2>
          <span className="text-sm font-semibold">{fresh.length ? calendarLabel(date) : "Priority queue"}</span>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div role="group" aria-label="Choose a reading pick" className="mb-4 flex flex-wrap gap-2">
            {choices.map(r=><button key={r.id} type="button" aria-pressed={r.id===spotlight.id} onClick={()=>setSelection(r.id)}
              className={cn("min-h-11 rounded-full border px-3 text-sm font-semibold",r.id===spotlight.id?"border-foreground bg-foreground text-background":"border-border/40 hover:bg-muted")}>
              {topicBySlug.get(r.topicSlug)?.short ?? r.type}
            </button>)}
          </div>
          <div aria-live="polite">
            <p className="text-sm text-muted-foreground">{spotlight.type} · {spotlight.source}</p>
            <h3 className="mt-2 max-w-[34ch] font-display text-3xl font-semibold leading-[1.12] tracking-tight"><Link to={"/resource/"+spotlight.id} className="hover:underline">{spotlight.title}</Link></h3>
            <p className="mb-5 mt-3 max-w-[65ch] text-[17px] leading-relaxed">{spotlight.summary}</p>
          </div>
          <div className="mt-auto flex flex-wrap items-center gap-4">
            <Link to={"/resource/"+spotlight.id} className="inline-flex min-h-11 items-center rounded-lg bg-foreground px-4 font-semibold text-background">Reading notes</Link>
            <a className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4" href={spotlight.url} target="_blank" rel="noreferrer">Original {spotlight.type==="Blog"?"article":"source"}</a>
            {topic && <Link className="ml-auto inline-flex min-h-11 items-center text-sm font-semibold hover:underline" to={"/topics/"+topic.slug}>Explore topic</Link>}
          </div>
        </div>
      </section>}
      <aside className="min-w-0 rounded-xl border border-border/40 bg-surface p-5 sm:p-6">
        <h2 className="font-display text-2xl font-semibold">Latest check</h2>
        <p className="mt-1 text-base text-muted-foreground">{reviewPeriod} · {batch.length} new sources</p>
        <div className="my-4 divide-y divide-border/20 border-y border-border/20">
          {feeds.map(({origin,name,Icon})=><Link key={origin} to={"/sources?origin="+origin+"&when=latest"} className="flex min-h-14 items-center gap-3 font-semibold hover:underline">
            <Icon size={19}/>{name}<span className="ml-auto tabular-nums">{batch.filter(e=>getIntakeOrigin(e)===origin).length}</span>
          </Link>)}
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">“Reposted” shows the day you shared a post. “First seen” shows when we found it if the date is unknown.</p>
        <Link to="/sources?origin=x" className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4 hover:text-primary"><Repeat2 size={16}/>View all {reposts.length} X reposts</Link>
        <Link to="/sources?when=latest" className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border font-semibold hover:bg-muted"><Layers size={17}/>Browse by date or topic</Link>
      </aside>
    </div>

    <div className="mt-9 grid min-w-0 items-start gap-7 lg:grid-cols-[minmax(0,1.65fr)_minmax(280px,1fr)]">
      <section className="min-w-0">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 border-b border-border pb-2">
          <h2 className="font-display text-2xl font-semibold">{reading.length ? "In progress" : "Recently added"}</h2>
          <Link to={reading.length?"/library?status=reading":"/library?sort=added"} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"><Library size={16}/>View library</Link>
        </div>
        <div className="divide-y divide-border/30">{(reading.length?reading.slice(0,4):recent).map((r,index)=><ResourceRow key={r.id} resource={r} addedAt={addedAt.get(r.id)} tone={index}/>)}</div>
      </section>
      <section className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-x-3 border-b border-border pb-2">
          <h2 className="font-display text-2xl font-semibold">Topics in this update</h2>
          <Link to="/sources?when=latest&group=topic" className="inline-flex min-h-11 items-center text-sm font-semibold hover:underline">View all</Link>
        </div>
        {trending.map(({key,items})=>{
          const domain = topicBySlug.get(key);
          return domain && <Link key={key} to={"/sources?when=latest&domain="+key} className="group flex min-h-14 items-center gap-3 border-b border-border/20 py-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/30" style={{backgroundColor:domain.color+"38"}}><TopicIcon name={domain.icon} size={17}/></span>
            <span className="font-semibold group-hover:underline">{domain.title}</span>
            <span className="ml-auto tabular-nums">{items.length}</span>
          </Link>;
        })}
      </section>
    </div>
    <footer className="mt-7 flex flex-wrap items-center gap-x-6 border-t border-border py-3 text-sm font-semibold">
      {[["/graph", topics.length+" topics on the graph"],["/review",reviews.due+" due for review"],["/activity",notes+" notes"],["/library?star=1","Priority queue"]].map(([to,label])=>
        <Link key={to} to={to} className="inline-flex min-h-11 items-center hover:underline">{label}</Link>)}
      <Link to="/add" className="ml-auto inline-flex min-h-11 items-center gap-1 hover:underline"><Plus size={16}/>Save resource</Link>
    </footer>
  </PageContainer>;
}
