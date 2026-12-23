import { SKILL_STACKS, resolveStackSkills } from "./skill-stacks.ts";
import { sourceLabel } from "./source-labels.ts";
import { packBlurb } from "./pack-blurbs.ts";
import {
  COMPARE_PAGES,
  INSTALL_PAGES,
  LEARN_PAGES,
  TOPIC_PAGES,
} from "./editorial-pages.ts";
import { absoluteUrl, CATALOG_SENTENCE, PRODUCT_NAME } from "./site-seo.ts";

type LlmsSkill = {
  slug: string;
  name: string;
  description: string;
  source: string;
  category: string;
  content: string;
  files: string[];
  filesContent: Record<string, string>;
};

function packCounts(skills: LlmsSkill[]) {
  const counts = new Map<string, number>();
  for (const skill of skills) {
    counts.set(skill.source, (counts.get(skill.source) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([source, count]) => ({ source, count }))
    .sort((a, b) => b.count - a.count || a.source.localeCompare(b.source));
}

export function llmsText(full = false, skills: LlmsSkill[] = []): string {
  const packs = packCounts(skills);
  const lines = [
    `# ${PRODUCT_NAME}`,
    "",
    `> ${CATALOG_SENTENCE}`,
    "",
    "This file is a guide for agents that fetch it.",
    "",
    "## When to use this catalog",
    "",
    "- Use Skills Mixer when the job needs a SKILL.md playbook.",
    "- Use CLI-Anything Hub when the job also needs an agent-native CLI. Skills Mixer does not install those tools.",
    "- Install a few skills for the job. Load one to three in a chat.",
    "",
    "## Agent sequence",
    "",
    "1. `npx oli-skills can \"<job>\" --json`",
    "2. `npx oli-skills show <slug>`",
    "3. `npx oli-skills stacks preflight <stack> --capability <id> --json`",
    "4. `npx oli-skills install <slug>`",
    "5. Read the installed SKILL.md.",
    "",
    "## Machine-readable resources",
    "",
    `- Meta-skill: ${absoluteUrl("/SKILL.md")}`,
    `- Registry: ${absoluteUrl("/registry.json")}`,
    `- Stack registry: ${absoluteUrl("/stack_registry.json")}`,
    `- Agent skills index: ${absoluteUrl("/.well-known/agent-skills/index.json")}`,
    `- Full context: ${absoluteUrl("/llms-full.txt")}`,
    "",
    "## What this site is",
    "",
    `- ${CATALOG_SENTENCE}`,
    "- A skill is a folder an agent loads when the task matches its description.",
    "- Install is one CLI: npx oli-skills. This site is not the official Agent Skills registry.",
    "",
    "## How to choose",
    "",
    `- Know the skill or category → Browse: ${absoluteUrl("/")}?tab=browser`,
    `- Want one source collection → Packs: ${absoluteUrl("/packs")}`,
    `- Want a job-shaped set → Stacks: ${absoluteUrl("/stacks")}`,
    "",
    "## Install",
    "",
    "- One skill: `npx oli-skills install <slug>`",
    "- A capability: `npx oli-skills stacks install <stack> --capability <id>`",
    "- The whole catalog, only when asked: `npx oli-skills install --all`",
    "- Tell the agent to read the SKILL.md after install.",
    "",
  ];

  if (!full) {
    lines.push("## Guides", "", `- [All guides](${absoluteUrl("/learn")})`);
    for (const page of LEARN_PAGES) {
      lines.push(`- [${page.h1}](${absoluteUrl(`/learn/${page.slug}`)})`);
    }
    lines.push("", `Catalog: ${skills.length} skills at ${absoluteUrl("/")}`, "");
    return `${lines.join("\n")}\n`;
  }

  lines.push("## Guides", "");
  for (const page of LEARN_PAGES) {
    lines.push(`- [${page.h1}](${absoluteUrl(`/learn/${page.slug}`)})`);
  }
  lines.push("", "## Install by agent", "");
  for (const page of INSTALL_PAGES) {
    lines.push(`- [${page.h1}](${absoluteUrl(`/install/${page.slug}`)})`);
  }
  lines.push("", "## Topics", "");
  for (const page of TOPIC_PAGES) {
    lines.push(`- [${page.h1}](${absoluteUrl(`/topics/${page.slug}`)})`);
  }
  lines.push("", "## Compare", "");
  for (const page of COMPARE_PAGES) {
    lines.push(`- [${page.h1}](${absoluteUrl(`/compare/${page.slug}`)})`);
  }
  lines.push("", "## Stacks", "");
  for (const stack of SKILL_STACKS) {
    lines.push(`- [${stack.name}](${absoluteUrl(`/stacks/${stack.id}`)}): ${stack.description}`);
    for (const capability of stack.capabilities) {
      lines.push(`  - ${capability.id}: ${capability.intent}`);
      for (const slug of capability.skillSlugs) {
        const skill = resolveStackSkills(stack, skills).find((item) => item.slug === slug);
        if (skill) lines.push(`    - [${skill.name}](${absoluteUrl(`/skill/${skill.slug}`)})`);
      }
    }
  }
  lines.push("", "## Packs", "");
  for (const pack of packs) {
    lines.push(
      `- [${sourceLabel(pack.source)}](${absoluteUrl(`/packs/${encodeURIComponent(pack.source)}`)}): ${packBlurb(pack.source, pack.count)} (${pack.count} skills)`
    );
  }
  lines.push("", `Catalog: ${skills.length} skills at ${absoluteUrl("/")}`, "");
  return `${lines.join("\n")}\n`;
}
