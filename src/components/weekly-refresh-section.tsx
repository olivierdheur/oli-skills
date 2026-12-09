"use client";

import { toast } from "sonner";
import { AddToTrayButton, useSkillTray } from "@/components/skill-tray";
import { WEEKLY_SOURCE } from "@/lib/source-labels";

export interface WeeklySkill {
  slug: string;
  name: string;
  description: string;
  source: string;
  category: string;
}

export function WeeklyRefreshSection({ skills }: { skills: WeeklySkill[] }) {
  const { addMany } = useSkillTray();
  if (skills.length === 0) return null;

  return (
    <section
      aria-labelledby="weekly-skills-heading"
      className="mb-8 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3
            id="weekly-skills-heading"
            className="text-lg font-semibold text-zinc-900 dark:text-zinc-100"
          >
            New from weekly refresh
          </h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {skills.length} skills from the Monday refresh. Open Browse Skills and choose the Weekly
            source for the full set.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              const added = addMany(skills);
              toast.success(
                added === 0
                  ? "These skills are already in the tray"
                  : `Added ${added} skill${added === 1 ? "" : "s"} to the tray`
              );
            }}
            className="min-h-11 px-3 py-2 rounded-lg bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
          >
            Add all
          </button>
          <a
            href={`/?tab=browser&source=${WEEKLY_SOURCE}`}
            className="inline-flex min-h-11 items-center px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-600 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800"
          >
            Browse all
          </a>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
        {skills.slice(0, 12).map((skill) => (
          <div
            key={skill.slug}
            className="flex items-start gap-2 p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-950/40"
          >
            <AddToTrayButton skill={skill} compact />
            <a href={`/skill/${skill.slug}`} className="flex-1 min-w-0">
              <div className="font-medium text-sm text-zinc-900 dark:text-zinc-50 truncate">
                {skill.name}
              </div>
              <div className="text-xs text-zinc-500 line-clamp-2">{skill.description}</div>
            </a>
          </div>
        ))}
      </div>
      {skills.length > 12 ? (
        <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
          Showing 12 of {skills.length}. Browse all for the full list.
        </p>
      ) : null}
    </section>
  );
}
