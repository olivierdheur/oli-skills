import assert from "node:assert/strict";
import test from "node:test";
import {
  canQuery,
  parseArgs,
  resolveSkill,
  searchSkills,
  skillSlug,
} from "./catalog.js";

const index = {
  skills: [
    {
      slug: "marketing/cro",
      name: "cro",
      source: "marketing",
      description: "Improve conversion on a landing page",
    },
    {
      slug: "claude-legal/nda-review",
      name: "nda-review",
      source: "claude-legal",
      description: "Review an NDA",
    },
    {
      slug: "lq-skills/nda-review",
      name: "nda-review",
      source: "lq-skills",
      description: "Review an NDA from another source",
    },
  ],
  sources: { marketing: 1, "claude-legal": 1, "lq-skills": 1 },
};

test("builds a slug from source and folder when the index has none", () => {
  assert.equal(skillSlug({ name: "cro", source: "marketing" }), "marketing/cro");
  assert.equal(skillSlug({ slug: "marketing/cro", name: "cro", source: "marketing" }), "marketing/cro");
});

test("resolves a slug and a unique name", () => {
  assert.equal(resolveSkill(index, "marketing/cro").skill.slug, "marketing/cro");
  assert.equal(resolveSkill(index, "cro").skill.slug, "marketing/cro");
});

test("rejects an ambiguous bare name and lists the slugs", () => {
  const result = resolveSkill(index, "nda-review");
  assert.equal(result.status, "ambiguous");
  assert.deepEqual(
    result.matches.map((skill) => skill.slug).sort(),
    ["claude-legal/nda-review", "lq-skills/nda-review"]
  );
});

test("search matches slug, name, and description", () => {
  const hits = searchSkills(index, "nda");
  assert.equal(hits.length, 2);
  assert.equal(searchSkills(index, "marketing/cro")[0].slug, "marketing/cro");
});

test("can ranks a job against skills and stack capabilities", () => {
  const stacks = [
    {
      id: "startup-legal",
      name: "Startup Legal",
      description: "NDA and contract skills",
      tags: ["legal"],
      capabilities: [
        {
          id: "legal.nda-review",
          intent: "Review a non-disclosure agreement before it is signed.",
          skillSlugs: ["claude-legal/nda-review", "lq-skills/nda-review"],
        },
      ],
      recipes: [{ id: "review-nda", name: "Review an NDA", capabilityIds: ["legal.nda-review"] }],
    },
  ];
  const result = canQuery(index, stacks, "review an NDA");
  assert.equal(result.capabilities[0].id, "legal.nda-review");
  assert.ok(result.skills.some((skill) => skill.slug === "claude-legal/nda-review"));
});

test("parseArgs pulls flags out of the command line", () => {
  const parsed = parseArgs(["search", "cro", "--json", "--all"]);
  assert.deepEqual(parsed.args, ["search", "cro"]);
  assert.equal(parsed.flags.json, true);
  assert.equal(parsed.flags.all, true);
});
