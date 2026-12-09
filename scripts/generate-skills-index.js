#!/usr/bin/env node
import crypto from "crypto";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { detectCategory } from "./skill-categories.js";
import { assessSkillUsability } from "./lib/skill-gates.js";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

export const SKILLS_DIRS = [
  { path: ".agents/skills", source: "agents" },
  { path: ".cursor/skills", source: "cursor" },
  { path: ".superpowers/skills", source: "superpowers" },
  { path: ".marketing/skills", source: "marketing" },
  { path: ".vercel-skills/skills", source: "vercel" },
  { path: ".claude-seo/skills", source: "seo" },
  { path: ".agency/skills", source: "agency" },
  { path: ".mattpocock/skills", source: "mattpocock" },
  { path: ".jmanico/skills", source: "jmanico" },
  { path: ".heygen/skills", source: "heygen" },
  { path: ".21st/skills", source: "21st" },
  { path: ".bradautomates/skills", source: "bradautomates" },
  { path: ".apify/skills", source: "apify" },
  { path: ".langchain/skills", source: "langchain" },
  { path: ".aws/skills", source: "aws" },
  { path: ".owasp/skills", source: "owasp" },
  { path: ".phaedra/skills", source: "phaedra" },
  { path: ".productside/skills", source: "productside" },
  { path: ".consulting/skills", source: "consulting" },
  { path: ".strategy/skills", source: "strategy" },
  { path: ".deallens/skills", source: "deallens" },
  { path: ".gtm/skills", source: "gtm" },
  { path: ".finance/skills", source: "finance" },
  { path: ".analytics/skills", source: "analytics" },
  { path: ".claude-legal/skills", source: "claude-legal" },
  { path: ".lq-skills/skills", source: "lq-skills" },
  { path: ".kevin/skills", source: "kevin" },
  { path: ".uk-legal/skills", source: "uk-legal" },
  { path: ".ukummar-legal/skills", source: "ukummar-legal" },
  { path: ".social-media/skills", source: "social-media" },
  { path: ".aaron-marketing/skills", source: "aaron-marketing" },
  { path: ".business-skills/skills", source: "business-skills" },
  { path: ".pawbytes/skills", source: "pawbytes" },
  { path: ".affitor/skills", source: "affitor" },
  { path: ".content-creation/skills", source: "content-creation" },
  { path: ".copywriting/skills", source: "copywriting" },
  { path: ".fyp/skills", source: "fyp" },
  { path: ".gen-media/skills", source: "gen-media" },
  { path: ".pexo/skills", source: "pexo" },
  { path: ".comfiest/skills", source: "comfiest" },
  { path: ".media-skills/skills", source: "media-skills" },
  { path: ".comfyui-dev/skills", source: "comfyui-dev" },
  { path: ".amazon-sp/skills", source: "amazon-sp" },
  { path: ".vibe-seller/skills", source: "vibe-seller" },
  { path: ".hasdata/skills", source: "hasdata" },
  { path: ".growth-marketing/skills", source: "growth-marketing" },
  { path: ".fivetran/skills", source: "fivetran" },
  { path: ".discovered/skills", source: "discovered" },
];

/** True when a pack dir exists and has at least one SKILL.md (discovered may be empty). */
export function skillPackIsPresent(dirPath, { allowEmpty = false } = {}) {
  const fullDirPath = path.join(ROOT, dirPath);
  if (!fs.existsSync(fullDirPath)) return false;
  let entries;
  try {
    entries = fs.readdirSync(fullDirPath, { withFileTypes: true });
  } catch {
    return false;
  }
  const skillDirs = entries.filter((entry) => entry.isDirectory());
  if (skillDirs.length === 0) return allowEmpty;
  return skillDirs.some((entry) =>
    fs.existsSync(path.join(fullDirPath, entry.name, "SKILL.md"))
  );
}

export function missingSkillPacks() {
  return SKILLS_DIRS.filter(({ path: dirPath, source }) => {
    const allowEmpty = source === "discovered";
    return !skillPackIsPresent(dirPath, { allowEmpty });
  }).map(({ path: dirPath }) => dirPath);
}

