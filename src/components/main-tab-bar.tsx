"use client";

import { useRouter, useSearchParams } from "next/navigation";

export type MainTabId = "mixer" | "browser" | "create";

export function tabFromParam(value: string | null | undefined): MainTabId {
  if (value === "browser" || value === "create" || value === "mixer") return value;
  return "mixer";
}

export function MainTabBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab = tabFromParam(searchParams.get("tab"));

  const selectTab = (tab: MainTabId) => {
    if (tab === "mixer") router.replace("/?tab=mixer#catalog", { scroll: false });
    else router.replace(`/?tab=${tab}#catalog`, { scroll: false });
  };

  return (
    <div
      role="tablist"
      aria-label="Catalog modes"
      className="flex w-full flex-wrap items-center gap-2 rounded-xl bg-zinc-100 p-1 dark:bg-zinc-800/50 sm:w-fit"
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === "mixer"}
        onClick={() => selectTab("mixer")}
        className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
          activeTab === "mixer"
            ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100"
            : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
        }`}
      >
        <span className="flex items-center gap-2">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
            />
          </svg>
          Skills Mixer
        </span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === "browser"}
        onClick={() => selectTab("browser")}
        className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
          activeTab === "browser"
            ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100"
            : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
        }`}
      >
        <span className="flex items-center gap-2">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 10h16M4 14h16M4 18h16"
            />
          </svg>
          Browse Skills
        </span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === "create"}
        onClick={() => selectTab("create")}
        className={`min-h-11 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
          activeTab === "create"
            ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100"
            : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
        }`}
      >
        <span className="flex items-center gap-2">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create a skill
          <span className="rounded bg-zinc-900 px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-white dark:bg-zinc-100 dark:text-zinc-900">
            New
          </span>
        </span>
      </button>
    </div>
  );
}
