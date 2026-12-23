import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  COMPARE_PAGES,
  editorialPaths,
  INSTALL_PAGES,
  installSkillDocument,
  LEARN_PAGES,
  TOPIC_PAGES,
} from "./editorial-pages.ts";
import { CATALOG_SENTENCE, wordCount } from "./site-seo.ts";

test("guide descriptions stay within a snippet and answers stay quotable", () => {
  const pages = [...LEARN_PAGES, ...INSTALL_PAGES, ...COMPARE_PAGES];
  for (const page of pages) {
    assert.ok(page.description.length <= 160, page.slug);
    assert.ok(page.description.length >= 50, page.slug);
    const words = wordCount(page.answer);
    assert.ok(words >= 40 && words <= 60, `${page.slug} answer is ${words} words`);
  }
  for (const page of TOPIC_PAGES) {
    assert.ok(page.description.length <= 160, page.slug);
    assert.ok(wordCount(page.intro) >= 40, page.slug);
  }
});

test("topic intros are not the same sentence with a swapped name", () => {
  const intros = TOPIC_PAGES.map((page) => page.intro);
  assert.equal(new Set(intros).size, intros.length);
  const slugs = [
    ...LEARN_PAGES,
    ...INSTALL_PAGES,
    ...TOPIC_PAGES,
    ...COMPARE_PAGES,
  ].map((page) => page.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("editorial paths cover the guides, install pages, topics, and comparisons", () => {
  const paths = editorialPaths();
  assert.ok(paths.includes("/learn/agent-skill"));
  assert.ok(paths.includes("/install/copilot"));
  assert.ok(paths.includes("/topics/seo"));
  assert.ok(paths.includes("/compare/skills-sh"));
  assert.equal(paths.length, 4 + LEARN_PAGES.length + INSTALL_PAGES.length + TOPIC_PAGES.length + COMPARE_PAGES.length);
});

test("the install skill file repeats the catalog sentence", () => {
  const doc = installSkillDocument();
  assert.match(doc, /^---\nname: skills-mixer\n/);
  assert.ok(doc.includes(CATALOG_SENTENCE));
  assert.match(doc, /npx oli-skills install <slug>/);
  assert.match(doc, /npx oli-skills can /);
});

test("each topic category exists and has at least eight skills", () => {
  const skills = JSON.parse(fs.readFileSync(new URL("./skills-data.json", import.meta.url), "utf8")) as {
    category: string;
  }[];
  const counts = new Map<string, number>();
  for (const skill of skills) {
    counts.set(skill.category, (counts.get(skill.category) ?? 0) + 1);
  }
  for (const page of TOPIC_PAGES) {
    const count = counts.get(page.category) ?? 0;
    assert.ok(count >= 8, `${page.category} has ${count}`);
  }
});
