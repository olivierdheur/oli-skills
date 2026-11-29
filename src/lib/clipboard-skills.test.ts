import assert from "node:assert/strict";
import test from "node:test";
import {
  describeClipboardMatch,
  matchClipboardSkills,
  type ClipboardSkillRef,
} from "./clipboard-skills.ts";

const catalog: ClipboardSkillRef[] = [
  { slug: "agents/animate", name: "animate", source: "agents" },
  { slug: "marketing/cro", name: "cro", source: "marketing" },
  { slug: "seo/seo-audit", name: "seo-audit", source: "seo" },
  { slug: "agency/ab-testing", name: "ab-testing", source: "agency" },
  { slug: "marketing/ab-testing", name: "ab-testing", source: "marketing" },
  { slug: "legal/accessibility-auditor", name: "Accessibility Auditor", source: "legal" },
  { slug: "strategy/100-day-plan", name: "100-day-plan", source: "strategy" },
  { slug: "writing/review", name: "review", source: "writing" },
];

const none = new Set<string>();

test("reads names from an install command", () => {
  const result = matchClipboardSkills(
    "npx oli-skills install animate cro",
    catalog,
    none
  );
  assert.equal(result.mode, "command");
  assert.deepEqual(result.matched.map((skill) => skill.name), ["animate", "cro"]);
  assert.deepEqual(result.unknown, []);
});

test("reads quoted names and ignores flags", () => {
  const result = matchClipboardSkills(
    `npx oli-skills add "Accessibility Auditor" seo-audit --force`,
    catalog,
    none
  );
  assert.deepEqual(result.matched.map((skill) => skill.name), [
    "Accessibility Auditor",
    "seo-audit",
  ]);
});

test("reads a comma or newline list, including names with spaces", () => {
  const result = matchClipboardSkills(
    "animate, Accessibility Auditor\nseo-audit",
    catalog,
    none
  );
  assert.equal(result.mode, "list");
  assert.deepEqual(result.matched.map((skill) => skill.name), [
    "animate",
    "Accessibility Auditor",
    "seo-audit",
  ]);
});

test("reads a skill file path", () => {
  const result = matchClipboardSkills(
    "Read .skills/agents/animate/SKILL.md",
    catalog,
    none
  );
  assert.equal(result.mode, "paths");
  assert.deepEqual(result.matched.map((skill) => skill.slug), ["agents/animate"]);
});

test("matches a pasted slug to one skill", () => {
  const result = matchClipboardSkills("strategy/100-day-plan", catalog, none);
  assert.deepEqual(result.matched.map((skill) => skill.slug), ["strategy/100-day-plan"]);
});

test("adds every source when a name is shared", () => {
  const result = matchClipboardSkills("ab-testing", catalog, none);
  assert.equal(result.matched.length, 2);
  assert.deepEqual(result.shared, [{ name: "ab-testing", count: 2 }]);
  assert.match(describeClipboardMatch(result), /Added 2 skills to the tray: ab-testing\./);
});

test("keeps skills already in the tray out of the add list", () => {
  const result = matchClipboardSkills(
    "animate cro",
    catalog,
    new Set(["agents/animate"])
  );
  assert.deepEqual(result.matched.map((skill) => skill.name), ["cro"]);
  assert.deepEqual(result.already.map((skill) => skill.name), ["animate"]);
});

test("reports names that are not in the catalog", () => {
  const result = matchClipboardSkills("animate not-a-skill", catalog, none);
  assert.deepEqual(result.matched.map((skill) => skill.name), ["animate"]);
  assert.deepEqual(result.unknown, ["not-a-skill"]);
});

test("pulls a skill name out of a sentence without adding ordinary words", () => {
  const result = matchClipboardSkills(
    "Using the cro skill, review this landing page",
    catalog,
    none
  );
  assert.equal(result.mode, "prose");
  assert.deepEqual(result.matched.map((skill) => skill.name), ["cro"]);
  assert.deepEqual(result.unknown, []);
});

test("a single copied word still adds the skill named review", () => {
  const result = matchClipboardSkills("review", catalog, none);
  assert.deepEqual(result.matched.map((skill) => skill.slug), ["writing/review"]);
});

test("describes an empty clipboard", () => {
  const result = matchClipboardSkills("  ", catalog, none);
  assert.equal(result.mode, "empty");
  assert.match(describeClipboardMatch(result), /clipboard is empty/i);
});
