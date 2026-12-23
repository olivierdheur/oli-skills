import { agentSkillsIndex } from "@/lib/catalog-registry";

export function GET() {
  return Response.json(agentSkillsIndex(), {
    headers: {
      "cache-control": "public, max-age=60, s-maxage=60, stale-while-revalidate=600",
    },
  });
}
