import { expect, test } from "bun:test";
import { compareRecentlyAdded, formatAddedDate, formatAddedLabel, INITIAL_LIBRARY_SNAPSHOT, libraryAddedTimestamp, recentPendingReposts } from "./recent";
import type { IntakeEntry } from "./intake-filters";
import type { Resource } from "@/data/schema";
import { intake } from "./intake";
import { resources } from "./content";

const entry = (id: string, capturedAt?: string, status: IntakeEntry["status"] = "needs-review"): IntakeEntry => ({
  id, capturedAt, status, title: id, url: `https://x.com/example/status/${id.replace(/\D/g, "") || "1"}`,
  source: "X", note: "Source review pending.",
});

test("recent reposts use capture time, not original post time or personal activity", () => {
  const items = recentPendingReposts([
    entry("x-repost-1", "2026-10-11T00:00:00Z"),
    entry("x-repost-2", "2026-10-12T00:00:00Z"),
    entry("x-repost-3", undefined),
    entry("x-repost-4", "2026-10-13T00:00:00Z", "imported"),
    entry("edge-5", "2026-10-14T00:00:00Z"),
  ]);
  expect(items.map(item => item.id)).toEqual(["x-repost-2", "x-repost-1"]);
});

test("earlier six repost additions still link directly to Library entries", () => {
  const ids = ["x-repost-2109029396510318911", "x-repost-2098714558135144880", "x-repost-2109441921471205608", "x-repost-2109040425122349373", "x-repost-2108991371864318410", "x-repost-2108784183732740134"];
  const imported = intake.entries.filter(item => ids.includes(item.id));
  expect(imported).toHaveLength(6);
  expect(imported.every(item => item.status === "imported" && resources.some(resource => resource.id === item.resourceId))).toBe(true);
});

