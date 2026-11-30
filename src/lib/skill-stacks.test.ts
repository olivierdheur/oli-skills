import assert from "node:assert/strict";
import test from "node:test";
import { skillChipLabel } from "./skill-stacks.ts";

test("turns a slug-style skill name into a readable chip label", () => {
  assert.equal(skillChipLabel("pricing-strategy"), "Pricing strategy");
  assert.equal(skillChipLabel("go-to-market"), "Go to market");
  assert.equal(skillChipLabel("ai-video"), "AI video");
  assert.equal(skillChipLabel("nda-review"), "NDA review");
});

test("keeps a skill name that is already written for people", () => {
  assert.equal(skillChipLabel("Image Prompt Engineer"), "Image Prompt Engineer");
});
