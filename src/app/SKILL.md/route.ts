import { installSkillDocument } from "@/lib/editorial-pages";

export function GET() {
  return new Response(installSkillDocument(), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
