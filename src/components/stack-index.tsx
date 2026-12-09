import { getAllSkills } from "@/lib/skills";
import { resolveStackSkills, skillChipLabel, SKILL_STACKS, STACK_PREVIEW_COUNT } from "@/lib/skill-stacks";

export function StackIndex() {
  const skills = getAllSkills();
  return (
    <section id="stacks" className="mt-12 scroll-mt-28" aria-labelledby="template-stacks-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="template-stacks-heading"
          className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
        >
          Template stacks
        </h2>
        <a
          href="/stacks"
          className="text-sm font-medium text-zinc-700 underline-offset-2 hover:underline dark:text-zinc-300"
        >
          All stacks
        </a>
      </div>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        Each stack is a set of skills for AI agents. Open a stack, or open a skill.
      </p>
      <ul className="mt-4 space-y-5">
        {SKILL_STACKS.map((stack) => {
          const included = resolveStackSkills(stack, skills);
          const preview = included.slice(0, STACK_PREVIEW_COUNT);
          const rest = included.length - preview.length;
          return (
            <li key={stack.id}>
              <a
                href={`/stacks/${stack.id}`}
                className="font-medium text-zinc-900 underline-offset-2 hover:underline dark:text-zinc-50"
              >
                {stack.name}
              </a>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {preview.map((skill) => (
                  <li key={skill.slug}>
                    <a
                      href={`/skill/${skill.slug}`}
                      className="inline-flex items-center whitespace-nowrap rounded-md border border-zinc-200 px-2 py-1 text-xs text-zinc-700 hover:border-zinc-900 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-100 dark:hover:text-zinc-50"
                    >
                      {skillChipLabel(skill.name)}
                    </a>
                  </li>
                ))}
                {rest > 0 ? (
                  <li>
                    <a
                      href={`/stacks/${stack.id}`}
                      className="inline-flex items-center whitespace-nowrap px-2 py-1 text-xs font-medium text-zinc-500 underline-offset-2 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      and {rest} more
                    </a>
                  </li>
                ) : null}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
