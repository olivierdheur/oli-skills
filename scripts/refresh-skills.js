#!/usr/bin/env node
// Find strong public skills on GitHub and copy the markdown into
// .discovered/skills. The weekly workflow opens a pull request from that
// result. It does not push to main, because a push there publishes the npm package.

import fs from "fs";
import path from "path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "url";
import {
  ALLOWED_LICENSES,
  findSecret,
  folderName,
  isSafeGitPath,
  isSafeMarkdownName,
  isSafeRepo,
  isSafeSha,
  plainText,
  pushedWithinDays,
  readSkillMeta,
  scoreSkill,
  selectNewSkills,
  unusableReason,
} from "./lib/skill-gates.js";
import { missingSkillPacks } from "./generate-skills-index.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DISCOVERED = path.join(ROOT, ".discovered", "skills");
const CONFIG_PATH = path.join(ROOT, "scripts", "skill-sources.json");
const REPORT_PATH = path.join(ROOT, "scripts", "skill-refresh-report.md");
const dryRun = process.argv.includes("--dry-run");

function loadConfig() {
  const config = JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
  const since = new Date(Date.now() - config.pushedWithinDays * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);
  return {
    ...config,
    scanRepos: Number(process.env.SCAN_REPOS || config.scanRepos),
    scanSkillsPerRepo: Number(process.env.SCAN_SKILLS || config.scanSkillsPerRepo),
    maxNewPerRun: Number(process.env.MAX_NEW_SKILLS || config.maxNewPerRun),
    search: config.search.map((query) => query.replaceAll("{since}", since)),
  };
}

async function github(pathname) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "oli-skills-refresh",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const response = await fetch(`https://api.github.com${pathname}`, { headers });
  if (response.status === 404) return null;
  if (response.status === 403 || response.status === 429) {
    throw new Error(`GitHub rate limit on ${pathname}. Set GITHUB_TOKEN and run the job again.`);
  }
  if (!response.ok) {
    throw new Error(`GitHub ${response.status} for ${pathname}`);
  }
  return response.json();
}

async function searchRepos(query, limit) {
  const data = await github(
    `/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=${limit}`
  );
  return data?.items ?? [];
}

function catalogNames() {
  const file = path.join(ROOT, "src", "lib", "skills-data.json");
  const skills = JSON.parse(fs.readFileSync(file, "utf8"));
  return new Set(skills.map((skill) => String(skill.name).toLowerCase()));
}

function readImported() {
  if (!fs.existsSync(DISCOVERED)) return new Map();
  const imported = new Map();
  for (const folder of fs.readdirSync(DISCOVERED)) {
    const metaPath = path.join(DISCOVERED, folder, ".source.json");
    if (!fs.existsSync(metaPath)) continue;
    const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
    imported.set(`${meta.repo}@${meta.path}`, { ...meta, folder });
  }
  return imported;
}

