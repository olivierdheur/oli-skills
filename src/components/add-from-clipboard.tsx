"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  describeClipboardMatch,
  matchClipboardSkills,
} from "@/lib/clipboard-skills";
import { useSkillCatalogState } from "@/components/skill-catalog";
import { useSkillTray } from "@/components/skill-tray";

export function AddFromClipboard({
  appearance = "panel",
}: {
  appearance?: "panel" | "compact";
}) {
  const { clipboardSkills, status, reload } = useSkillCatalogState();
  const { items, addMany } = useSkillTray();
  const [pasteOpen, setPasteOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [summary, setSummary] = useState<string | null>(null);
  const compact = appearance === "compact";
  const catalogReady = status === "ready";

  function apply(text: string) {
    if (!catalogReady) return;
    const result = matchClipboardSkills(
      text,
      clipboardSkills,
      new Set(items.map((item) => item.slug))
    );
    if (result.matched.length > 0) addMany(result.matched);
    const message = describeClipboardMatch(result);
    setSummary(message);
    if (result.matched.length > 0) {
      toast.success(
        result.matched.length === 1
          ? "Added 1 skill from the clipboard"
          : `Added ${result.matched.length} skills from the clipboard`,
        { description: "Copy the install command from the tray.", duration: 2500 }
      );
      setPasteOpen(false);
      setDraft("");
      return;
    }
    setPasteOpen(true);
    if (result.mode !== "empty") toast.message(message, { duration: 3200 });
  }

  async function readClipboard() {
    if (status === "loading") {
      setSummary("The skill catalog is still loading. Try again in a moment.");
      return;
    }
    if (status === "error") {
      setSummary("The skill catalog could not be loaded. Retry, then add from clipboard.");
      return;
    }
    try {
      if (!navigator.clipboard?.readText) {
        setPasteOpen(true);
        setSummary("This browser cannot read the clipboard here. Paste the names below.");
        return;
      }
      apply(await navigator.clipboard.readText());
    } catch {
      setPasteOpen(true);
      setSummary("The browser blocked clipboard reading. Paste the names below.");
    }
  }

  const buttonClass = compact
    ? "inline-flex min-h-11 items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-100 hover:border-zinc-900 dark:hover:border-zinc-100 disabled:opacity-60 disabled:hover:border-zinc-200 dark:disabled:hover:border-zinc-700"
    : "inline-flex min-h-11 items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white disabled:opacity-60";

  return (
    <div className={compact ? "space-y-2" : "space-y-3"}>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={status === "loading"}
          onClick={() => {
            void readClipboard();
          }}
          className={buttonClass}
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
              clipRule="evenodd"
            />
          </svg>
          {status === "loading" ? "Loading catalog…" : "Add from clipboard"}
        </button>
        {status === "error" ? (
          <button
            type="button"
            onClick={reload}
            className="inline-flex min-h-11 items-center px-3 py-2 rounded-lg text-sm font-medium border border-zinc-300 dark:border-zinc-600 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800"
          >
            Retry catalog
          </button>
        ) : null}
      </div>
      {summary ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{summary}</p>
      ) : status === "loading" ? (
        <p role="status" className="text-sm text-zinc-500 dark:text-zinc-400">
          Loading the skill catalog before clipboard matching.
        </p>
      ) : null}
      {pasteOpen && catalogReady ? (
        <form
          className="space-y-2"
          onSubmit={(event) => {
            event.preventDefault();
            apply(draft);
          }}
        >
          <label className="block text-xs text-zinc-500 dark:text-zinc-400">
            Paste skill names, or a full <span className="font-mono">npx oli-skills install</span>{" "}
            command
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              rows={3}
              placeholder={"animate\ncro\nseo-audit"}
              className="mt-1 w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none"
            />
          </label>
          <button
            type="submit"
            className="min-h-11 px-3 py-2 rounded-lg text-sm font-medium bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
          >
            Add these skills
          </button>
        </form>
      ) : null}
    </div>
  );
}
