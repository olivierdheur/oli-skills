import { skillPacks } from "@/lib/skill-packs";
import { SKILL_STACKS, resolveStackSkills } from "@/lib/skill-stacks";
import { getAllSkills } from "@/lib/skills";
import { sourceLabel } from "@/lib/source-labels";
import { packBlurb } from "@/lib/pack-blurbs";
import { absoluteUrl, PRODUCT_NAME } from "@/lib/site-seo";

export function GET() {
  const skills = getAllSkills();
  const packs = skillPacks(skills);
  const lines = [
    `# ${PRODUCT_NAME}`,
    "",
    "> Public catalog of Agent Skills for Cursor, Claude Code, Codex, and other AI agents.",
    "> Browse skills, packs, or template stacks, then install with npx oli-skills.",
    "",
    "This file is a guide for agents that fetch it. It is not a Google ranking file.",
    "",
    "## What this site is",
    "",
    "- Skills Mixer hosts a searchable catalog of SKILL.md agent skills.",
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
    "- One skill: `npx oli-skills install <name>`",
    "- A whole catalog: `npx oli-skills init`",
    "- Tell the agent to read the SKILL.md after install.",
    "",
    "## Packs",
    "",
    `- [All skill packs](${absoluteUrl("/packs")})`,
  ];
  for (const pack of packs.slice(0, 20)) {
    lines.push(
      `- [${sourceLabel(pack.source)}](${absoluteUrl(`/packs/${encodeURIComponent(pack.source)}`)}): ${packBlurb(pack.source, pack.count)} (${pack.count} skills)`
    );
  }
  lines.push("", "## Stacks", "", `- [All template stacks](${absoluteUrl("/stacks")})`);
  for (const stack of SKILL_STACKS) {
    lines.push(`- [${stack.name}](${absoluteUrl(`/stacks/${stack.id}`)}): ${stack.description}`);
    for (const skill of resolveStackSkills(stack, skills)) {
      lines.push(`  - [${skill.name}](${absoluteUrl(`/skill/${skill.slug}`)})`);
    }
  }
  lines.push("", `Catalog: ${skills.length} skills at ${absoluteUrl("/")}`, "");
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