function skillMarkdownPaths(tree, limit) {
  return (tree?.tree ?? [])
    .filter((item) => item.type === "blob" && item.mode !== "120000" && item.path.endsWith("/SKILL.md"))
    .filter((item) => /(^|\/)skills\//i.test(item.path))
    .filter((item) => !item.path.split("/").includes(".."))
    .slice(0, limit);
}

async function download(repo, sha, filePath) {
  if (!isSafeRepo(repo) || !isSafeSha(sha) || !isSafeGitPath(filePath)) return null;
  const encoded = filePath.split("/").map((part) => encodeURIComponent(part)).join("/");
  const url = `https://raw.githubusercontent.com/${repo}/${sha}/${encoded}`;
  let response;
  try {
    response = await fetch(url, {
      redirect: "error",
      headers: { "User-Agent": "oli-skills-refresh" },
    });
  } catch {
    return null;
  }
  if (!response.ok) return null;
  return response.text();
}

function siblingMarkdown(tree, skillPath, maxBytes) {
  const dir = path.posix.dirname(skillPath);
  return (tree.tree ?? []).filter((item) => {
    if (item.type !== "blob" || item.mode === "120000" || !item.path.endsWith(".md")) return false;
    if (!isSafeGitPath(item.path) || !isSafeMarkdownName(path.posix.basename(item.path))) return false;
    if (item.size > maxBytes) return false;
    const parent = path.posix.dirname(item.path);
    // Same skill folder, or one markdown references/ child folder.
    return parent === dir || parent === `${dir}/references`;
  });
}

async function inspectRepo(repo, config, rejected) {
  if (!isSafeRepo(repo?.full_name || "") || !repo.default_branch) {
    rejected.push({ repo: repo?.full_name || "unknown", reason: "repository is missing" });
    return [];
  }
  const license = repo.license?.spdx_id || "";
  if (!ALLOWED_LICENSES.includes(license)) {
    rejected.push({
      repo: repo.full_name,
      reason: license ? `license ${license} is not MIT, Apache-2.0, or BSD` : "no detected license",
    });
    return [];
  }
  if (repo.stargazers_count < config.minStars) {
    rejected.push({ repo: repo.full_name, reason: `only ${repo.stargazers_count} stars` });
    return [];
  }
  if (!pushedWithinDays(repo.pushed_at, config.pushedWithinDays)) {
    rejected.push({ repo: repo.full_name, reason: `no push in ${config.pushedWithinDays} days` });
    return [];
  }

  const commit = await github(`/repos/${repo.full_name}/commits/${encodeURIComponent(repo.default_branch)}`);
  if (!commit || !isSafeSha(commit.sha)) {
    rejected.push({ repo: repo.full_name, reason: "could not read a commit" });
    return [];
  }
  const tree = await github(`/repos/${repo.full_name}/git/trees/${commit.sha}?recursive=1`);
  if (!tree || tree.truncated) {
    rejected.push({ repo: repo.full_name, reason: "repository tree is too large to scan" });
    return [];
  }

  const skills = [];
  const paths = skillMarkdownPaths(tree, config.scanSkillsPerRepo);
  if (paths.length === 0) {
    rejected.push({ repo: repo.full_name, reason: "no SKILL.md files" });
    return [];
  }

  for (const entry of paths) {
    if (entry.size > config.maxSkillBytes) {
      rejected.push({ repo: repo.full_name, path: entry.path, reason: "SKILL.md is larger than 100 KB" });
      continue;
    }
    const files = [];
    let blocked = false;
    for (const file of siblingMarkdown(tree, entry.path, config.maxSkillBytes)) {
      const text = await download(repo.full_name, commit.sha, file.path);
      if (text == null) continue;
      const secret = findSecret(text);
      if (secret) {
        rejected.push({ repo: repo.full_name, path: entry.path, reason: `looks like a ${secret}` });
        blocked = true;
        break;
      }
      const relative = path.posix.relative(path.posix.dirname(entry.path), file.path);
      if (!relative || relative.startsWith("..") || path.posix.isAbsolute(relative)) continue;
      files.push({ name: relative, text });
    }
    if (blocked) continue;
    const skillFile = files.find((file) => file.name === "SKILL.md");
    if (!skillFile) continue;
    const meta = readSkillMeta(skillFile.text);
    if (meta.error) {
      rejected.push({ repo: repo.full_name, path: entry.path, reason: meta.error });
      continue;
    }
    const unusable = unusableReason(entry.path, skillFile.text);
    if (unusable) {
      rejected.push({ repo: repo.full_name, path: entry.path, reason: unusable });
      continue;
    }
    const owner = repo.full_name.split("/")[0];
    skills.push({
      repo: repo.full_name,
      path: entry.path,
      sha: commit.sha,
      license,
      stars: repo.stargazers_count,
      pushedAt: repo.pushed_at,
      name: meta.name,
      description: meta.description,
      folder: folderName(owner, meta.name),
      url: `https://github.com/${repo.full_name}/blob/${commit.sha}/${entry.path}`,
      score: scoreSkill({
        stars: repo.stargazers_count,
        pushedAt: repo.pushed_at,
        description: meta.description,
      }),
      files,
    });
  }
  return skills;
}

function writeSkill(skill) {
  if (!isSafeRepo(skill.repo) || !isSafeSha(skill.sha) || !isSafeGitPath(skill.path)) {
    throw new Error(`Refusing to write an unsafe source path for ${skill.repo}`);
  }
  const dir = path.join(DISCOVERED, skill.folder);
  const root = path.resolve(DISCOVERED);
  if (!path.resolve(dir).startsWith(root + path.sep)) {
    throw new Error(`Refusing to write outside ${DISCOVERED}`);
  }
  fs.mkdirSync(dir, { recursive: true });
  for (const file of skill.files) {
    const rel = String(file.name || "").replaceAll("\\", "/");
    if (!rel || rel.startsWith("/") || rel.includes("..")) continue;
    if (!isSafeMarkdownName(path.posix.basename(rel))) continue;
    if (!isSafeGitPath(rel)) continue;
    const target = path.join(dir, ...rel.split("/"));
    if (!path.resolve(target).startsWith(path.resolve(dir) + path.sep)) continue;
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, file.text);
  }
  fs.writeFileSync(
    path.join(dir, ".source.json"),
    JSON.stringify(
      {
        repo: skill.repo,
        path: skill.path,
        sha: skill.sha,
        license: skill.license,
        stars: skill.stars,
        url: skill.url,
      },
      null,
      2
    )
  );
}

