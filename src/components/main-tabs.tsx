"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SkillsGrid } from "@/components/skills-grid";
import { SkillsMixer } from "@/components/skills-mixer";
import { SkillCreator } from "@/components/skill-creator";
import { useSkillCatalogState } from "@/components/skill-catalog";

type TabId = "mixer" | "browser" | "create";

function tabFromParam(value: string | null | undefined): TabId {
  if (value === "browser" || value === "create" || value === "mixer") return value;
  return "mixer";
}

function CatalogLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="h-96 rounded-2xl bg-zinc-100 dark:bg-zinc-800 motion-safe:animate-pulse"
    >
      <span className="sr-only">Loading skills</span>
    </div>
  );
}

export function MainTabs() {
  const router = useRouter();
  const { skills, status, reload } = useSkillCatalogState();
  const [activeTab, setActiveTab] = useState<TabId>("mixer");

  useEffect(() => {
    const syncTab = () => {
      const params = new URLSearchParams(window.location.search);
      setActiveTab(tabFromParam(params.get("tab")));
    };
    syncTab();
    window.addEventListener("popstate", syncTab);
    return () => window.removeEventListener("popstate", syncTab);
  }, []);

  const selectTab = (tab: TabId) => {
    setActiveTab(tab);
    if (tab === "mixer") router.replace("/", { scroll: false });
    else router.replace(`/?tab=${tab}`, { scroll: false });
  };

  return (
    <div id="catalog" className="scroll-mt-28">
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
          </span>
        </button>
        <button
          onClick={() => selectTab("create")}
          className={`min-h-11 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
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
            <span className="px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wide rounded bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
              New
            </span>
          </span>
        </button>
      </div>

      {status === "error" ? (
        <div role="alert" className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
          <p>The skill catalog could not be loaded.</p>
          <button
            type="button"
            onClick={reload}
            className="min-h-11 px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-600 font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800"
          >
            Try again
          </button>
        </div>
      ) : status === "loading" ? (
        activeTab === "mixer" ? (
          <SkillsMixer skills={[]} showWeekly={false} />
        ) : (
          <CatalogLoading />
        )
      ) : activeTab === "mixer" ? (
        <SkillsMixer skills={skills} showWeekly={false} />
      ) : activeTab === "browser" ? (
        <SkillsGrid skills={skills} />
      ) : (
        <SkillCreator skills={skills} />
      )}
    </div>
  );
}
