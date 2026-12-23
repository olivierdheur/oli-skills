import { stackRegistry } from "@/lib/catalog-registry";
import { getAllSkills } from "@/lib/skills";

export function GET() {
  return Response.json(stackRegistry(getAllSkills()), {
    headers: {
      "cache-control": "public, max-age=60, s-maxage=60, stale-while-revalidate=600",
    },
  });
}
