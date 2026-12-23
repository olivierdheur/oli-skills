import assert from "node:assert/strict";
import test from "node:test";
import {
  findSecret,
  folderName,
  isSafeGitPath,
  isSafeMarkdownName,
  isSafeRepo,
  plainText,
  readSkillMeta,
  scoreSkill,
  selectNewSkills,
  unusableReason,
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

test("rejects a parent-skill subskill", () => {
  assert.equal(
    unusableReason(
      "skills/taste-skill/subskills/illustrate/SKILL.md",
      "---\nname: taste-illustrate\ndescription: Draw a product for a drawn page when artwork is missing.\n---\n"
    ),
    "subskill of a parent skill"
  );
});

test("rejects a skill that needs plugin scripts", () => {
  assert.equal(
    unusableReason(
      "understand-anything-plugin/skills/understand-chat/SKILL.md",
      "Resolve PLUGIN_ROOT, then run node \"$PLUGIN_ROOT/scripts/query-graph.mjs\"."
    ),
    "needs plugin scripts that the catalog does not copy"
  );
});

test("rejects a skill that declares required scripts", () => {
  assert.equal(
    unusableReason(
      "skills/last30days/SKILL.md",
      "---\nname: last30days\nmetadata:\n  openclaw:\n    files:\n      - \"scripts/*\"\n      - \"references/*\"\n---\n"
    ),
    "needs scripts that the catalog does not copy"
  );
});

test("rejects a compatibility redirect skill", () => {
  assert.equal(
    unusableReason(
      "skills/diagnose-why-work-stopped/SKILL.md",
      "---\nname: diagnose-why-work-stopped\ndescription: Compatibility entry point for failed Paperclip work. Use the full diagnosis skill instead.\n---\n\nUse [Fix Failed Paperclip Run](../fix-failed-paperclip-run/SKILL.md).\n"
    ),
    "redirects to another skill"
  );
});

test("keeps a self-contained skill", () => {
  assert.equal(
    unusableReason(
      "skills/review/SKILL.md",
      "---\nname: review\ndescription: Review a pull request and name the risks before approving it.\n---\n"
    ),
    null
  );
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
