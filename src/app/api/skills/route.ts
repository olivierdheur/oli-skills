import catalogMeta from "@/lib/catalog-meta.json";
import { getAllSkills } from "@/lib/skills";

export function GET(request: Request) {
  const skills = getAllSkills().map((skill) => ({
    slug: skill.slug,
    name: skill.name,
    description: skill.description,
    source: skill.source,
    category: skill.category,
  }));
  const etag = `"${catalogMeta.fingerprint.slice(0, 32)}"`;
  if (request.headers.get("if-none-match") === etag) {
    return new Response(null, {
      status: 304,
      headers: {
        etag,
        "cache-control": "public, max-age=60, s-maxage=60, stale-while-revalidate=600",
      },
    });
  }
  return Response.json(skills, {
    headers: {
      etag,
      // Keep Browse current after catalog deploys; one hour was leaving Other chips live.
      "cache-control": "public, max-age=60, s-maxage=60, stale-while-revalidate=600",
    },
  });
}
