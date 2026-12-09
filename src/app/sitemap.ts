import type { MetadataRoute } from "next";
import catalogMeta from "@/lib/catalog-meta.json";
import { skillPacks } from "@/lib/skill-packs";
import { SKILL_STACKS } from "@/lib/skill-stacks";
import { getAllSkills } from "@/lib/skills";
import { absoluteUrl, indexablePaths } from "@/lib/site-seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const skills = getAllSkills();
  const packs = skillPacks(skills);
  const paths = indexablePaths(
    skills.map((skill) => skill.slug),
    SKILL_STACKS.map((stack) => stack.id),
    packs.map((pack) => pack.source)
  );
  const lastModified = new Date(`${catalogMeta.updatedAt}T00:00:00Z`);

  return paths.map((path) => {
    const isHome = path === "/";
    const isHub =
      path === "/packs" ||
      path === "/stacks" ||
      path.startsWith("/packs/") ||
      path.startsWith("/stacks/");
    return {
      url: absoluteUrl(path),
      lastModified,
      changeFrequency: isHome || isHub ? "weekly" : "monthly",
      priority: isHome ? 1 : isHub ? 0.8 : 0.6,
    };
  });
}
