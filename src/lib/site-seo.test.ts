import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  CATALOG_SENTENCE,
  duplicateSkillNames,
  HOME_DESCRIPTION,
  HOME_TITLE,
  indexablePaths,
  installCommand,
  installSentence,
  isThinSkillContent,
  relatedInCategory,
  sameNameSiblings,
  isDuplicateSkillFile,
  rewriteSkillHref,
  skillFileName,
  skillFileParam,
  skillDocumentTitle,
  skillMetaDescription,
  splitSkillHeading,
  upstreamRepo,
  whenToUse,
} from "./site-seo.ts";

test("home title names the product and target agents", () => {
  assert.equal(
    HOME_TITLE,
    "Skills Mixer: free Agent Skills for Cursor, Claude Code, and Codex"
  );
  assert.match(HOME_DESCRIPTION, /Browse free Agent Skills/);
  assert.match(HOME_DESCRIPTION, /Cursor/);
  assert.match(HOME_DESCRIPTION, /Claude Code/);
  assert.match(HOME_DESCRIPTION, /npx oli-skills/);
});

test("marks only repeated skill names as duplicates", () => {
  const duplicates = duplicateSkillNames(["cro", "cro", "seo-audit"]);
  assert.deepEqual([...duplicates], ["cro"]);
});

test("uses the markdown heading as the page title and drops that heading from the body", () => {
  const split = splitSkillHeading("\n# Conversion Rate Optimization (CRO)\n\n## Framework\n", "cro");
  assert.equal(split.heading, "Conversion Rate Optimization (CRO)");
  assert.equal(split.body.startsWith("## Framework"), true);
  assert.equal(
    skillDocumentTitle(split.heading, "marketing", false),
    "Conversion Rate Optimization (CRO) skill | Skills Mixer"
  );
});

test("disambiguates a shared skill name with its source", () => {
  assert.equal(
    skillDocumentTitle("NDA Review", "claude-legal", true),
    "NDA Review (claude-legal) skill | Skills Mixer"
  );
});

test("does not append a second skill word when the heading already says skill", () => {
  assert.equal(skillDocumentTitle("SEO skill", "seo", false), "SEO skill | Skills Mixer");
});

test("meta description keeps one job sentence and the install line", () => {
  const description = skillMetaDescription(
    "When the user wants more conversions. The rest is detail.",
    "cro"
  );
  assert.match(description, /^When the user wants more conversions\./);
  assert.match(description, /npx oli-skills install cro\./);
  assert.ok(description.length <= 180);
  assert.equal(installSentence("cro").includes("Cursor, Claude, Codex"), true);
});

test("rewrites a relative skill reference and leaves absolute URLs alone", () => {
  assert.equal(
    rewriteSkillHref("references/form.md", "marketing/cro"),
    "/skill/marketing/cro/references/form"
  );
  assert.equal(
    rewriteSkillHref("https://github.com/coreyhaines31/marketingskills", "marketing/cro"),
    "https://github.com/coreyhaines31/marketingskills"
  );
});

test("serves the CRO form reference from the catalog", () => {
  const skills = JSON.parse(fs.readFileSync(new URL("./skills-data.json", import.meta.url), "utf8")) as {
    slug: string;
    files: string[];
    filesContent: Record<string, string>;
  }[];
  const cro = skills.find((skill) => skill.slug === "marketing/cro");
  assert.ok(cro);
  assert.ok(cro.files.includes("references/form.md"));
  assert.match(cro.filesContent["references/form.md"], /^# Form CRO/);
  assert.match(cro.filesContent["references/experiments.md"], /^# Page CRO Experiment Ideas/);
});

test("maps a nested markdown file onto the skill URL", () => {
  assert.deepEqual(skillFileParam("references/form.md"), ["references", "form"]);
  assert.deepEqual(skillFileParam("AGENTS.md"), ["AGENTS"]);
  assert.equal(skillFileName(["marketing", "cro", "references", "form"]), "references/form.md");
  assert.equal(skillFileName(["marketing", "cro"]), null);
  assert.equal(isDuplicateSkillFile("SKILL"), true);
  assert.equal(isDuplicateSkillFile("references/form"), false);
});

test("treats the SKILL file segment as the duplicate of the skill page", () => {
  assert.equal(isDuplicateSkillFile("SKILL"), true);
  assert.equal(isDuplicateSkillFile("form"), false);
});

test("catalog sentence names the product, the price, and the install command", () => {
  assert.match(CATALOG_SENTENCE, /^Skills Mixer is a free catalog/);
  assert.match(CATALOG_SENTENCE, /npx oli-skills\.$/);
});

test("treats a skill under 120 words as thin", () => {
  assert.equal(isThinSkillContent("short skill"), true);
  assert.equal(isThinSkillContent(Array.from({ length: 120 }, () => "word").join(" ")), false);
});

test("quotes an install name that contains a space", () => {
  assert.equal(installCommand("cro"), "npx oli-skills install cro");
  assert.equal(installCommand("marketing/cro"), "npx oli-skills install marketing/cro");
  assert.equal(installCommand("Image Prompt"), "npx oli-skills install 'Image Prompt'");
});

test("links three other skills in the category and the other copies of a name", () => {
  const skills = [
    { slug: "a/one", name: "One", category: "Marketing > SEO", source: "a" },
    { slug: "b/two", name: "Two", category: "Marketing > SEO", source: "b" },
    { slug: "c/three", name: "Three", category: "Marketing > SEO", source: "c" },
    { slug: "d/four", name: "Four", category: "Marketing > SEO", source: "d" },
    { slug: "e/one", name: "One", category: "Other", source: "e" },
    { slug: "f/other", name: "Other", category: "Other", source: "f" },
  ];
  assert.deepEqual(
    relatedInCategory(skills, "a/one", "Marketing > SEO").map((skill) => skill.slug),
    ["d/four", "c/three", "b/two"]
  );
  assert.deepEqual(
    sameNameSiblings(skills, "a/one", "One").map((skill) => skill.slug),
    ["e/one"]
  );
});

test("sitemap paths are the home page, packs, stacks, and skill pages", () => {
  assert.deepEqual(indexablePaths(["marketing/cro"], ["saas-launch"], ["marketing"]), [
    "/",
    "/packs",
    "/packs/marketing",
    "/stacks",
    "/stacks/saas-launch",
    "/skill/marketing/cro",
  ]);
});

test("reads a when-to-use paragraph and a github source", () => {
  const content = "## When to Use\n\nUse it for landing pages.\n\n## Next\n\nSource: https://github.com/acme/skills.\n";
  assert.equal(whenToUse(content), "Use it for landing pages.");
  assert.equal(upstreamRepo(content), "https://github.com/acme/skills");
});
