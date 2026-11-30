import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const refresh = fs.readFileSync(new URL("../../.github/workflows/refresh-skills.yml", import.meta.url), "utf8");
const publish = fs.readFileSync(new URL("../../.github/workflows/publish-skills.yml", import.meta.url), "utf8");

test("the weekly refresh commits the catalog date with the skill files", () => {
  assert.match(refresh, /src\/lib\/catalog-meta\.json/);
  assert.match(refresh, /contents: write/);
});

test("npm publish takes the next patch after the registry version", () => {
  assert.match(publish, /scripts\/next-package-version\.js/);
  assert.match(publish, /contents: write/);
  assert.doesNotMatch(publish, /npm version patch/);
});
