import assert from "node:assert/strict";
import test from "node:test";
import { formatSkillCount, formatUpdatedOn } from "./catalog-format.ts";

test("formats the catalog count with a thousands separator", () => {
  assert.equal(formatSkillCount(2318), "2,318");
});

test("formats the catalog date as day month year", () => {
  assert.equal(formatUpdatedOn("2026-11-29"), "29 Nov 2026");
});
