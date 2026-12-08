#!/usr/bin/env node
// Keep skills-data.json usable in partial checkouts.
// Prefer a full regen when every pack is present. Otherwise leave the
// committed catalog alone and only upsert discovered skills.

import { spawnSync } from "node:child_process";
import path from "path";
import { fileURLToPath } from "url";
import { missingSkillPacks } from "./generate-skills-index.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

function run(script) {
  const result = spawnSync(process.execPath, [script], {
    cwd: ROOT,
    stdio: "inherit",
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

const missing = missingSkillPacks();
if (missing.length === 0) {
  run(path.join("scripts", "generate-skills-index.js"));
  process.exit(0);
}

console.warn(
  `Skipping full catalog rebuild; missing packs:\n- ${missing.join("\n- ")}\n` +
    `Upserting discovered skills into the committed catalog instead.`
);
run(path.join("scripts", "upsert-discovered-skills.js"));
