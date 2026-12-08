import assert from "node:assert/strict";
import test from "node:test";
import {
  isWeeklySource,
  sortSourcesForFilter,
  sourceLabel,
  WEEKLY_BADGE_CLASS,
  WEEKLY_SOURCE,
} from "./source-labels.ts";

test("labels discovered skills as Weekly", () => {
  assert.equal(sourceLabel("discovered"), "Weekly");
  assert.equal(isWeeklySource(WEEKLY_SOURCE), true);
  assert.equal(isWeeklySource("cursor"), false);
});

test("Weekly badge classes use a darker emerald for contrast", () => {
  assert.match(WEEKLY_BADGE_CLASS, /bg-emerald-800/);
  assert.match(WEEKLY_BADGE_CLASS, /text-white/);
});

test("pins Weekly ahead of larger packs in the source filter", () => {
  const sorted = sortSourcesForFilter([
    { key: "agency", count: 200 },
    { key: "discovered", count: 40 },
    { key: "cursor", count: 100 },
  ]);
  assert.deepEqual(
    sorted.map((item) => item.key),
    ["discovered", "agency", "cursor"]
  );
});
