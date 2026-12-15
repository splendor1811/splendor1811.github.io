// Topic metadata — the canonical order, categorical colors, and icons used by the
// sidebar, cards, and knowledge graph. Pure data (no browser deps) so the Bun parser
// script and the React app can both import it.

export interface TopicStyle {
  slug: string;
  /** Matches the H1 / filename of the Markdown subpage. */
  title: string;
  color: string; // Categorical graph color; the reading interface uses semantic tokens.
  icon: string; // lucide-react icon name
  short: string; // compact label for tight spaces
}

export const TOPIC_STYLES: TopicStyle[] = [
  { slug: "foundations-math", title: "Foundations & Math", color: "#3B6FF5", icon: "GraduationCap", short: "Foundations" },
  { slug: "llm-architecture-scaling-laws", title: "LLM Architecture & Scaling", color: "#EF78B7", icon: "Layers", short: "Architecture" },
  { slug: "post-training-alignment", title: "Post-Training & Alignment", color: "#A35BF0", icon: "GitFork", short: "Post-training" },
  { slug: "reinforcement-learning", title: "Reinforcement Learning & Reasoning", color: "#62C889", icon: "Target", short: "RL & reasoning" },
  { slug: "rl-environments-verifiers", title: "RL Environments & Verifiers", color: "#129879", icon: "ListChecks", short: "RL environments" },
  { slug: "diffusion-flow-matching", title: "Diffusion & Flow Matching", color: "#BC82F4", icon: "Waves", short: "Diffusion" },
  { slug: "voice-audio", title: "Voice & Audio", color: "#36A7A0", icon: "AudioLines", short: "Voice & audio" },
  { slug: "vision-multimodal", title: "Vision & Multimodal", color: "#7792EE", icon: "ScanEye", short: "Vision" },
  { slug: "agents-memory-retrieval", title: "Agents, Memory & Retrieval", color: "#5B8DEF", icon: "Workflow", short: "Agents" },
  { slug: "efficient-inference-serving", title: "Inference & Serving", color: "#FF8A1F", icon: "Zap", short: "Inference" },
  { slug: "distributed-parallel-training", title: "Distributed Training", color: "#49B7B0", icon: "Network", short: "Distributed" },
  { slug: "gpu-cuda-kernels", title: "GPU, CUDA & Kernels", color: "#FFD21E", icon: "Cpu", short: "GPU/CUDA" },
  { slug: "decision-models", title: "Decision Models", color: "#E5484D", icon: "ListChecks", short: "Decisions" },
  { slug: "synthetic-data-evaluation", title: "Data & Evaluation", color: "#2F8F5B", icon: "FlaskConical", short: "Data & eval" },
  { slug: "life-career-finance", title: "Life, Career & Finance", color: "#F3A94B", icon: "Compass", short: "Life & career" },
];

/** Previous topic URLs remain meaningful after a domain is renamed or merged. */
export const TOPIC_ALIASES: Record<string, string> = {
  "foundations-interviews-meta": "foundations-math",
  "on-policy-distillation": "post-training-alignment",
  "post-training-playbooks-reports": "post-training-alignment",
  "async-infrastructure-rl": "reinforcement-learning",
  "llm-architecture-scaling": "llm-architecture-scaling-laws",
  "reinforcement-learning-reasoning": "reinforcement-learning",
  "inference-serving": "efficient-inference-serving",
  "distributed-training": "distributed-parallel-training",
  "data-evaluation": "synthetic-data-evaluation",
};

// A publisher is a source facet, not a domain. This redirect is intentionally not
// in TOPIC_ALIASES because its destination is a filtered library, not a topic.
export const SOURCE_TOPIC_REDIRECTS: Record<string, string> = {
  "thinking-machines-lab": "Thinking Machines",
};

export const TOPIC_STYLE_BY_SLUG: Record<string, TopicStyle> = Object.fromEntries(
  TOPIC_STYLES.map((t) => [t.slug, t]),
);

/** Normalize a heading/title to a stable slug (e.g. "GPU, CUDA & Kernels" -> "gpu-cuda-kernels"). */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Resolve Markdown titles, retained slugs, and legacy topic names consistently. */
export function resolveTopicSlug(input: string): string {
  const titleMatch = TOPIC_STYLES.find((topic) => topic.title.toLowerCase() === input.trim().toLowerCase());
  if (titleMatch) return titleMatch.slug;
  const slug = slugify(input);
  return TOPIC_ALIASES[slug] ?? slug;
}
