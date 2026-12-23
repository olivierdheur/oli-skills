import catalogMeta from "@/lib/catalog-meta.json";
import { catalogRegistry } from "@/lib/catalog-registry";
import { getAllSkills } from "@/lib/skills";

export function GET() {
  return Response.json(catalogRegistry(getAllSkills()), {
    headers: {
      "cache-control": "public, max-age=60, s-maxage=60, stale-while-revalidate=600",
      etag: `"${catalogMeta.fingerprint.slice(0, 32)}"`,
    },
  });
}
