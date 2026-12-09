import assert from "node:assert/strict";
import test from "node:test";
import {
  assessSkillUsability,
  findSecret,
  folderName,
  isSafeGitPath,
  isSafeMarkdownName,
  isSafeRepo,
  plainText,
  readSkillMeta,
  scoreSkill,
  selectNewSkills,
} from "./skill-gates.js";

const skill = (name, description) => `---
name: ${name}
description: ${description}
---

# ${name}
`;

test("reads a name and description from frontmatter", () => {
  const meta = readSkillMeta(
    skill("review-diffs", "Review a pull request diff and name the risks before approving it.")
  );
  assert.equal(meta.name, "review-diffs");
  assert.match(meta.description, /pull request/);
});

test("reads a folded YAML description", () => {
  const meta = readSkillMeta(`---
name: google-maps-platform
description: >-
  Use when a request names Google Maps, or when the user asks for a real-world
  map, place search, routing, or live-location feature.
license: Apache-2.0
---

# Google Maps
`);
  assert.equal(meta.name, "google-maps-platform");
  assert.match(meta.description, /Google Maps/);
  assert.ok(meta.description.length >= 40);
});

test("rejects a skill with no description", () => {
  const meta = readSkillMeta("---\nname: bare\n---\n");
  assert.match(meta.error, /description/i);
});

test("finds a private key and ignores the words api key", () => {
  assert.equal(findSecret("Ask for an api key, then store it in the environment."), null);
  assert.equal(findSecret("-----BEGIN RSA PRIVATE KEY-----\nabc"), "private key");
});

test("ranks a popular fresh skill above an old one", () => {
  const now = Date.parse("2026-11-29T00:00:00Z");
  const fresh = scoreSkill({
    stars: 500,
    pushedAt: "2026-11-20T00:00:00Z",
    description: "x".repeat(90),
    now,
  });
  const old = scoreSkill({
    stars: 500,
    pushedAt: "2024-01-01T00:00:00Z",
    description: "x".repeat(90),
    now,
  });
  assert.ok(fresh > old);
});

test("caps new skills per week and per repository", () => {
  const candidates = [];
  for (let index = 0; index < 8; index += 1) {
    candidates.push({ repo: "acme/skills", name: `acme-${index}`, score: 100 - index });
  }
  candidates.push({ repo: "other/skills", name: "other-one", score: 90 });
  candidates.push({ repo: "other/skills", name: "Review diffs", score: 80 });
  candidates.push({ repo: "third/skills", name: "third-one", score: 95 });
  candidates.push({ repo: "third/skills", name: "third-two", score: 70 });
  const { chosen, skipped } = selectNewSkills(candidates, {
    maxNew: 4,
    maxPerRepo: 2,
    existingNames: new Set(["review diffs"]),
  });
  assert.equal(chosen.length, 4);
  assert.equal(chosen.filter((item) => item.repo === "acme/skills").length, 2);
  assert.ok(skipped.some((item) => item.reason === "already in the catalog"));
  assert.ok(skipped.some((item) => item.reason.includes("weekly cap")));
});

test("builds a safe folder name", () => {
  assert.equal(folderName("Addy Osmani", "Review Diffs!"), "addy-osmani--review-diffs");
});

test("rejects repository paths that could escape the skill folder", () => {
  assert.equal(isSafeRepo("addyosmani/agent-skills"), true);
  assert.equal(isSafeRepo("evil/../secrets"), false);
  assert.equal(isSafeGitPath("skills/review/SKILL.md"), true);
  assert.equal(isSafeGitPath("../SKILL.md"), false);
  assert.equal(isSafeMarkdownName("SKILL.md"), true);
  assert.equal(isSafeMarkdownName("../SKILL.md"), false);
  assert.equal(plainText("hello @everyone `rm`"), "hello everyone rm");
});

test("plainText strips control characters used in PR bodies", () => {
  assert.equal(plainText("ok\u0000bad"), "ok bad");
});

test("rejects template, deprecated, and near-empty skills", () => {
  const usable = assessSkillUsability({
    name: "review-diffs",
    description: "Review a pull request diff and name the risks before approving it.",
    markdown: `---
name: review-diffs
description: Review a pull request diff and name the risks before approving it.
---

# Review diffs

Walk the changed files, name risks, and suggest a concrete fix for each finding.
`,
  });
  assert.equal(usable.ok, true);

  assert.equal(
    assessSkillUsability({
      name: "your-skill-name",
      description: "Replace with when the AI should activate this skill. Be pushy — cover multiple phrasings.",
      markdown: "---\nname: your-skill-name\ndescription: Replace with when the AI should activate this skill. Be pushy — cover multiple phrasings.\n---\n\n# Template\n",
    }).ok,
    false
  );

  assert.equal(
    assessSkillUsability({
      name: "continuous-learning",
      description:
        "[DEPRECATED - use continuous-learning-v2] Legacy v1 stop-hook skill extractor. Do not invoke v1.",
      markdown: `---
name: continuous-learning
description: "[DEPRECATED - use continuous-learning-v2] Legacy v1 stop-hook skill extractor. Do not invoke v1."
---

# Continuous Learning Skill - DEPRECATED

Use continuous-learning-v2 instead of this archival redirect.
`,
    }).reason,
    "deprecated or redirect-only"
  );

  assert.equal(
    assessSkillUsability({
      name: "grill-me",
      description: "A relentless interview to sharpen a plan or design for shipping work.",
      content: "\nCall the Skill tool with \"grilling\".\n",
    }).ok,
    false
  );

  assert.equal(
    assessSkillUsability({
      name: "architecture-decision-records",
      description:
        "Capture architectural decisions as numbered ADR markdown files with context, alternatives, and consequences for the team.",
      markdown: `---
name: architecture-decision-records
description: Capture architectural decisions as numbered ADR markdown files with context, alternatives, and consequences for the team.
---

# Architecture decision records

Status values include proposed, accepted, deprecated, or superseded by ADR-NNNN.
Write the decision, alternatives considered, and consequences.
`,
    }).ok,
    true
  );
});
