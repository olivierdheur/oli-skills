import { getAllSkills } from "@/lib/skills";
import { skillPacks } from "@/lib/skill-packs";
import { formatSkillCount } from "@/lib/catalog-format";
import { SKILL_STACKS } from "@/lib/skill-stacks";

export function SeoIntro() {
  const skills = getAllSkills();
  const packs = skillPacks(skills);
  const skillCount = formatSkillCount(skills.length);

  return (
    <section className="mb-8 rounded-2xl border border-zinc-200 bg-white/90 p-6 dark:border-zinc-800 dark:bg-zinc-900/80">
      <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        Free Agent Skills for Cursor, Claude Code, and Codex
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Skills Mixer is a public catalog of {skillCount} Agent Skills. Each skill is a{" "}
        <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs dark:bg-zinc-800">SKILL.md</code>{" "}
        folder your agent loads when the job matches. Browse the full catalog, open a pack by source,
        or start from a template stack, then install with one{" "}
        <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs dark:bg-zinc-800">
          npx oli-skills
        </code>{" "}
        command.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Use Browse when you know the skill name or category. Use a pack when you want one author&apos;s
        or topic set. Use a stack when you want a job-shaped set, such as SaaS launch or security
        review.
      </p>
      <nav className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm" aria-label="Catalog shortcuts">
        <a href="/packs" className="font-medium text-zinc-900 underline-offset-2 hover:underline dark:text-zinc-100">
          {packs.length} skill packs
        </a>
        <a href="/stacks" className="font-medium text-zinc-900 underline-offset-2 hover:underline dark:text-zinc-100">
          {SKILL_STACKS.length} template stacks
        </a>
        <a
          href="/?tab=browser"
          className="font-medium text-zinc-900 underline-offset-2 hover:underline dark:text-zinc-100"
        >
          Browse all skills
        </a>
      </nav>
    </section>
  );
}
