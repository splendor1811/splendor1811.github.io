import { getIntakeOrigin, type IntakeEntry } from "./intake-filters";

const vietnam = new Intl.DateTimeFormat("sv-SE", {
  year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Ho_Chi_Minh",
});

export function captureDay(timestamp?: string | null) {
  if (!timestamp) return "";
  const ms = Date.parse(timestamp);
  return Number.isFinite(ms) ? vietnam.format(ms) : "";
}

export function sourceDay(entry: IntakeEntry) {
  return entry.activityDay || captureDay(entry.capturedAt);
}

const dayFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const monthFormat = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

export function calendarLabel(value: string) {
  if (!value) return "Date unknown";
  return value.length === 7 ? monthFormat.format(new Date(value + "-01")) : dayFormat.format(new Date(value));
}

export function inPeriod(entry: IntakeEntry, period: string, latest: string) {
  if (period === "latest") return !!latest && captureDay(entry.capturedAt) === latest;
  if (period === "known") return !!entry.activityDay;
  if (period === "unknown") return !sourceDay(entry);
  return sourceDay(entry).startsWith(period);
}

export function timelineGroups(entries: readonly IntakeEntry[], byTopic: boolean) {
  // Compare Vietnam calendar days. On the same day, separate activity from
  // observations and preserve each feed's order, even during a long crawl.
  const rows = entries.map(entry => ({entry, day: sourceDay(entry), origin: getIntakeOrigin(entry)}));
  rows.sort((a,b) => b.day.localeCompare(a.day)
    || Number(!!b.entry.activityDay) - Number(!!a.entry.activityDay)
    || a.origin.localeCompare(b.origin)
    || (a.entry.sourceOrder ?? Infinity) - (b.entry.sourceOrder ?? Infinity));
  const grouped = new Map<string, IntakeEntry[]>();
  for (const {entry,day} of rows) {
    const key = byTopic ? entry.domainSlug || "" : day;
    const group = grouped.get(key);
    if (group) group.push(entry);
    else grouped.set(key, [entry]);
  }
  const result = Array.from(grouped, ([key, items]) => ({key, items}));
  return byTopic ? result.sort((a,b) => b.items.length - a.items.length) : result;
}
