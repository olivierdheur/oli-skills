import { createHash } from "node:crypto";
import { installSkillDocument } from "./editorial-pages.ts";
import { SKILL_STACKS, stackSkillSlugs } from "./skill-stacks.ts";
import { absoluteUrl, CATALOG_SENTENCE, PRODUCT_NAME, SITE_URL } from "./site-seo.ts";

type Skill = {
  slug: string;
  name: string;
  source: string;
  category: string;
  description: string;
};

export function catalogRegistry(skills: Skill[]) {
  return {
    name: PRODUCT_NAME,
    url: SITE_URL,
    description: CATALOG_SENTENCE,
    install: "npx oli-skills install <slug>",
    count: skills.length,
    skills: skills.map((skill) => ({
      slug: skill.slug,
      name: skill.name,
      source: skill.source,
      category: skill.category,
      description: skill.description,
      install: `npx oli-skills install ${skill.slug}`,
      url: absoluteUrl(`/skill/${skill.slug}`),
    })),
  };
}

export function stackRegistry(skills: Skill[]) {
  const bySlug = new Map(skills.map((skill) => [skill.slug, skill]));
  return {
    name: PRODUCT_NAME,
    url: absoluteUrl("/stacks"),
    stacks: SKILL_STACKS.map((stack) => ({
      id: stack.id,
      name: stack.name,
      description: stack.description,
      tags: stack.tags,
      url: absoluteUrl(`/stacks/${stack.id}`),
      skillSlugs: stackSkillSlugs(stack).filter((slug) => bySlug.has(slug)),
      capabilities: stack.capabilities.map((capability) => ({
        id: capability.id,
        intent: capability.intent,
        skillSlugs: capability.skillSlugs.filter((slug) => bySlug.has(slug)),
        tool: capability.tool ?? null,
      })),
      recipes: stack.recipes,
    })),
  };
}

export function agentSkillsIndex() {
  const document = installSkillDocument();
  const digest = createHash("sha256").update(document).digest("hex");
  return {
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    skills: [
      {
        name: "skills-mixer",
        description:
          "Find a skill or a job capability on Skills Mixer and install it by slug with npx oli-skills.",
        type: "skill-md",
        url: absoluteUrl("/SKILL.md"),
        digest: `sha256:${digest}`,
      },
    ],
  };
}
