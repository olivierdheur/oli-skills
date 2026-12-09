#!/usr/bin/env node
// Merge .discovered/skills into src/lib/skills-data.json without rescanning
// every skill pack. Use this when a checkout is missing packs (for example an
// uninitialized submodule) and a full generate-skills-index.js pass would drop
// skills that only still exist inside the committed catalog JSON.

import crypto from "crypto";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { fileURLToPath } from "url";
import { detectCategory } from "./skill-categories.js";
import { assessSkillUsability, catalogSkillMarkdown } from "./lib/skill-gates.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DISCOVERED = path.join(ROOT, ".discovered", "skills");
const CATALOG_PATH = path.join(ROOT, "src", "lib", "skills-data.json");
const META_PATH = path.join(ROOT, "src", "lib", "catalog-meta.json");

function listMarkdownFiles(dir) {
  const files = [];
  const walk = (current, prefix) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      if (entry.name === "node_modules" || entry.name === ".git") continue;
      const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) walk(full, rel);
      else if (entry.isFile() && entry.name.endsWith(".md")) files.push(rel);
    }
  };
  walk(dir, "");
  return files;
}

function readDiscoveredSkill(folder) {
  const skillDir = path.join(DISCOVERED, folder);
  const skillPath = path.join(skillDir, "SKILL.md");
  if (!fs.existsSync(skillPath)) return null;

  const fileContents = fs.readFileSync(skillPath, "utf8");
  const { data, content } = matter(fileContents);
  const files = listMarkdownFiles(skillDir);
  const filesContent = {};
  for (const file of files) {
    filesContent[file] = fs.readFileSync(path.join(skillDir, file), "utf8");
  }

  const skillName = data.name || folder;
  let skillDescription = data.description || "";
  if (!skillDescription && content) {
    const blockquoteMatch = content.match(/^>\s*(.+)$/m);
    if (blockquoteMatch) skillDescription = blockquoteMatch[1].trim();
  }

  const usability = assessSkillUsability({
    name: skillName,
    description: skillDescription,
    markdown: fileContents,
  });
  if (!usability.ok) {
    console.warn(`Skipping unusable discovered skill ${folder}: ${usability.reason}`);
    return null;
  }

  return {
    slug: `discovered/${folder}`,
    name: skillName,
    description: skillDescription,
    content,
    files,
    filesContent,
    source: "discovered",
    category: detectCategory(skillName, skillDescription, "discovered"),
  };
}

function writeCatalogMeta(skills) {
  const fingerprint = crypto
    .createHash("sha256")
    .update(skills.map((skill) => `${skill.slug}\n${skill.name}\n${skill.description}`).join("\n"))
    .digest("hex");
  let previous = {};
  if (fs.existsSync(META_PATH)) {
    previous = JSON.parse(fs.readFileSync(META_PATH, "utf8"));
  }
  const unchanged = previous.fingerprint === fingerprint && previous.updatedAt;
  const updatedAt = unchanged ? previous.updatedAt : new Date().toISOString().slice(0, 10);
  fs.writeFileSync(
    META_PATH,
    `${JSON.stringify({ updatedAt, count: skills.length, fingerprint }, null, 2)}\n`
  );
}

function main() {
  if (!fs.existsSync(CATALOG_PATH)) {
    throw new Error(`Missing catalog at ${CATALOG_PATH}`);
  }
  if (!fs.existsSync(DISCOVERED)) {
    throw new Error(`Missing discovered skills at ${DISCOVERED}`);
  }

  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, "utf8"));
  const bySlug = new Map(catalog.map((skill) => [skill.slug, skill]));
  const liveSlugs = new Set();
  let added = 0;
  let updated = 0;

  for (const folder of fs.readdirSync(DISCOVERED)) {
    const full = path.join(DISCOVERED, folder);
    if (!fs.statSync(full).isDirectory()) continue;
    const skill = readDiscoveredSkill(folder);
    if (!skill) continue;
    liveSlugs.add(skill.slug);
    if (bySlug.has(skill.slug)) updated += 1;
    else added += 1;
    bySlug.set(skill.slug, skill);
  }

  let removed = 0;
  for (const [slug, skill] of bySlug) {
    if (skill.source === "discovered" && !liveSlugs.has(slug)) {
      bySlug.delete(slug);
      removed += 1;
      continue;
    }
    const usability = assessSkillUsability({
      name: skill.name,
      description: skill.description,
      markdown: catalogSkillMarkdown(skill),
      content: skill.content,
    });
    if (!usability.ok) {
      console.warn(`Removing unusable catalog skill ${slug}: ${usability.reason}`);
      bySlug.delete(slug);
      removed += 1;
    }
  }

  const allSkills = [...bySlug.values()].sort((a, b) => a.name.localeCompare(b.name));
  fs.writeFileSync(CATALOG_PATH, JSON.stringify(allSkills, null, 2));
  writeCatalogMeta(allSkills);
  console.log(
    `Upserted discovered skills into catalog (${added} added, ${updated} updated, ${removed} removed, ${allSkills.length} total).`
  );
}

main();
