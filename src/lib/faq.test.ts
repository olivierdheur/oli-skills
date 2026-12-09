import assert from "node:assert/strict";
import { test } from "node:test";
import { FAQ_ITEMS, faqPageJsonLd } from "./faq.ts";

test("keeps the install questions and the audience question", () => {
  const questions = FAQ_ITEMS.map((item) => item.question);
  assert.equal(questions[0], "Do these work outside Claude Code?");
  assert.ok(questions.includes("Who is it for?"));
  assert.equal(questions.length, 12);
});

test("says who the catalog is for without naming a host", () => {
  const audience = FAQ_ITEMS.find((item) => item.question === "Who is it for?");
  assert.ok(audience);
  assert.match(audience.answer, /Vibecoders/);
  assert.match(audience.answer, /indie hackers/);
  assert.match(audience.answer, /A project and an agent are enough\.$/);
  const blob = FAQ_ITEMS.map((item) => `${item.question} ${item.answer}`).join("\n");
  assert.doesNotMatch(blob, /vercel/i);
});

test("builds FAQ structured data from the same list", () => {
  const data = faqPageJsonLd();
  assert.equal(data["@type"], "FAQPage");
  assert.equal(data.mainEntity.length, FAQ_ITEMS.length);
  assert.equal(data.mainEntity[6].name, "Who is it for?");
  assert.equal(data.mainEntity[6].acceptedAnswer.text, FAQ_ITEMS[6].answer);
});
