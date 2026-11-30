import { getAllSkills } from "@/lib/skills";

export function GET() {
  const skills = getAllSkills().map((skill) => ({
    slug: skill.slug,
    name: skill.name,
    description: skill.description,
    source: skill.source,
    category: skill.category,
  }));
  return Response.json(skills, {
    headers: { "cache-control": "public, max-age=3600" },
  });
}
