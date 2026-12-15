import raw from "@/data/intake.json";
import type { SourceIntake } from "./intake-filters";
import { calendarLabel, captureDay } from "./source-timeline";

export * from "./intake-filters";
export const intake = raw as SourceIntake;
export const reposts = intake.entries.filter(e => e.id.startsWith("x-repost-"));
export const repostsByResource = new Map<string, typeof reposts>();
for (const entry of reposts) {
  if (!entry.resourceId) continue;
  const rows = repostsByResource.get(entry.resourceId) ?? [];
  rows.push(entry);
  repostsByResource.set(entry.resourceId, rows);
}
export const latestCheck = captureDay(intake.updatedAt);
const {reviewFrom,reviewThrough} = intake.coverage;
export const reviewPeriod = reviewFrom && reviewThrough === latestCheck
  ? new Intl.DateTimeFormat("en-GB", {day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})
      .formatRange(new Date(reviewFrom),new Date(reviewThrough))
  : calendarLabel(latestCheck);
