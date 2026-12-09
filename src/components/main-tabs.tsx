"use client";

import { useSearchParams } from "next/navigation";
import { SkillsGrid } from "@/components/skills-grid";
import { SkillsMixer } from "@/components/skills-mixer";
import { SkillCreator } from "@/components/skill-creator";
import { FaqPanel } from "@/components/faq-panel";
import { UsageGuide } from "@/components/usage-guide";
import { MainTabBar, tabFromParam } from "@/components/main-tab-bar";
import { useSkillCatalogState } from "@/components/skill-catalog";

function CatalogLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="h-96 rounded-2xl bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-800"
    >
      <span className="sr-only">Loading skills</span>
    </div>
  );
}

/** Homepage catalog: icon tab bar first, then the active panel. */
export function MainTabs() {
  const { skills, status, reload } = useSkillCatalogState();
  const searchParams = useSearchParams();
  const activeTab = tabFromParam(searchParams.get("tab"));

  return (
    <div id="catalog" className="scroll-mt-28">
      <div className="mb-6">
        <MainTabBar />
      </div>

      {activeTab === "howto" ? (
        <UsageGuide />
      ) : activeTab === "faq" ? (
        <FaqPanel />
      ) : status === "error" ? (
        <div role="alert" className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
          <p>The skill catalog could not be loaded.</p>
          <button
            type="button"
            onClick={reload}
            className="min-h-11 rounded-lg border border-zinc-300 px-3 py-2 font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            Try again
          </button>
        </div>
      ) : status === "loading" ? (
        activeTab === "mixer" ? (
          <SkillsMixer skills={[]} />
        ) : (
          <CatalogLoading />
        )
      ) : activeTab === "mixer" ? (
        <SkillsMixer skills={skills} />
      ) : activeTab === "browser" ? (
        <SkillsGrid skills={skills} />
      ) : (
        <SkillCreator skills={skills} />
      )}
    </div>
  );
}
