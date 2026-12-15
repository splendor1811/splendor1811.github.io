export interface IntakeEntry {
  id: string;
  title: string;
  url: string;
  source: string;
  domainSlug?: string;
  status: "imported" | "existing" | "needs-review";
  resourceId?: string;
  note: string;
  verifiedAt?: string;
  capturedAt?: string;
  /** Local calendar day from an activity-specific source, never a post timestamp. */
  activityDay?: string;
  /** Newest first within a source capture, independent of crawl time. */
  sourceOrder?: number;
}
export interface SourceIntake {
  updatedAt: string | null;
  coverage: {
    reviewFrom?: string;
    reviewThrough?: string;
    edgeWindows?: number;
    edgeTabs?: number;
    edgeUniqueUrls?: number;
    xStatus?: string;
    xComplete?: boolean;
    bookmarkStatus?: string;
    linkedinStatus?: string;
    linkedinComplete?: boolean;
  };
  entries: IntakeEntry[];
}

export const INTAKE_ORIGINS = [
  { value: "x", label: "X reposts" },
  { value: "bookmarks", label: "X bookmarks" },
  { value: "linkedin", label: "LinkedIn saved" },
  { value: "edge", label: "Edge tabs" },
  { value: "lilianweng", label: "Lilian Weng" },
  { value: "followup", label: "Follow-up sources" },
  { value: "other", label: "Other sources" },
] as const;

export type IntakeOrigin = typeof INTAKE_ORIGINS[number]["value"];

/** Acquisition is encoded in stable inventory IDs, not the source's publisher. */
export function getIntakeOrigin(entry: Pick<IntakeEntry, "id">): IntakeOrigin {
  if (entry.id.startsWith("edge-")) return "edge";
  if (entry.id.startsWith("x-bookmark-")) return "bookmarks";
  if (entry.id.startsWith("x-")) return "x";
  if (entry.id.startsWith("linkedin-")) return "linkedin";
  if (entry.id.startsWith("lilianweng-")) return "lilianweng";
  if (entry.id.startsWith("followup-")) return "followup";
  return "other";
}

export function parseIntakeOrigin(value: string | null): IntakeOrigin | "" {
  return INTAKE_ORIGINS.find(origin => origin.value === value)?.value ?? "";
}

interface IntakeFilters {
  query?: string;
  status?: IntakeEntry["status"] | "all" | string;
  domain?: string;
  origin?: IntakeOrigin | "";
}

const normalizeQuery = (text: string) => text.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

/** Copied links can include tracking parameters, a photo suffix or an old handle. */
export function xStatusId(input: string): string | undefined {
  return input.trim().match(/^(?:https?:\/\/)?(?:(?:www|mobile)\.)?(?:twitter|x)\.com\/(?:[\w]+|i\/web)\/status\/(\d+)(?:[/?#]|$)/i)?.[1];
}

export function filterIntakeEntries(
  entries: readonly IntakeEntry[],
  { query = "", status = "all", domain = "", origin = "" }: IntakeFilters = {},
  domainTitle: (slug: string) => string | undefined = () => undefined,
): IntakeEntry[] {
  const needle = normalizeQuery(query.trim());
  const postId = xStatusId(query);
  return entries.filter(entry => {
    if (status !== "all" && entry.status !== status) return false;
    if (domain && entry.domainSlug !== domain) return false;
    if (origin && getIntakeOrigin(entry) !== origin) return false;
    if (postId) return xStatusId(entry.url) === postId;
    const domainText = entry.domainSlug ? `${entry.domainSlug} ${domainTitle(entry.domainSlug) ?? ""}` : "";
    return normalizeQuery(`${entry.title} ${entry.url} ${entry.source} ${entry.note} ${domainText}`).includes(needle);
  });
}
