import type { MetadataRoute } from "next";
import catalogMeta from "@/lib/catalog-meta.json";
import { SKILL_STACKS } from "@/lib/skill-stacks";
import { getAllSkills } from "@/lib/skills";
import { absoluteUrl, indexablePaths } from "@/lib/site-seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = indexablePaths(
    getAllSkills().map((skill) => skill.slug),
    SKILL_STACKS.map((stack) => stack.id)
  );
  const lastModified = new Date(`${catalogMeta.updatedAt}T00:00:00Z`);
  return paths.map((path) => ({
    url: absoluteUrl(path),
    lastModified,
  }));
}
