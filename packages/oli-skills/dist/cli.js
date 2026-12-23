#!/usr/bin/env node

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  canQuery,
  findStack,
  normalizeSkill,
  parseArgs,
  resolveSkill,
  scopedSkillSlugs,
  searchSkills,
  skillSlug,
} from "./catalog.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SKILLS_DIR = path.join(__dirname, "..", "skills");
const SKILLS_INDEX = path.join(__dirname, "..", "skills-index.json");
const STACKS_INDEX = path.join(__dirname, "..", "stacks.json");

const colors = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
  white: "\x1b[37m",
};

function log(msg) {
  console.log(msg);
}
function success(msg) {
  console.log(`${colors.green}✓${colors.reset} ${msg}`);
}
function info(msg) {
  console.log(`${colors.blue}ℹ${colors.reset} ${msg}`);
}
function warn(msg) {
  console.log(`${colors.yellow}⚠${colors.reset} ${msg}`);
}
function error(msg) {
  console.error(`${colors.magenta}✗${colors.reset} ${msg}`);
}

function loadIndex() {
  try {
    return JSON.parse(fs.readFileSync(SKILLS_INDEX, "utf-8"));
  } catch {
    error("Skills index not found. Package may be corrupted.");
    process.exit(1);
  }
}

function loadStacks() {
  try {
    const data = JSON.parse(fs.readFileSync(STACKS_INDEX, "utf-8"));
    return Array.isArray(data) ? data : data.stacks || [];
  } catch {
    error("Stack index not found. Package may be corrupted.");
    process.exit(1);
  }
}

function formatSource(source) {
  const sourceLabels = {
    agents: `${colors.magenta}Emil${colors.reset}`,
    cursor: `${colors.blue}ECC${colors.reset}`,
    superpowers: `${colors.yellow}Superpowers${colors.reset}`,
    marketing: `${colors.green}Marketing${colors.reset}`,
    vercel: `${colors.white}Vercel${colors.reset}`,
    seo: `${colors.magenta}Claude SEO${colors.reset}`,
    agency: `${colors.cyan}Agency${colors.reset}`,
  };
  return sourceLabels[source] || source;
}

function emit(flags, payload, textFn) {
  if (flags.json) {
    log(JSON.stringify(payload, null, 2));
    return;
  }
  textFn();
}

function fail(flags, message, code = 1, extra = {}) {
  if (flags.json) {
    log(JSON.stringify({ ok: false, error: message, ...extra }, null, 2));
  } else {
    error(message);
  }
  process.exitCode = code;
}

function showHelp() {
  const index = loadIndex();
  const count = index.skills.length.toLocaleString("en-US");
  const sources = Object.entries(index.sources)
    .sort((a, b) => b[1] - a[1])
    .map(([name, total]) => `  ${name} (${total})`)
    .join("\n");
  log(`
${colors.bold}oli-skills${colors.reset} - ${count} AI agent skills

${colors.bold}USAGE${colors.reset}
  npx oli-skills <command> [options]

${colors.bold}COMMANDS${colors.reset}
  ${colors.cyan}search <query>${colors.reset}      Search skills by slug, name, or description
  ${colors.cyan}can <job>${colors.reset}           Find skills and stack capabilities for a job
  ${colors.cyan}list${colors.reset}                List all available skills
  ${colors.cyan}list <source>${colors.reset}       List skills from a source
  ${colors.cyan}show <slug>${colors.reset}         Show a skill's content
  ${colors.cyan}install <slug>${colors.reset}      Install one or more skills by slug
  ${colors.cyan}install --all${colors.reset}       Install the whole catalog
  ${colors.cyan}stacks${colors.reset}              List template stacks
  ${colors.cyan}stacks <id>${colors.reset}         Show one stack
  ${colors.cyan}stacks preflight <id>${colors.reset}  Check which stack skills are already in .skills/
  ${colors.cyan}stacks install <id>${colors.reset} Install a stack, capability, or recipe
  ${colors.cyan}packs${colors.reset}               Show source packs
  ${colors.cyan}init${colors.reset}                Write the Cursor discovery rule
  ${colors.cyan}help${colors.reset}                Show this help message

${colors.bold}OPTIONS${colors.reset}
  --json                 Machine-readable output
  --dry-run              Show the install plan and write nothing
  --capability <id>      Scope a stack command to one capability
  --recipe <id>          Scope a stack command to one recipe

${colors.bold}EXAMPLES${colors.reset}
  npx oli-skills can "review an NDA"
  npx oli-skills install marketing/cro
  npx oli-skills stacks install startup-legal --capability legal.nda-review --dry-run

${colors.bold}SOURCES${colors.reset}
${sources}
`);
}

