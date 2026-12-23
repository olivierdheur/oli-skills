import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  resolveStackSkills,
  skillChipLabel,
  SKILL_STACKS,
  stackSkillSlugs,
} from "./skill-stacks.ts";

const catalog = JSON.parse(
  fs.readFileSync(new URL("./skills-data.json", import.meta.url), "utf8")
) as { slug: string; name: string; description: string; source: string; category: string }[];

test("turns a slug-style skill name into a readable chip label", () => {
  assert.equal(skillChipLabel("pricing-strategy"), "Pricing strategy");
  assert.equal(skillChipLabel("go-to-market"), "Go to market");
  assert.equal(skillChipLabel("ai-video"), "AI video");
  assert.equal(skillChipLabel("nda-review"), "NDA review");
});

test("keeps a skill name that is already written for people", () => {
  assert.equal(skillChipLabel("Image Prompt Engineer"), "Image Prompt Engineer");
});

test("every stack skill slug exists in the catalog", () => {
  const slugs = new Set(catalog.map((skill) => skill.slug));
  for (const stack of SKILL_STACKS) {
    const listed = stackSkillSlugs(stack);
    assert.ok(listed.length > 0, stack.id);
    for (const slug of listed) {
      assert.ok(slugs.has(slug), `${stack.id} missing ${slug}`);
    }
    const resolved = resolveStackSkills(stack, catalog);
    assert.equal(resolved.length, listed.length, stack.id);
  }
});

test("keeps both copies of a shared skill name in a stack", () => {
  const legal = SKILL_STACKS.find((stack) => stack.id === "startup-legal");
  assert.ok(legal);
  const resolved = resolveStackSkills(legal, catalog);
  const nda = resolved.filter((skill) => skill.name === "nda-review").map((skill) => skill.slug);
  assert.deepEqual(nda.sort(), ["claude-legal/nda-review", "lq-skills/nda-review"]);
});

test("every stack has capabilities and recipes that point at real skills", () => {
  const slugs = new Set(catalog.map((skill) => skill.slug));
  for (const stack of SKILL_STACKS) {
    assert.ok(stack.capabilities.length > 0, stack.id);
    const capabilityIds = new Set(stack.capabilities.map((capability) => capability.id));
    assert.equal(capabilityIds.size, stack.capabilities.length, stack.id);
    for (const capability of stack.capabilities) {
      assert.ok(capability.intent.length > 20, capability.id);
      assert.ok(capability.skillSlugs.length >= 1 && capability.skillSlugs.length <= 3, capability.id);
      for (const slug of capability.skillSlugs) {
        assert.ok(slugs.has(slug), `${capability.id} missing ${slug}`);
      }
    }
    for (const recipe of stack.recipes) {
      assert.ok(recipe.capabilityIds.length > 0, recipe.id);
      for (const id of recipe.capabilityIds) {
        assert.ok(capabilityIds.has(id), `${recipe.id} missing ${id}`);
      }
    }
  }
});

test("video and image capabilities point at CLI-Hub without installing a CLI", () => {
  const video = SKILL_STACKS.find((stack) => stack.id === "ai-video-creator");
  const image = SKILL_STACKS.find((stack) => stack.id === "image-generation");
  assert.ok(video && image);
  const videoTool = video.capabilities.find((capability) => capability.tool);
  const imageTool = image.capabilities.find((capability) => capability.tool);
  assert.equal(videoTool?.tool?.matrix, "video-creation");
  assert.equal(imageTool?.tool?.matrix, "image-design");
  assert.match(videoTool?.tool?.href ?? "", /^https:\/\/clianything\.cc\//);
});
