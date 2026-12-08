"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SkillsGrid } from "@/components/skills-grid";
import { SkillsMixer } from "@/components/skills-mixer";
import { SkillCreator } from "@/components/skill-creator";
import { isWeeklySource } from "@/lib/source-labels";

interface Skill {
  slug: string;
  name: string;
  description: string;
  source: string;
  category: string;
}

type TabId = "mixer" | "browser" | "create";

function tabFromParam(value: string | null): TabId {
  if (value === "browser" || value === "create" || value === "mixer") return value;
  return "mixer";
}

export function MainTabs() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<TabId>(() => tabFromParam(searchParams.get("tab")));
  const [skills, setSkills] = useState<Skill[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setActiveTab(tabFromParam(searchParams.get("tab")));
  }, [searchParams]);

  const weeklyCount = useMemo(
    () => (skills ? skills.filter((skill) => isWeeklySource(skill.source)).length : 0),
    [skills]
  );

  const selectTab = (tab: TabId) => {
    setActiveTab(tab);
    const params = new URLSearchParams(searchParams.toString());
    if (tab === "mixer") params.delete("tab");
    else params.set("tab", tab);
    const query = params.toString();
    router.replace(query ? `/?${query}` : "/", { scroll: false });
  };

  useEffect(() => {
    let cancelled = false;
    fetch("/api/skills")
      .then((response) => {
        if (!response.ok) throw new Error("catalog");
        return response.json() as Promise<Skill[]>;
      })
      .then((data) => {
        if (!cancelled) setSkills(data);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      {/* Tab Navigation */}
      <div className="flex flex-wrap items-center gap-2 mb-6 p-1 bg-zinc-100 dark:bg-zinc-800/50 rounded-xl w-full sm:w-fit">
        <button
          onClick={() => selectTab("mixer")}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
            activeTab === "mixer"
              ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm"
              : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
          }`}
        >
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            Skills Mixer
            {weeklyCount > 0 ? (
              <span className="px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide rounded bg-emerald-600 text-white dark:bg-emerald-400 dark:text-emerald-950">
                Weekly
              </span>
            ) : null}
          </span>
        </button>
        <button
          onClick={() => selectTab("browser")}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
            activeTab === "browser"
              ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm"
              : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
          }`}
        >
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            Browse Skills
            {weeklyCount > 0 ? (
              <span className="px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide rounded bg-emerald-600 text-white dark:bg-emerald-400 dark:text-emerald-950">
                Weekly {weeklyCount}
              </span>
            ) : null}
          </span>
        </button>
        <button
          onClick={() => selectTab("create")}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
            activeTab === "create"
              ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm"
              : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
          }`}
        >
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create a skill
            <span className="px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide rounded bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
              New
            </span>
          </span>
        </button>
      </div>

      {failed ? (
        <p role="alert" className="text-sm text-zinc-600 dark:text-zinc-400">
          The skill catalog could not be loaded. Refresh the page to try again.
        </p>
      ) : skills === null ? (
        <div className="animate-pulse h-96 bg-zinc-100 dark:bg-zinc-800 rounded-2xl" />
      ) : activeTab === "browser" ? (
        <SkillsGrid skills={skills} />
      ) : activeTab === "mixer" ? (
        <SkillsMixer skills={skills} />
      ) : (
        <SkillCreator skills={skills} />
      )}
    </div>
  );
}
