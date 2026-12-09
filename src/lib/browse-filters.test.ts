import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildCategoryParents,
  categoryExistsInSkills,
  skillMatchesCategory,
} from "./browse-filters.ts";

const skills = [
  { source: "cursor", category: "Writing > Articles", name: "article-writing" },
  { source: "gtm", category: "Writing > Posts & scripts", name: "script" },
  { source: "discovered", category: "Development > Testing", name: "add-runner-eval" },
];

test("parent Writing matches Writing > child categories", () => {
  assert.equal(skillMatchesCategory(skills[0], "Writing"), true);
  assert.equal(skillMatchesCategory(skills[2], "Writing"), false);
  assert.equal(skillMatchesCategory(skills[0], "Writing > Articles"), true);
  assert.equal(skillMatchesCategory(skills[0], "Writing > Posts & scripts"), false);
});

test("category chips are built only from the skills in view", () => {
  const weeklyOnly = skills.filter((s) => s.source === "discovered");
  const parents = buildCategoryParents(weeklyOnly);
  assert.deepEqual(
    parents.map((p) => p.name),
    ["Development"]
  );
  assert.equal(
    categoryExistsInSkills(weeklyOnly, "Writing"),
    false,
    "Weekly has no Writing skills"
  );
});

test("Writing appears when the source filter is cleared", () => {
  const parents = buildCategoryParents(skills);
  assert.equal(parents.some((p) => p.name === "Writing" && p.count === 2), true);
  assert.equal(categoryExistsInSkills(skills, "Writing"), true);
});
