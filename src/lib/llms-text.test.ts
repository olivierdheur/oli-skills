import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { llmsText } from "./llms-text.ts";

const skills = JSON.parse(
  fs.readFileSync(new URL("./skills-data.json", import.meta.url), "utf8")
);

test("short llms.txt tells an agent the command sequence and registries", () => {
  const text = llmsText(false, skills);
  assert.match(text, /npx oli-skills can /);
  assert.match(text, /registry\.json/);
  assert.match(text, /stack_registry\.json/);
  assert.match(text, /agent-skills\/index\.json/);
});

test("full llms.txt lists stack capabilities", () => {
  const text = llmsText(true, skills);
  assert.match(text, /legal\.nda-review/);
  assert.match(text, /video\.generate/);
});
