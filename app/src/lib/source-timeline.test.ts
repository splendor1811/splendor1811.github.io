import { expect, test } from "bun:test";
import { getIntakeOrigin, filterIntakeEntries, parseIntakeOrigin, type IntakeEntry } from "./intake-filters";
import { captureDay, inPeriod, sourceDay, timelineGroups } from "./source-timeline";

const row = (id: string, extra: Partial<IntakeEntry> = {}): IntakeEntry => ({
  id, title: id, url: "https://example.org", note: "Published 2024-01-01", source: "Author",
  status: "needs-review", capturedAt: "2026-12-14T17:00:00Z", ...extra,
});
const saved = row("x-bookmark-3", {domainSlug:"rl"});
const repost = row("x-repost-1", {activityDay:"2026-12-03", domainSlug:"rl"});
const other = row("linkedin-saved-7", {domainSlug:"agents"});
test("bookmark origin is independent of X reposts", () => {
  expect(getIntakeOrigin(saved)).toBe("bookmarks");
  expect(filterIntakeEntries([saved, repost], {origin: parseIntakeOrigin("bookmarks")})).toEqual([saved]);
  expect(filterIntakeEntries([saved, repost], {origin:"x"})).toEqual([repost]);
});
test("activity, discovery and publication days remain separate in Vietnam", () => {
  expect(sourceDay(repost)).toBe("2026-12-03");
  expect(sourceDay(other)).toBe("2026-12-15");
  expect(captureDay("2026-12-14T16:59:59Z")).toBe("2026-12-14");
  expect(inPeriod(repost,"latest","2026-12-15")).toBe(true);
  expect(inPeriod(repost,"2026-12-15","")).toBe(false);
  expect(inPeriod(other,"known","")).toBe(false);
  expect(inPeriod(repost,"2026-12","")).toBe(true);
  expect(sourceDay(row("edge-1",{capturedAt:undefined}))).toBe("");
});
test("source order survives capture timestamps and grouping by topic", () => {
  const first = row("x-bookmark-1", {domainSlug:"rl",sourceOrder:1});
  const second = row("x-bookmark-2", {domainSlug:"rl",sourceOrder:2,capturedAt:"2026-12-15T05:00:00Z"});
  const input = [second, repost, first, other];
  expect(timelineGroups(input,false).map(g=>g.key)).toEqual(["2026-12-15","2026-12-03"]);
  expect(timelineGroups(input,true)[0]).toEqual({key:"rl",items:[first, second, repost]});
  expect(input[0]).toBe(second);
});
