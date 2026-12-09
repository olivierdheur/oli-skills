import assert from "node:assert/strict";
import { test } from "node:test";
import { browseSkillsHref } from "./browse-skills-url.ts";

test("always keeps tab=browser even with an empty query", () => {
  assert.equal(browseSkillsHref({}), "?tab=browser#catalog");
});

test("keeps Browse tab when search text is set", () => {
  assert.equal(browseSkillsHref({ q: "auth" }), "?tab=browser&q=auth#catalog");
});

test("preserves source and category filters with the Browse tab", () => {
  assert.equal(
    browseSkillsHref({ q: "seo", source: "marketing", category: "Marketing" }),
    "?tab=browser&q=seo&source=marketing&category=Marketing#catalog"
  );
});