function searchCommand(query, flags) {
  const index = loadIndex();
  const results = searchSkills(index, query);
  if (results.length === 0) {
    fail(flags, `No skills found matching "${query}"`);
    return;
  }
  emit(flags, { ok: true, query, skills: results.slice(0, 20), total: results.length }, () => {
    log(`\n${colors.bold}Found ${results.length} skills matching "${query}"${colors.reset}\n`);
    for (const skill of results.slice(0, 20)) {
      log(`  ${formatSource(skill.source)} ${colors.bold}${skill.slug}${colors.reset}`);
      log(`    ${colors.dim}${skill.description.slice(0, 80)}${skill.description.length > 80 ? "..." : ""}${colors.reset}`);
      log("");
    }
    if (results.length > 20) {
      info(`Showing 20 of ${results.length} results. Refine your search for more specific results.`);
    }
  });
}

function listSkills(source, flags) {
  const index = loadIndex();
  let skills = index.skills.map(normalizeSkill);
  if (source) {
    skills = skills.filter((skill) => skill.source === source);
    if (skills.length === 0) {
      fail(flags, `Unknown source: ${source}`);
      return;
    }
  }
  emit(flags, { ok: true, skills }, () => {
    const bySource = {};
    for (const skill of skills) {
      if (!bySource[skill.source]) bySource[skill.source] = [];
      bySource[skill.source].push(skill);
    }
    log("");
    for (const [src, srcSkills] of Object.entries(bySource)) {
      log(`${colors.bold}━━━ ${formatSource(src)} (${srcSkills.length} skills) ━━━${colors.reset}`);
      for (const skill of srcSkills) {
        log(`  ${skill.slug}`);
      }
      log("");
    }
  });
}

function skillFile(skill) {
  return path.join(SKILLS_DIR, skill.source, skill.name, "SKILL.md");
}

function showSkill(query, flags) {
  const index = loadIndex();
  const resolved = resolveSkill(index, query);
  if (resolved.status === "ambiguous") {
    fail(flags, `Name "${query}" matches more than one skill. Install by slug.`, 1, {
      matches: resolved.matches.map((skill) => skill.slug),
    });
    if (!flags.json) {
      for (const skill of resolved.matches) log(`  ${skill.slug}`);
    }
    return;
  }
  if (resolved.status !== "ok") {
    fail(flags, `Skill not found: ${query}`);
    if (!flags.json) log(`\nTry: npx oli-skills search ${query}`);
    return;
  }
  const skill = resolved.skill;
  try {
    const content = fs.readFileSync(skillFile(skill), "utf-8");
    emit(flags, { ok: true, skill, content }, () => {
      log(`\n${colors.bold}${skill.slug}${colors.reset} ${colors.dim}(${formatSource(skill.source)})${colors.reset}`);
      log(`${colors.dim}${"━".repeat(60)}${colors.reset}`);
      log(content);
    });
  } catch {
    fail(flags, `Could not read skill file: ${skillFile(skill)}`);
  }
}

function showPacks(flags) {
  const index = loadIndex();
  const packs = Object.entries(index.sources)
    .sort((a, b) => b[1] - a[1])
    .map(([source, count]) => ({ source, count }));
  emit(flags, { ok: true, packs }, () => {
    log(`\n${colors.bold}Skill packs${colors.reset}\n`);
    for (const pack of packs) {
      log(`  ${pack.source} (${pack.count})`);
    }
    log("");
  });
}

function destFor(skill, targetDir) {
  return path.join(targetDir, skill.source, skill.name);
}

function installResolved(skill, targetDir, dryRun) {
  const sourcePath = path.join(SKILLS_DIR, skill.source, skill.name);
  const destPath = destFor(skill, targetDir);
  if (dryRun) return { slug: skill.slug, path: destPath, dryRun: true };
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.cpSync(sourcePath, destPath, { recursive: true });
  return { slug: skill.slug, path: destPath };
}

function installAll(targetDir, dryRun) {
  const index = loadIndex();
  const installed = [];
  for (const raw of index.skills) {
    const skill = normalizeSkill(raw);
    installed.push(installResolved(skill, targetDir, dryRun));
  }
  return installed;
}

