import { SKILL_STACKS, resolveStackSkills } from "@/lib/skill-stacks";
import { getAllSkills } from "@/lib/skills";
import { absoluteUrl, HOME_DESCRIPTION, PRODUCT_NAME } from "@/lib/site-seo";

export function GET() {
  const skills = getAllSkills();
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
    "## Stacks",
    "",
  ];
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
