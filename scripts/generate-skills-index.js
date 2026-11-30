#!/usr/bin/env node
import crypto from "crypto";
import { execFileSync } from "node:child_process";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { detectCategory } from "./skill-categories.js";
import { preserveGitlinkSkills } from "./lib/catalog-preserve.js";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

const SKILLS_DIRS = [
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
      const files = fs.readdirSync(skillDir).filter((f) => f.endsWith(".md"));
      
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

function gitlinkPaths(paths) {
  try {
    const listed = execFileSync("git", ["ls-files", "-s", "--", ...paths], {
      cwd: ROOT,
      encoding: "utf8",
    });
    return listed
      .split("\n")
      .filter((line) => line.startsWith("160000"))
      .map((line) => line.split("\t")[1])
      .filter(Boolean);
  } catch {
    return [];
  }
}

function readPreviousCatalog(outputPath) {
  if (!fs.existsSync(outputPath)) return [];
  return JSON.parse(fs.readFileSync(outputPath, "utf8"));
}

function generateIndex() {
  const outputPath = path.join(ROOT, "src/lib/skills-data.json");
  const previous = readPreviousCatalog(outputPath);
  const fromDisk = [];
  for (const { path: dirPath, source } of SKILLS_DIRS) {
    fromDisk.push(...getSkillsFromDir(dirPath, source));
  }
  const allSkills = preserveGitlinkSkills(
    fromDisk,
    previous,
    SKILLS_DIRS,
    gitlinkPaths(SKILLS_DIRS.map((entry) => entry.path))
  ).toSorted((a, b) => a.name.localeCompare(b.name));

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

generateIndex();
