import { installSentence } from "@/lib/site-seo";

export function SkillAnswer({
  description,
  when,
  name,
  source,
  repo,
}: {
  description: string;
  when: string | null;
  name: string;
  source: string;
  repo: string | null;
}) {
  const job = description.trim().replace(/\s+/g, " ");
  return (
    <section className="mt-4 space-y-3 text-zinc-600 dark:text-zinc-400">
      <p className="leading-relaxed">{job}</p>
      {when ? (
        <p className="leading-relaxed">
          <span className="font-medium text-zinc-900 dark:text-zinc-50">When to use it. </span>
          {when}
        </p>
      ) : null}
      <p className="leading-relaxed">
        This is a skill for AI agents. {installSentence(name)}
      </p>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        <li>Cursor reads <code>.cursor/skills/</code> and the rule created by <code>npx oli-skills init</code>.</li>
        <li>Claude Code reads <code>.claude/skills/</code>.</li>
        <li>Codex reads <code>.codex/skills/</code> and <code>.agents/skills/</code>.</li>
      </ul>
      {repo ? (
        <p className="text-sm">
          Upstream repo:{" "}
          <a className="underline underline-offset-2" href={repo}>
            {repo.replace("https://github.com/", "")}
          </a>
        </p>
      ) : (
        <p className="text-sm">Source: {source}</p>
      )}
    </section>
  );
}
