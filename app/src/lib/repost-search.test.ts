import { expect, test } from "bun:test";
import { resources } from "./content";
import { filterIntakeEntries, reposts, xStatusId } from "./intake";
import { createResourceSearch, runResourceSearch } from "./search";

test("every X repost resolves to its Library entry when pasting a share URL", () => {
  const index = createResourceSearch(resources);
  expect(reposts.length).toBeGreaterThanOrEqual(573);
  for (const e of reposts) {
    const status = xStatusId(e.url);
    expect(e.id).toBe("x-repost-" + status);
    expect(e.resourceId).toBeTruthy();
    const matches = runResourceSearch(index, e.url + "?s=20");
    expect(matches.map(r => r.id)).toContain(e.resourceId!);
  }
});

test("exact status lookup also works for changed handles, old domains and media URLs", () => {
  const index = createResourceSearch(resources);
  for (const id of ["2132494929977065958", "2132383941831373188", "2132514071199031533"]) {
    for (const query of [id, "https://twitter.com/old/status/" + id + "/photo/1", "https://x.com/i/web/status/" + id]) {
      expect(runResourceSearch(index, query).map(r => r.id)).toEqual(["x-repost-" + id]);
      expect(filterIntakeEntries(reposts, {query}).map(e => e.id)).toEqual(["x-repost-" + id]);
    }
  }
  expect(runResourceSearch(index, "https://x.com/raymin0223/status/2132383941831373189")).toHaveLength(0);
});
