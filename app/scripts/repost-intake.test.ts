import { expect, test } from "bun:test";
import { addRepostRows, collectReposts } from "./repost-intake";
import { parseSubpage } from "../src/data/parser/parse";
import { TOPIC_STYLES } from "../src/data/topics";

const observedAt = "2026-12-15T18:00:00Z";
const posts = Array.from({length: 88}, (_, i) => ({
  statusUrl: "https://x.com/example/status/" + (500 + i) + "?s=20",
  originalPublishedAt: "2026-10-14T23:56:40Z",
  socialContext: i % 2 ? "Bạn đã đăng lại" : "You reposted",
  text: i % 2 ? "I redesigned my website." : "",
}));

test("reposts include non-technical and media-only posts beyond 50, and exclude unrelated posts", () => {
  const batch = collectReposts([
    ...posts, {...posts[0], statusUrl: "https://x.com/newname/status/500"},
    {...posts[0], statusUrl: "https://x.com/example/status/999", socialContext:"Pinned"},
  ], new Set(["x-repost-501"]), observedAt);
  expect(batch.entries).toHaveLength(87);
  expect(batch.entries.at(-1)?.url).toBe("https://x.com/example/status/587");
  expect(batch.entries.every(e => !e.activityDay && e.capturedAt === observedAt && e.id === e.resourceId)).toBe(true);
  const known = new Set(batch.entries.map(e => e.id));
  known.add("x-repost-501");
  expect(collectReposts(posts, known, observedAt).entries).toHaveLength(0);
});

test("each automatic entry survives the Markdown round trip with its original ID and URL", () => {
  const batch = collectReposts([...posts, {...posts[0],statusUrl:"https://x.com/test/status/601",text:"GPU"}], new Set(), observedAt);
  const byId = new Map(batch.entries.map(e => [e.id,e]));
  let count = 0;
  for (const [title, rows] of batch.pages) {
    const topic = TOPIC_STYLES.find(t => t.title === title)!;
    let markdown = addRepostRows("# " + title + "\n", rows.slice(0,1));
    if (rows.length > 1) markdown = addRepostRows(markdown,rows.slice(1));
    const parsed = parseSubpage({...topic, markdown});
    expect(parsed.topic.groups).toEqual(["X reposts"]);
    for (const resource of parsed.resources) {
      expect(byId.get(resource.id)?.url).toBe(resource.url);
      expect(resource.markers.unverified).toBe(true);
      expect(resource.type).toBe("Post");
      count++;
    }
  }
  expect(count).toBe(batch.entries.length);
});