function installQueries(queries, flags) {
  const index = loadIndex();
  const targetDir = path.join(process.cwd(), ".skills");
  if (queries.length === 0 && !flags.all) {
    fail(flags, "Name the skills to install, or pass --all to copy the whole catalog.", 2);
    if (!flags.json) log("Usage: npx oli-skills install <slug> [<slug>...]");
    return;
  }
  if (flags.all) {
    if (!flags.dryRun) fs.mkdirSync(targetDir, { recursive: true });
    const installed = flags.dryRun
      ? index.skills.map((skill) => ({ slug: skillSlug(skill) }))
      : installAll(targetDir, false);
    emit(flags, { ok: true, installed, dryRun: flags.dryRun }, () => {
      success(`${flags.dryRun ? "Would install" : "Installed"} ${installed.length} skills`);
    });
    return;
  }

  const planned = [];
  for (const query of queries) {
    const resolved = resolveSkill(index, query);
    if (resolved.status === "ambiguous") {
      fail(flags, `Name "${query}" matches more than one skill. Install by slug.`, 1, {
        matches: resolved.matches.map((skill) => skill.slug),
      });
      if (!flags.json) {
        for (const skill of resolved.matches) log(`  ${skill.slug}`);
      }
      return;
    }
    if (resolved.status !== "ok") {
      fail(flags, `Skill not found: ${query}`);
      return;
    }
    planned.push(resolved.skill);
  }

  if (!flags.dryRun) fs.mkdirSync(targetDir, { recursive: true });
  const installed = [];
  for (const skill of planned) {
    try {
      installed.push(installResolved(skill, targetDir, flags.dryRun));
    } catch (err) {
      fail(flags, `Failed to install ${skill.slug}: ${err.message}`);
      return;
    }
  }
  emit(flags, { ok: true, installed, dryRun: flags.dryRun }, () => {
    for (const item of installed) {
      success(`${flags.dryRun ? "Would install" : "Installed"} ${item.slug}`);
    }
  });
}

function initProject(flags) {
  const index = loadIndex();
  const count = index.skills.length.toLocaleString("en-US");
  const cwd = process.cwd();
  const skillsDir = path.join(cwd, ".skills");
  const rulesDir = path.join(cwd, ".cursor", "rules");

  fs.mkdirSync(skillsDir, { recursive: true });
  fs.mkdirSync(rulesDir, { recursive: true });

  const ruleContent = `---
description: Skill discovery and loading system
globs: ["**/*"]
alwaysApply: false
---

# Skills System

You have access to ${count} skills in the Skills Mixer catalog. Install only the skills for the job in front of you.

## Finding Skills

\`\`\`bash
npx oli-skills can "review an NDA"
npx oli-skills search cro --json
npx oli-skills show marketing/cro
npx oli-skills install marketing/cro
\`\`\`

## Loading Skills

Don't load skills by default. When a task matches a skill domain, load 1-3 relevant skills:

\`\`\`
Read .skills/marketing/cro/SKILL.md
\`\`\`
`;

  fs.writeFileSync(path.join(rulesDir, "skills.mdc"), ruleContent);
  emit(flags, { ok: true, rule: ".cursor/rules/skills.mdc" }, () => {
    success("Created .cursor/rules/skills.mdc");
    info("Install a skill with: npx oli-skills install marketing/cro");
  });
}

function canCommand(query, flags) {
  const result = canQuery(loadIndex(), loadStacks(), query);
  if (result.skills.length === 0 && result.capabilities.length === 0) {
    fail(flags, `Nothing matched "${query}"`);
    return;
  }
  emit(flags, { ok: true, ...result }, () => {
    log(`\n${colors.bold}Matches for "${query}"${colors.reset}\n`);
    for (const capability of result.capabilities) {
      log(`  ${capability.id}  ${colors.dim}${capability.stack}${colors.reset}`);
      log(`    ${capability.intent}`);
      log(`    ${capability.skillSlugs.join(", ")}`);
    }
    for (const skill of result.skills) {
      log(`  ${skill.slug}`);
    }
    log("");
  });
}

function listStacks(flags, id) {
  const stacks = loadStacks();
  if (!id) {
    emit(flags, { ok: true, stacks: stacks.map((stack) => ({ id: stack.id, name: stack.name, description: stack.description })) }, () => {
      log("");
      for (const stack of stacks) {
        log(`  ${stack.id}  ${stack.name}`);
      }
      log("");
    });
    return;
  }
  const stack = findStack(stacks, id);
  if (!stack) {
    fail(flags, `Unknown stack: ${id}`);
    return;
  }
  emit(flags, { ok: true, stack }, () => {
    log(`\n${colors.bold}${stack.name}${colors.reset}`);
    log(stack.description);
    for (const capability of stack.capabilities) {
      log(`  ${capability.id}: ${capability.skillSlugs.join(", ")}`);
    }
    log("");
  });
}

