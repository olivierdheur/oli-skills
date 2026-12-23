import { llmsText } from "@/lib/llms-text";
import { getAllSkills } from "@/lib/skills";

export function GET() {
  return new Response(llmsText(true, getAllSkills()), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
