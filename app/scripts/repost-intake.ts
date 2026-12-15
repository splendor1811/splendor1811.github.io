import type { IntakeEntry } from "../src/lib/intake-filters";
import { formatEntry } from "../src/lib/mdWriteback";
import { TOPIC_STYLES } from "../src/data/topics";

interface TimelinePost {
  statusUrl?: string | null;
  socialContext?: string;
  originalPublishedAt?: string | null;
  text?: string;
  links?: { label?: string }[];
}

// Topic hints affect filing only. Even a card with no caption gets a Library entry.
const hints: [RegExp, string][] = [
  [/decision model|\bjev\b|calibration/i, "decision-models"],
  [/audio|speech|voice|\btts\b|\basr\b/i, "voice-audio"],
  [/rl env|verifier|reward hacking/i, "rl-environments-verifiers"],
  [/reinforcement|\brl\b|rlvr|grpo|\bppo\b/i, "reinforcement-learning"],
  [/distill|fine.?tun|post.?train|alignment|\bsft\b/i, "post-training-alignment"],
  [/inference|serving|decoding|vllm|sglang|kv cache/i, "efficient-inference-serving"],
  [/distributed|parallelism|collective|fsdp/i, "distributed-parallel-training"],
  [/gpu|cuda|kernel|triton/i, "gpu-cuda-kernels"],
  [/diffusion|flow matching/i, "diffusion-flow-matching"],
  [/vision|multimodal|image model/i, "vision-multimodal"],
  [/agent|retrieval|harness/i, "agents-memory-retrieval"],
  [/benchmark|evaluation|dataset/i, "synthetic-data-evaluation"],
  [/attention|transformer|pretraining|architecture|llm|\bmoe\b/i, "llm-architecture-scaling-laws"],
  [/\bai\b|\bml\b|machine learning|research|mathematics|algorithm/i, "foundations-math"],
];

export function collectReposts(posts: TimelinePost[], known: Set<string>, checkedAt: string) {
  const seen = new Set(known);
  const entries: IntakeEntry[] = [];
  const pages = new Map<string, string[]>();
  for (const [index, post] of posts.entries()) {
    if (!["You reposted", "Bạn đã đăng lại"].includes(post.socialContext?.trim() ?? "")) continue;
    const match = post.statusUrl?.match(/^https:\/\/(?:www\.)?(?:x|twitter)\.com\/(\w{1,15})\/status\/(\d+)(?:[/?#]|$)/i);
    if (!match) throw new Error("A repost did not have a valid status link. Check the local capture.");
    const [, author, number] = match;
    const id = "x-repost-" + number;
    if (seen.has(id)) continue;
    seen.add(id);
    const context = [post.text, ...(post.links ?? []).map(l => l.label)].join(" ");
    const domainSlug = hints.find(([pattern]) => pattern.test(context))?.[1] ?? "life-career-finance";
    const topic = TOPIC_STYLES.find(t => t.slug === domainSlug)!;
    const date = post.originalPublishedAt?.slice(0,10) ?? "";
    const entry: IntakeEntry = {
      id, resourceId: id, domainSlug, status: "imported",
      capturedAt: checkedAt, sourceOrder: index + 1,
      title: "Post by @" + author + (date ? " · " + date : ""),
      url: "https://x.com/" + author + "/status/" + number,
      source: "X repost · @" + author,
      note: "Saved from the Reposts tab. Open the original post for the text and attachments. Summary pending.",
    };
    entries.push(entry);
    const rows = pages.get(topic.title) ?? [];
    rows.push(formatEntry({
      title: entry.title, url: entry.url, date, type: "Post", source: "@" + author + " on X",
      summary: entry.note, keyConcepts: [], markers: { star: false, startHere: false, unverified: true },
    }, id));
    pages.set(topic.title, rows);
  }
  return { entries, pages };
}

export function addRepostRows(markdown: string, rows: string[]) {
  const heading = "### X reposts\n";
  const at = markdown.indexOf("\n" + heading);
  const block = rows.join("\n\n");
  if (at < 0) return markdown.trimEnd() + "\n\n" + heading + "\n" + block + "\n";
  const start = at + 1 + heading.length;
  return markdown.slice(0, start) + "\n" + block + "\n" + markdown.slice(start);
}
