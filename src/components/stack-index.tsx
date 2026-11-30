import { getAllSkills } from "@/lib/skills";
import { resolveStackSkills, SKILL_STACKS } from "@/lib/skill-stacks";

export function StackIndex() {
  const skills = getAllSkills();
  return (
    <section className="mt-12" aria-label="Template stacks">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Template stacks</h2>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        Each stack is a set of skills for AI agents. Open a stack, or open a skill.
      </p>
      <ul className="mt-4 space-y-4">
        {SKILL_STACKS.map((stack) => {
          const included = resolveStackSkills(stack, skills);
          return (
            <li key={stack.id}>
              <a
                href={`/stacks/${stack.id}`}
                className="font-medium text-zinc-900 underline-offset-2 hover:underline dark:text-zinc-50"
              >
                {stack.name}
              </a>
              <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                {included.map((skill) => (
                  <li key={skill.slug}>
                    <a className="hover:underline" href={`/skill/${skill.slug}`}>
                      {skill.name}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
