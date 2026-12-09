export const ALLOWED_LICENSES = [
  "MIT",
  "Apache-2.0",
  "BSD-2-Clause",
  "BSD-3-Clause",
  "BSD-3-Clause-Clear",
  "0BSD",
];

const SECRET_PATTERNS = [
  ["private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["AWS access key", /AKIA[0-9A-Z]{16}/],
  ["GitHub token", /ghp_[A-Za-z0-9]{20,}/],
  ["GitHub fine-grained token", /github_pat_[A-Za-z0-9_]{20,}/],
  ["OpenAI-style key", /sk-[A-Za-z0-9]{20,}/],
  ["Anthropic key", /sk-ant-[A-Za-z0-9_-]{20,}/],
  ["Slack token", /xox[baprs]-[A-Za-z0-9-]{10,}/],
  ["npm token", /npm_[A-Za-z0-9]{36}/],
];

export function isSafeRepo(fullName) {
  return /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(fullName);
}

export function isSafeSha(sha) {
  return /^[a-f0-9]{40}$/.test(sha);
}

export function isSafeGitPath(filePath) {
  if (typeof filePath !== "string" || filePath.length === 0 || filePath.length > 240) return false;
  if (filePath.startsWith("/") || filePath.includes("\\") || filePath.includes("..")) return false;
  return /^[A-Za-z0-9._@/-]+$/.test(filePath);
}

export function isSafeMarkdownName(name) {
  return /^[A-Za-z0-9][A-Za-z0-9._-]{0,80}\.md$/.test(name);
}

export function plainText(value, max = 80) {
  return String(value ?? "")
    .replace(/[@`<>]/g, "")
    .replace(/[\u0000-\u001f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function findSecret(text) {
  for (const [label, pattern] of SECRET_PATTERNS) {
    if (pattern.test(text)) return label;
  }
  return null;
}

function field(block, name) {
  const lines = block.split(/\r?\n/);
  const key = new RegExp(`^${name}:\\s*(.*)$`);
  const index = lines.findIndex((line) => key.test(line));
  if (index === -1) return "";

  const inline = lines[index].match(key)[1].trim();
  // Folded/block scalars: description: >- / | / > / |-
  if (/^[>|][+-]?$/.test(inline)) {
    const parts = [];
    for (let i = index + 1; i < lines.length; i += 1) {
      const line = lines[i];
      if (line.trim() === "") {
        parts.push("");
        continue;
      }
      if (!/^\s+/.test(line)) break;
      parts.push(line.replace(/^\s+/, ""));
    }
    return parts.join(" ").replace(/\s+/g, " ").trim();
  }

  return inline.replace(/^["']|["']$/g, "").trim();
}

export function readSkillMeta(markdown) {
  if (!markdown.startsWith("---\n") && !markdown.startsWith("---\r\n")) {
    return { error: "SKILL.md has no frontmatter" };
  }
  const end = markdown.indexOf("\n---", 3);
  if (end === -1) return { error: "SKILL.md frontmatter does not close" };
  const block = markdown.slice(markdown.indexOf("\n") + 1, end);
  const name = field(block, "name");
  const description = field(block, "description");
  if (!name) return { error: "SKILL.md has no name" };
  if (description.length < 40) return { error: "description is missing or shorter than 40 characters" };
  return { name, description };
}

const MIN_USABLE_BODY_CHARS = 80;

function stripFrontmatter(markdown) {
  const text = String(markdown || "");
  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) return text;
  const end = text.indexOf("\n---", 3);
  if (end === -1) return text;
  return text.slice(end + 4).replace(/^\r?\n/, "");
}

function frontmatterBlock(markdown) {
  const text = String(markdown || "");
  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) return "";
  const end = text.indexOf("\n---", 3);
  if (end === -1) return "";
  return text.slice(text.indexOf("\n") + 1, end);
}

/**
 * Reject skills that are not useful in the public catalog: authoring
 * stubs, explicit deprecations / redirects, and near-empty bodies.
 * Call this before writing a skill into skills-data.json or .discovered.
 */
export function assessSkillUsability({ name = "", description = "", markdown = "", content = "" } = {}) {
  const skillName = String(name || "").trim();
  const desc = String(description || "").trim();
  const md = String(markdown || "");
  const fm = frontmatterBlock(md);
  const body = (md ? stripFrontmatter(md) : String(content || "")).trim();

  if (/^your[- ]skill[- ]name$/i.test(skillName)) {
    return { ok: false, reason: "template placeholder name" };
  }
  if (/Replace with when the AI should activate this skill/i.test(desc)) {
    return { ok: false, reason: "template placeholder description" };
  }
  if (/deprecated:\s*["']?true/i.test(fm)) {
    return { ok: false, reason: "marked deprecated in frontmatter" };
  }
  if (
    /^\[DEPRECATED\]/i.test(desc) ||
    /^Deprecated\./i.test(desc) ||
    /Reference:\s*DEPRECATED\b/i.test(desc) ||
    /^#\s*\[DEPRECATED\]/im.test(body) ||
    /This skill is deprecated and will be removed/i.test(body) ||
    (/\[DEPRECATED\s*[-–—:]/i.test(desc) && /\buse\b/i.test(desc)) ||
    (/DEPRECATED\b/i.test(desc) && /\buse\b.+\binstead\b/i.test(desc))
  ) {
    return { ok: false, reason: "deprecated or redirect-only" };
  }
  if (body.length < MIN_USABLE_BODY_CHARS) {
    return { ok: false, reason: `body shorter than ${MIN_USABLE_BODY_CHARS} characters` };
  }
  return { ok: true };
}

export function catalogSkillMarkdown(skill) {
  if (skill?.filesContent?.["SKILL.md"]) return skill.filesContent["SKILL.md"];
  if (typeof skill?.content === "string" && skill.content.trim()) {
    const name = skill.name || "skill";
    const description = skill.description || "";
    return `---\nname: ${name}\ndescription: ${JSON.stringify(description)}\n---\n\n${skill.content}`;
  }
  return "";
}

export function pushedWithinDays(pushedAt, days, now = Date.now()) {
  const pushed = new Date(pushedAt).getTime();
  if (Number.isNaN(pushed)) return false;
  return now - pushed <= days * 24 * 60 * 60 * 1000;
}

export function scoreSkill({ stars, pushedAt, description, now = Date.now() }) {
  const starScore = Math.log10(Number(stars) + 1) * 10;
  const ageDays = (now - new Date(pushedAt).getTime()) / (24 * 60 * 60 * 1000);
  const fresh = ageDays <= 30 ? 5 : ageDays <= 90 ? 2 : 0;
  const detail = description.length >= 80 ? 3 : 0;
  return Number((starScore + fresh + detail).toFixed(2));
}

export function folderName(owner, skillName) {
  const slug = String(skillName)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48)
    .replace(/-+$/g, "");
  const who = String(owner)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);
  return `${who || "github"}--${slug || "skill"}`;
}

export function selectNewSkills(candidates, options) {
  const maxNew = options.maxNew ?? 20;
  const maxPerRepo = options.maxPerRepo ?? 5;
  const existing = options.existingNames ?? new Set();
  const sorted = [...candidates].sort(
    (a, b) => b.score - a.score || a.name.localeCompare(b.name)
  );
  const chosen = [];
  const skipped = [];
  const perRepo = new Map();
  const seen = new Set(existing);

  for (const candidate of sorted) {
    const key = candidate.name.toLowerCase();
    if (seen.has(key)) {
      skipped.push({ ...candidate, reason: "already in the catalog" });
      continue;
    }
    const taken = perRepo.get(candidate.repo) ?? 0;
    if (taken >= maxPerRepo) {
      skipped.push({
        ...candidate,
        reason: `already taking ${maxPerRepo} skills from ${candidate.repo}`,
      });
      continue;
    }
    if (chosen.length >= maxNew) {
      skipped.push({ ...candidate, reason: `weekly cap of ${maxNew} new skills` });
      continue;
    }
    seen.add(key);
    perRepo.set(candidate.repo, taken + 1);
    chosen.push(candidate);
  }

  return { chosen, skipped };
}
