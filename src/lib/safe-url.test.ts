import assert from "node:assert/strict";
import test from "node:test";
import { safeHref } from "./safe-url.ts";

test("allows site paths and normal web links", () => {
  assert.equal(safeHref("/skill/cursor/review"), "/skill/cursor/review");
  assert.equal(safeHref("references/guide.md"), "references/guide.md");
  assert.equal(safeHref("#install"), "#install");
  assert.equal(safeHref("https://skillsmixer.com/"), "https://skillsmixer.com/");
  assert.equal(safeHref("mailto:hello@skillsmixer.com"), "mailto:hello@skillsmixer.com");
});

test("drops scriptable, protocol-relative, and credentialed links", () => {
  assert.equal(safeHref("javascript:alert(1)"), undefined);
  assert.equal(safeHref("data:text/html,hi"), undefined);
  assert.equal(safeHref("//evil.example/phish"), undefined);
  assert.equal(safeHref("https://user:secret@evil.example"), undefined);
});
