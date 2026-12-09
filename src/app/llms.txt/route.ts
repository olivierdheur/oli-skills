import { skillPacks } from "@/lib/skill-packs";
import { SKILL_STACKS, resolveStackSkills } from "@/lib/skill-stacks";
import { getAllSkills } from "@/lib/skills";
import { sourceLabel } from "@/lib/source-labels";
import { absoluteUrl, HOME_DESCRIPTION, PRODUCT_NAME } from "@/lib/site-seo";

export function GET() {
  const skills = getAllSkills();
  const packs = skillPacks(skills);
  const lines = [
    `# ${PRODUCT_NAME}`,
    "",
    `> ${HOME_DESCRIPTION}`,
    "",
    "This file is a guide for agents that fetch it. It is not a Google ranking file.",
    "",
    "## Install",
    "",
    "- One skill: `npx oli-skills install <name>`",
    "- A whole catalog: `npx oli-skills init`",
    "",
    "## Packs",
    "",
    `- [All skill packs](${absoluteUrl("/packs")})`,
  ];
  for (const pack of packs.slice(0, 20)) {
    lines.push(
      `- [${sourceLabel(pack.source)}](${absoluteUrl(`/packs/${encodeURIComponent(pack.source)}`)}): ${pack.count} skills`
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
