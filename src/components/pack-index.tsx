import { getAllSkills } from "@/lib/skills";
import { skillPacks } from "@/lib/skill-packs";
import { sourceLabel } from "@/lib/source-labels";
import { packBlurb } from "@/lib/pack-blurbs";

const PREVIEW_COUNT = 12;

export function PackIndex() {
  const packs = skillPacks(getAllSkills());
  const preview = packs.slice(0, PREVIEW_COUNT);
  const rest = packs.length - preview.length;

  return (
    <section id="packs" className="mt-12 scroll-mt-28" aria-labelledby="skill-packs-heading">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="skill-packs-heading"
            className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
          >
            Skill packs
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Browse Agent Skills by source pack. Open a pack when you want one author&apos;s or topic
            set for Cursor, Claude Code, or Codex.
          </p>
        </div>
        <a
          href="/packs"
          className="text-sm font-medium text-zinc-900 underline-offset-2 hover:underline dark:text-zinc-100"
        >
          All {packs.length} packs
        </a>
      </div>
      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {preview.map((pack) => (
          <li key={pack.source}>
            <a
              href={`/packs/${encodeURIComponent(pack.source)}`}
              className="block rounded-xl border border-zinc-200 bg-white/90 p-4 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-600"
            >
              <span className="font-medium text-zinc-900 dark:text-zinc-50">
                {sourceLabel(pack.source)}
              </span>
              <span className="mt-1 block text-sm text-zinc-500 dark:text-zinc-400">
                {packBlurb(pack.source, pack.count)}
              </span>
              <span className="mt-1 block text-xs text-zinc-400 dark:text-zinc-500">
                {pack.count} skill{pack.count === 1 ? "" : "s"}
              </span>
            </a>
          </li>
        ))}
      </ul>
      {rest > 0 ? (
        <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
          <a href="/packs" className="font-medium underline-offset-2 hover:underline">
            and {rest} more packs
          </a>
        </p>
      ) : null}
    </section>
  );
}
