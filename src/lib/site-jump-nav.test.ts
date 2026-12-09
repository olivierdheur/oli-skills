import assert from "node:assert/strict";
import test from "node:test";
import { activeJumpMatch } from "./site-jump-nav.ts";

test("marks Mixer on the home page by default", () => {
  assert.equal(activeJumpMatch("/", "", ""), "mixer");
  assert.equal(activeJumpMatch("/", "?tab=mixer", "#catalog"), "mixer");
});

test("marks Browse for browser and create tabs", () => {
  assert.equal(activeJumpMatch("/", "?tab=browser", "#catalog"), "browser");
  assert.equal(activeJumpMatch("/", "?tab=create", ""), "browser");
});

test("marks Packs and Stacks from hash or path", () => {
  assert.equal(activeJumpMatch("/", "", "#packs"), "packs");
  assert.equal(activeJumpMatch("/", "", "#stacks"), "stacks");
  assert.equal(activeJumpMatch("/packs", "", ""), "packs");
  assert.equal(activeJumpMatch("/packs/marketing", "", ""), "packs");
  assert.equal(activeJumpMatch("/stacks", "", ""), "stacks");
  assert.equal(activeJumpMatch("/stacks/saas-launch", "", ""), "stacks");
});

test("returns null on unrelated pages", () => {
  assert.equal(activeJumpMatch("/skill/marketing/cro", "", ""), null);
});
