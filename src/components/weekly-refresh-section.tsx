"use client";

import { AddToTrayButton } from "@/components/skill-tray";
import { WEEKLY_SOURCE } from "@/lib/source-labels";

export interface WeeklySkill {
  slug: string;
  name: string;
  description: string;
  source: string;
  category: string;
}

const CHIP_COUNT = 6;

export function WeeklyRefreshSection({ skills }: { skills: WeeklySkill[] }) {
  if (skills.length === 0) return null;

  const chips = skills.slice(0, CHIP_COUNT);
  const rest = skills.length - chips.length;

  return (
    <section
      aria-labelledby="weekly-skills-heading"
      className="mb-8 rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900 sm:px-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
          <h2
            id="weekly-skills-heading"
            className="text-sm font-semibold text-zinc-900 dark:text-zinc-100"
          >
            Weekly
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {skills.length} new from the Monday refresh
          </p>
        </div>
        <a
          href={`/?tab=browser&source=${WEEKLY_SOURCE}`}
          className="inline-flex min-h-9 items-center text-sm font-medium text-zinc-800 underline-offset-2 hover:underline dark:text-zinc-200"
        >
          Browse Weekly
        </a>
      </div>
      <ul className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {chips.map((skill) => (
          <li key={skill.slug} className="shrink-0">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 py-1 pl-1 pr-3 dark:border-zinc-700 dark:bg-zinc-950/50">
              <AddToTrayButton skill={skill} compact />
              <a
                href={`/skill/${skill.slug}`}
                className="max-w-[10rem] truncate text-sm font-medium text-zinc-800 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-zinc-50"
              >
                {skill.name}
              </a>
            </div>
          </li>
        ))}
        {rest > 0 ? (
          <li className="shrink-0">
            <a
              href={`/?tab=browser&source=${WEEKLY_SOURCE}`}
              className="inline-flex min-h-9 items-center rounded-full border border-dashed border-zinc-300 px-3 text-sm font-medium text-zinc-600 hover:border-zinc-500 hover:text-zinc-900 dark:border-zinc-600 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              +{rest} more
            </a>
          </li>
        ) : null}
      </ul>
    </section>
  );
}
