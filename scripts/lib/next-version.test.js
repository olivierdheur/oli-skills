import assert from "node:assert/strict";
import test from "node:test";
import { nextPatchVersion } from "./next-version.js";

test("bumps past the published version when the repo copy is older", () => {
  assert.equal(nextPatchVersion("1.0.2", "1.0.3"), "1.0.4");
});

test("bumps the repo version when nothing newer is published", () => {
  assert.equal(nextPatchVersion("1.0.2", "0.0.0"), "1.0.3");
});

test("bumps a newer local version instead of going backwards", () => {
  assert.equal(nextPatchVersion("2.0.0", "1.9.9"), "2.0.1");
});
