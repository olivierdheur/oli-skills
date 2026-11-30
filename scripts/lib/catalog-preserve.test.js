import assert from "node:assert/strict";
import test from "node:test";
import { preserveGitlinkSkills } from "./catalog-preserve.js";

const collections = [
  { path: ".cursor/skills", source: "cursor" },
  { path: ".affitor/skills", source: "affitor" },
];

test("keeps catalog skills when their source is an empty gitlink", () => {
  const generated = [{ source: "cursor", name: "review" }];
  const previous = [
    { source: "cursor", name: "old" },
    { source: "affitor", name: "affiliate-blog" },
  ];
  const result = preserveGitlinkSkills(generated, previous, collections, [".affitor/skills"]);
  assert.deepEqual(
    result.map((skill) => skill.name),
    ["review", "affiliate-blog"]
  );
});

test("drops a source once its files are real directories instead of a gitlink", () => {
  const generated = [{ source: "cursor", name: "review" }];
  const previous = [{ source: "affitor", name: "affiliate-blog" }];
  const result = preserveGitlinkSkills(generated, previous, collections, []);
  assert.deepEqual(result, generated);
});
