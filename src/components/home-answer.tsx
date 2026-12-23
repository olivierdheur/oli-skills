import { CATALOG_SENTENCE } from "@/lib/site-seo";

/** First HTML answer. Stays outside the client catalog so agents can read it. */
export function HomeAnswer() {
  return (
    <section className="mb-8" aria-labelledby="what-skills-mixer-is">
      <h2
        id="what-skills-mixer-is"
        className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
      >
        What Skills Mixer is
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {CATALOG_SENTENCE}
      </p>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        The catalog and <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs dark:bg-zinc-800">npx oli-skills</code> are
        free. A skill can still tell the agent to use a paid tool you already have.
      </p>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        An agent can search a job with <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs dark:bg-zinc-800">npx oli-skills can</code>,
        install one capability by slug, then read that SKILL.md. People can still pick skills in the catalog below.
      </p>
    </section>
  );
}