function listMarkdownFiles(dir) {
  const files = [];
  const walk = (current, prefix) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      if (entry.name === "node_modules" || entry.name === ".git") continue;
      const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(full, rel);
      } else if (entry.isFile() && entry.name.endsWith(".md")) {
        files.push(rel);
      }
    }
  };
  walk(dir, "");
  return files;
}

function getSkillsFromDir(dirPath, source) {
  const fullDirPath = path.join(ROOT, dirPath);
  if (!fs.existsSync(fullDirPath)) return [];

  const skillDirs = fs.readdirSync(fullDirPath).filter((dir) => {
    const fullPath = path.join(fullDirPath, dir);
    return fs.statSync(fullPath).isDirectory();
  });

  return skillDirs
    .map((slug) => {
      const skillPath = path.join(fullDirPath, slug, "SKILL.md");
      if (!fs.existsSync(skillPath)) return null;

      const fileContents = fs.readFileSync(skillPath, "utf8");
      const { data, content } = matter(fileContents);

      const skillDir = path.join(fullDirPath, slug);
      const files = listMarkdownFiles(skillDir);
      
      const filesContent = {};
      for (const file of files) {
        filesContent[file] = fs.readFileSync(path.join(skillDir, file), "utf8");
      }

      const skillName = data.name || slug;
      
      // Extract description from YAML frontmatter, or from blockquote (> ...) in content
      let skillDescription = data.description || "";
      if (!skillDescription && content) {
        const blockquoteMatch = content.match(/^>\s*(.+)$/m);
        if (blockquoteMatch) {
          skillDescription = blockquoteMatch[1].trim();
        }
      }

      const usability = assessSkillUsability({
        name: skillName,
        description: skillDescription,
        markdown: fileContents,
      });
      if (!usability.ok) {
        console.warn(`Skipping unusable skill ${source}/${slug}: ${usability.reason}`);
        return null;
      }

      return {
        slug: `${source}/${slug}`,
        name: skillName,
        description: skillDescription,
        content,
        files,
        filesContent,
        source,
        category: detectCategory(skillName, skillDescription, source),
      };
    })
    .filter(Boolean);
}

function generateIndex({
  // Default to strict so a partial checkout cannot silently drop packs from
  // skills-data.json. Pass --allow-missing-packs only when intentional.
  strict = !process.argv.includes("--allow-missing-packs"),
} = {}) {
  const missing = missingSkillPacks();
  if (missing.length > 0) {
    const detail = missing.join("\n- ");
    if (strict) {
      throw new Error(
        `Refusing to rebuild the catalog; missing skill packs:\n- ${detail}\n` +
          `Fix the packs, or pass --allow-missing-packs to rebuild without them.`
      );
    }
    console.warn(
      `Warning: missing skill packs (catalog will omit them):\n- ${detail}`
    );
  }

  const allSkills = [];
  for (const { path: dirPath, source } of SKILLS_DIRS) {
    allSkills.push(...getSkillsFromDir(dirPath, source));
  }
  allSkills.sort((a, b) => a.name.localeCompare(b.name));

  const outputPath = path.join(ROOT, "src/lib/skills-data.json");
  fs.writeFileSync(outputPath, JSON.stringify(allSkills, null, 2));
  writeCatalogMeta(allSkills);
  console.log(`Generated ${allSkills.length} skills to src/lib/skills-data.json`);
}

function writeCatalogMeta(skills) {
  const metaPath = path.join(ROOT, "src/lib/catalog-meta.json");
  const fingerprint = crypto
    .createHash("sha256")
    .update(skills.map((skill) => `${skill.slug}\n${skill.name}\n${skill.description}`).join("\n"))
    .digest("hex");
  let previous = {};
  if (fs.existsSync(metaPath)) {
    previous = JSON.parse(fs.readFileSync(metaPath, "utf8"));
  }
  const unchanged = previous.fingerprint === fingerprint && previous.updatedAt;
  const updatedAt = unchanged ? previous.updatedAt : new Date().toISOString().slice(0, 10);
  fs.writeFileSync(
    metaPath,
    `${JSON.stringify({ updatedAt, count: skills.length, fingerprint }, null, 2)}\n`
  );
}

const isCli =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) {
  generateIndex();
}