function reportMarkdown({ added, updated, rejected }) {
  const line = (skill) =>
    `- ${plainText(skill.name)} from ${plainText(skill.repo, 60)} (${Number(skill.stars) || 0} stars, ${plainText(skill.license, 32)})`;
  const rejectedLine = (item) =>
    `- ${plainText(item.repo, 60)}${item.path ? ` ${plainText(item.path, 120)}` : ""}: ${plainText(item.reason, 160)}`;
  const shown = rejected.slice(0, 30);
  return [
    "# Weekly skill refresh",
    "",
    "Only markdown is copied. Install scripts stay in the upstream repo.",
    "A skill is kept when it lives in a skills folder, the repo was pushed in the last 90 days, has at least 50 stars, uses MIT, Apache-2.0, or BSD, and its SKILL.md names a job.",
    "Subskills, plugin-only skills, and skills that need scripts are skipped, because the catalog copies markdown only.",
    "",
    `## Added (${added.length})`,
    "",
    added.length ? added.map(line).join("\n") : "None this week.",
    "",
    `## Updated (${updated.length})`,
    "",
    updated.length ? updated.map(line).join("\n") : "None this week.",
    "",
    `## Rejected (${rejected.length})`,
    "",
    shown.length ? shown.map(rejectedLine).join("\n") : "None.",
    rejected.length > shown.length ? `\n${rejected.length - shown.length} more were rejected.` : "",
    "",
  ].join("\n");
}

function updateCatalog() {
  const missing = missingSkillPacks();
  if (missing.length === 0) {
    const generated = spawnSync("node", ["scripts/generate-skills-index.js"], {
      cwd: ROOT,
      stdio: "inherit",
    });
    if (generated.status !== 0) process.exit(generated.status ?? 1);
    return "full";
  }

  console.warn(
    `Catalog packs missing (${missing.join(", ")}); upserting discovered skills only.`
  );
  const upserted = spawnSync("node", ["scripts/upsert-discovered-skills.js"], {
    cwd: ROOT,
    stdio: "inherit",
  });
  if (upserted.status !== 0) process.exit(upserted.status ?? 1);
  return "upsert";
}

async function main() {
  const config = loadConfig();
  const rejected = [];
  const seenRepos = new Set();
  const repos = [];

  for (const trusted of config.trusted) {
    const repo = await github(`/repos/${trusted.repo}`);
    if (!repo) {
      rejected.push({ repo: trusted.repo, reason: "repository not found" });
      continue;
    }
    seenRepos.add(repo.full_name);
    repos.push(repo);
  }

  for (const query of config.search) {
    const found = await searchRepos(query, config.scanRepos);
    for (const repo of found) {
      if (seenRepos.has(repo.full_name)) continue;
      seenRepos.add(repo.full_name);
      repos.push(repo);
    }
  }

  const imported = readImported();
  const candidates = [];
  for (const repo of repos) {
    const skills = await inspectRepo(repo, config, rejected);
    candidates.push(...skills);
  }

  const updates = [];
  const fresh = [];
  for (const skill of candidates) {
    const current = imported.get(`${skill.repo}@${skill.path}`);
    if (!current) {
      fresh.push(skill);
      continue;
    }
    if (current.sha !== skill.sha) updates.push({ ...skill, folder: current.folder });
  }

  const { chosen, skipped } = selectNewSkills(fresh, {
    maxNew: config.maxNewPerRun,
    maxPerRepo: config.maxPerRepo,
    existingNames: catalogNames(),
  });
  rejected.push(...skipped.map((item) => ({ repo: item.repo, path: item.path, reason: item.reason })));

  const usedFolders = new Set(fs.existsSync(DISCOVERED) ? fs.readdirSync(DISCOVERED) : []);
  const added = [];
  for (const skill of chosen) {
    if (usedFolders.has(skill.folder)) {
      rejected.push({ repo: skill.repo, path: skill.path, reason: "folder name already used" });
      continue;
    }
    usedFolders.add(skill.folder);
    added.push(skill);
  }

  if (!dryRun) {
    for (const skill of [...updates, ...added]) writeSkill(skill);
    if (updates.length > 0 || added.length > 0) {
      updateCatalog();
    }
  }

  const report = reportMarkdown({ added, updated: updates, rejected });
  if (!dryRun) fs.writeFileSync(REPORT_PATH, report);
  console.log(report);
  console.log(dryRun ? "Dry run: no files written." : `Wrote ${added.length} new and ${updates.length} updated skills.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
