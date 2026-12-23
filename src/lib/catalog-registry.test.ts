import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { agentSkillsIndex, catalogRegistry, stackRegistry } from "./catalog-registry.ts";

const skills = JSON.parse(
  fs.readFileSync(new URL("./skills-data.json", import.meta.url), "utf8")
) as {
  slug: string;
  name: string;
  source: string;
  category: string;
  description: string;
}[];

test("registry lists every skill with a slug install command", () => {
  const registry = catalogRegistry(skills);
  assert.equal(registry.count, skills.length);
  assert.equal(registry.skills[0].install.startsWith("npx oli-skills install "), true);
  assert.ok(registry.skills.some((skill) => skill.slug === "marketing/cro"));
});

test("stack registry keeps both NDA providers and the video tool pointer", () => {
  const registry = stackRegistry(skills);
  const legal = registry.stacks.find((stack) => stack.id === "startup-legal");
  const video = registry.stacks.find((stack) => stack.id === "ai-video-creator");
  assert.ok(legal && video);
  const nda = legal.capabilities.find((capability) => capability.id === "legal.nda-review");
  assert.deepEqual(nda?.skillSlugs, ["claude-legal/nda-review", "lq-skills/nda-review"]);
  const generate = video.capabilities.find((capability) => capability.id === "video.generate");
  assert.equal(generate?.tool?.matrix, "video-creation");
});

test("agent skills index points at the Skills Mixer meta-skill", () => {
  const index = agentSkillsIndex();
  assert.equal(index.skills[0].name, "skills-mixer");
  assert.equal(index.skills[0].url, "https://skillsmixer.com/SKILL.md");
  assert.match(index.skills[0].digest, /^sha256:[a-f0-9]{64}$/);
});
