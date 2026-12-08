import assert from "node:assert/strict";
import test from "node:test";
import { skillPackBySource, skillPacks } from "./skill-packs.ts";
import type { Skill } from "./skills.ts";

function skill(partial: Partial<Skill> & Pick<Skill, "slug" | "name" | "source">): Skill {
  return {
    description: partial.description ?? "desc",
    content: partial.content ?? "# Skill",
    files: partial.files ?? ["SKILL.md"],
    filesContent: partial.filesContent ?? { "SKILL.md": "# Skill" },
    category: partial.category ?? "Development",
    ...partial,
  };
}

test("groups skills into packs sorted by size then source", () => {
  const packs = skillPacks([
    skill({ slug: "marketing/cro", name: "cro", source: "marketing" }),
    skill({ slug: "cursor/react-best-practices", name: "react-best-practices", source: "cursor" }),
    skill({ slug: "marketing/seo-audit", name: "seo-audit", source: "marketing" }),
  ]);
  assert.equal(packs[0].source, "marketing");
  assert.equal(packs[0].count, 2);
  assert.equal(packs[1].source, "cursor");
});

test("finds a pack by source key", () => {
  const skills = [
    skill({ slug: "marketing/cro", name: "cro", source: "marketing" }),
    skill({ slug: "cursor/api-design", name: "api-design", source: "cursor" }),
  ];
  assert.equal(skillPackBySource(skills, "marketing")?.count, 1);
  assert.equal(skillPackBySource(skills, "missing"), null);
});