function skillInstalled(cwd, skill) {
  const candidates = [
    path.join(cwd, ".skills", skill.source, skill.name, "SKILL.md"),
    path.join(cwd, ".skills", skill.name, "SKILL.md"),
  ];
  return candidates.some((candidate) => fs.existsSync(candidate));
}

function preflightStack(id, flags) {
  const stacks = loadStacks();
  const stack = findStack(stacks, id);
  if (!stack) {
    fail(flags, `Unknown stack: ${id}`);
    return;
  }
  const scoped = scopedSkillSlugs(stack, flags);
  if (scoped.status !== "ok") {
    fail(flags, scoped.error, scoped.status === "usage" ? 2 : 1);
    return;
  }
  const index = loadIndex();
  const capabilities = (stack.capabilities || []).filter((capability) => {
    if (flags.capability) return capability.id === flags.capability;
    if (flags.recipe) {
      const recipe = stack.recipes.find((item) => item.id === flags.recipe);
      return recipe ? recipe.capabilityIds.includes(capability.id) : false;
    }
    return true;
  });
  const report = capabilities.map((capability) => {
    const skills = capability.skillSlugs.map((slug) => {
      const resolved = resolveSkill(index, slug);
      const installed = resolved.status === "ok" && skillInstalled(process.cwd(), resolved.skill);
      return { slug, installed };
    });
    return {
      id: capability.id,
      ok: skills.some((skill) => skill.installed),
      skills,
    };
  });
  const ok = report.every((item) => item.ok);
  emit(flags, { ok, stack: stack.id, capabilities: report }, () => {
    for (const item of report) {
      log(`${item.ok ? "ok" : "gap"}  ${item.id}`);
      for (const skill of item.skills) {
        log(`    ${skill.installed ? "installed" : "missing"}  ${skill.slug}`);
      }
    }
  });
  if (!ok) process.exitCode = 3;
}

function installStack(id, flags) {
  const stacks = loadStacks();
  const stack = findStack(stacks, id);
  if (!stack) {
    fail(flags, `Unknown stack: ${id}`);
    return;
  }
  const scoped = scopedSkillSlugs(stack, flags);
  if (scoped.status !== "ok") {
    fail(flags, scoped.error, scoped.status === "usage" ? 2 : 1);
    return;
  }
  if (flags.dryRun) {
    emit(flags, { ok: true, dryRun: true, stack: stack.id, install: scoped.slugs }, () => {
      log(`Would install: ${scoped.slugs.join(" ")}`);
    });
    return;
  }
  installQueries(scoped.slugs, flags);
}

const parsed = parseArgs(process.argv.slice(2));
const command = parsed.args[0];
const flags = parsed.flags;

switch (command) {
  case "help":
  case "--help":
  case "-h":
  case undefined:
    showHelp();
    break;

  case "search":
    if (!parsed.args[1]) {
      fail(flags, "Please provide a search query", 2);
      if (!flags.json) log("Usage: npx oli-skills search <query>");
    } else {
      searchCommand(parsed.args.slice(1).join(" "), flags);
    }
    break;

  case "can":
    if (!parsed.args[1]) {
      fail(flags, "Please describe the job", 2);
    } else {
      canCommand(parsed.args.slice(1).join(" "), flags);
    }
    break;

  case "list":
    listSkills(parsed.args[1], flags);
    break;

  case "show":
    if (!parsed.args[1]) {
      fail(flags, "Please provide a skill slug", 2);
    } else {
      showSkill(parsed.args[1], flags);
    }
    break;

  case "packs":
    showPacks(flags);
    break;

  case "install":
    installQueries(parsed.args.slice(1), flags);
    break;

  case "init":
    initProject(flags);
    break;

  case "stacks": {
    const sub = parsed.args[1];
    if (sub === "preflight") {
      if (!parsed.args[2]) fail(flags, "Usage: npx oli-skills stacks preflight <id>", 2);
      else preflightStack(parsed.args[2], flags);
    } else if (sub === "install") {
      if (!parsed.args[2]) fail(flags, "Usage: npx oli-skills stacks install <id>", 2);
      else installStack(parsed.args[2], flags);
    } else {
      listStacks(flags, sub);
    }
    break;
  }

  default:
    fail(flags, `Unknown command: ${command}`, 2);
    if (!flags.json) log('Run "npx oli-skills help" for usage');
}
