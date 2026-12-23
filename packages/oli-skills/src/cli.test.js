import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const cli = path.join(path.dirname(fileURLToPath(import.meta.url)), "cli.js");

function run(args, cwd) {
  return spawnSync(process.execPath, [cli, ...args], {
    cwd,
    encoding: "utf8",
  });
}

test("search --json returns slug records", () => {
  const result = run(["search", "cro", "--json"], process.cwd());
  assert.equal(result.status, 0, result.stderr);
  const payload = JSON.parse(result.stdout);
  assert.ok(Array.isArray(payload.skills));
  assert.ok(payload.skills.some((skill) => skill.slug === "marketing/cro"));
  assert.equal(payload.skills[0].slug, "marketing/cro");
});

test("install by slug writes the skill under its source folder", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "oli-skills-"));
  const result = run(["install", "marketing/cro"], dir);
  assert.equal(result.status, 0, result.stderr + result.stdout);
  assert.equal(fs.existsSync(path.join(dir, ".skills", "marketing", "cro", "SKILL.md")), true);
});

test("a bare duplicate name exits non-zero and prints candidate slugs", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "oli-skills-"));
  const result = run(["install", "seo-audit"], dir);
  assert.notEqual(result.status, 0);
  const text = `${result.stdout}\n${result.stderr}`;
  assert.match(text, /seo\/seo-audit|marketing\/seo-audit/);
  assert.equal(fs.existsSync(path.join(dir, ".skills")), false);
});

test("install with no names does not copy the catalog", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "oli-skills-"));
  const result = run(["install"], dir);
  assert.notEqual(result.status, 0);
  assert.equal(fs.existsSync(path.join(dir, ".skills", "marketing")), false);
});

test("install --all copies the catalog", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "oli-skills-"));
  const result = run(["install", "--all"], dir);
  assert.equal(result.status, 0, result.stderr + result.stdout);
  assert.equal(fs.existsSync(path.join(dir, ".skills", "marketing", "cro", "SKILL.md")), true);
});

test("can --json finds the NDA capability", () => {
  const result = run(["can", "review an NDA", "--json"], process.cwd());
  assert.equal(result.status, 0, result.stderr);
  const payload = JSON.parse(result.stdout);
  assert.ok(payload.capabilities.some((capability) => capability.id === "legal.nda-review"));
});

test("stacks install --capability --dry-run lists slugs and writes nothing", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "oli-skills-"));
  const result = run(
    ["stacks", "install", "ecommerce-growth", "--capability", "store.convert", "--dry-run", "--json"],
    dir
  );
  assert.equal(result.status, 0, result.stderr + result.stdout);
  const payload = JSON.parse(result.stdout);
  assert.deepEqual(payload.install.sort(), [
    "business-skills/ab-testing",
    "growth-marketing/conversion-copywriter",
    "marketing/cro",
  ]);
  assert.equal(fs.existsSync(path.join(dir, ".skills")), false);
});

test("stacks preflight exits 3 when the capability is not installed", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "oli-skills-"));
  const result = run(["stacks", "preflight", "ecommerce-growth", "--capability", "store.convert", "--json"], dir);
  assert.equal(result.status, 3, result.stderr + result.stdout);
  const payload = JSON.parse(result.stdout);
  assert.equal(payload.ok, false);
});