test("earlier repost additions remain present while newer Library imports lead Recently added", () => {
  const earlierIds = [
    "reinforcement-learning__thundersyncrl-lossless-acceleration-of-agentic-reinforcement-learning",
    "reinforcement-learning__score-function-centering-async-rl",
    "reinforcement-learning__score-function-centering-trainer-generator-kl",
    "reinforcement-learning__cmu-11-768-reinforcement-learning-systems-lecture-12",
    "distributed-parallel-training__inside-an-ai-factory-power-cooling-gpus",
    "llm-architecture-scaling-laws__nemotron-3-5-super-and-lightning",
    "llm-architecture-scaling-laws__nemotron-3-5-bolt-24gb",
    "diffusion-flow-matching__minidog-text-to-image-flow-matching-on-consumer-gpus",
    "diffusion-flow-matching__gallery-of-methods-beyond-rl-part-ii-unsupervised-diffusion-models",
    "diffusion-flow-matching__diffusion-language-models-from-scratch-to-production",
    "post-training-alignment__liquid-ai-decision-model-finetuning-notebooks",
    "gpu-cuda-kernels__jam-primer-on-gpus-and-kernel-optimization",
    "reinforcement-learning__deep-ml-rlvr-from-scratch-project",
    "llm-architecture-scaling-laws__reflection-beam-1-0-501b-a23b",
  ];
  expect(earlierIds.every(id => resources.some(resource => resource.id === id && resource.addedAt))).toBe(true);
  const latestIds = [
    "decision-models__introducing-system-one-models-and-jev",
    "decision-models__evaluating-and-benchmarking-jev",
    "distributed-parallel-training__data-parallelism-and-zero-ai-next-labs",
  ];
  expect(latestIds.every(id => resources.some(resource => resource.id === id && resource.addedAt))).toBe(true);
  const dates = new Map(resources.map(resource => [resource.id, libraryAddedTimestamp(resource) ?? 0]));
  const novemberXIds = [
    "llm-architecture-scaling-laws__looped-transformers-thinking-twice",
    "llm-architecture-scaling-laws__interpreting-inkling-2-small",
    "llm-architecture-scaling-laws__marin-535b-architecture-decisions",
    "llm-architecture-scaling-laws__perplexity-and-intelligence",
    "reinforcement-learning__mixed-precision-mixed-accelerator-samplers",
    "reinforcement-learning__what-does-score-centering-optimize",
    "reinforcement-learning__deadly-triad-off-policy-policy-gradient",
    "reinforcement-learning__agentic-judge-credit-assignment",
    "efficient-inference-serving__speculative-encoding-many-to-many-cache-translation",
    "efficient-inference-serving__building-inference-server-streaming",
    "synthetic-data-evaluation__pretraining-index",
    "synthetic-data-evaluation__marin-mochi-pretraining-checkpoints",
  ];
  const novemberLinkedInIds = [
    "post-training-alignment__predicting-lora-size-for-any-dataset",
    "reinforcement-learning__learning-from-rewards-grpo-from-scratch",
    "reinforcement-learning__async-grpo-trainer-stable-trl",
    "reinforcement-learning__rollout-training-mismatch-llm-rl",
    "efficient-inference-serving__validated-kubernetes-runtime-nvidia-dynamo",
  ];
  // Retain the November regression fixture when subsequent imports arrive.
  const sorted = resources.filter(r => (dates.get(r.id) ?? 0) < Date.parse("2026-12-01T00:00:00+07:00"))
    .sort((a, b) => compareRecentlyAdded(a, b, dates));
  const newest = sorted.slice(0, novemberLinkedInIds.length);
  expect(new Set(newest.map(resource => resource.id))).toEqual(new Set(novemberLinkedInIds));
  const novemberXBatch = sorted.slice(novemberLinkedInIds.length, novemberLinkedInIds.length + novemberXIds.length);
  expect(new Set(novemberXBatch.map(resource => resource.id))).toEqual(new Set(novemberXIds));
  const linkedinOffset = novemberLinkedInIds.length + novemberXIds.length;
  const linkedinBatch = sorted.slice(linkedinOffset, linkedinOffset + 135);
  expect(linkedinBatch).toHaveLength(135);
  expect(linkedinBatch.every(resource => resource.id.startsWith("linkedin-saved-"))).toBe(true);
  expect(Math.min(...newest.map(resource => dates.get(resource.id)!)))
    .toBeGreaterThan(Math.max(...novemberXBatch.map(resource => dates.get(resource.id)!)));
  expect(Math.min(...novemberXBatch.map(resource => dates.get(resource.id)!)))
    .toBeGreaterThan(Math.max(...linkedinBatch.map(resource => dates.get(resource.id)!)));
  expect(Math.min(...linkedinBatch.map(resource => dates.get(resource.id)!)))
    .toBeGreaterThan(Math.max(...latestIds.map(id => dates.get(id)!)));
});

test("recently added means Library insertion, never source publication or capture", () => {
  const older = { id: "older", title: "Older addition", dateSort: "2027-01-01", addedAt: "2026-09-01T00:00:00Z", provenance: { capturedAt: "2026-10-12T00:00:00Z" } } as Resource;
  const newer = { id: "newer", title: "Newer addition", dateSort: "2020-01-01", addedAt: "2026-10-12T00:00:00Z", provenance: { capturedAt: "2026-08-01T00:00:00Z" } } as Resource;
  const dates = new Map([older, newer].map(resource => [resource.id, libraryAddedTimestamp(resource)!]));
  expect([older, newer].sort((a, b) => compareRecentlyAdded(a, b, dates)).map(resource => resource.id)).toEqual(["newer", "older"]);
});

test("addition labels preserve the Library's Vietnam calendar date and initial-snapshot uncertainty", () => {
  const baseline = { addedAt: INITIAL_LIBRARY_SNAPSHOT } as Resource;
  expect(formatAddedLabel(baseline, Date.parse(INITIAL_LIBRARY_SNAPSHOT))).toBe("In Library by Jul 9, 2026");
  expect(formatAddedDate(Date.parse("2026-10-10T00:15:00+07:00"))).toBe("Oct 10, 2026");
  const later = { addedAt: "2026-08-09T20:50:55+07:00" } as Resource;
  expect(formatAddedLabel(later, Date.parse(later.addedAt!))).toBe("Added Aug 9, 2026");
});
