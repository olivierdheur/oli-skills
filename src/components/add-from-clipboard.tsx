"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  describeClipboardMatch,
  matchClipboardSkills,
} from "@/lib/clipboard-skills";
import { useSkillCatalog } from "@/components/skill-catalog";
import { useSkillTray } from "@/components/skill-tray";

export function AddFromClipboard({
  appearance = "panel",
}: {
  appearance?: "panel" | "compact";
}) {
  const catalog = useSkillCatalog();
  const { items, addMany } = useSkillTray();
  const [pasteOpen, setPasteOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [summary, setSummary] = useState<string | null>(null);
  const compact = appearance === "compact";

  function apply(text: string) {
    const result = matchClipboardSkills(
      text,
      catalog,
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

  return (
    <div className={compact ? "space-y-2" : "space-y-3"}>
      <button
        type="button"
        onClick={() => {
          void readClipboard();
        }}
        className={
          compact
            ? "inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-100 hover:border-zinc-900 dark:hover:border-zinc-100"
            : "inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
        }
      >
        <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
            clipRule="evenodd"
          />
        </svg>
        Add from clipboard
      </button>
      {summary ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{summary}</p>
      ) : null}
      {pasteOpen ? (
        <form
          className="space-y-2"
          onSubmit={(event) => {
            event.preventDefault();
            apply(draft);
          }}
        >
          <label className="block text-xs text-zinc-500 dark:text-zinc-400">
            Paste skill names, or a full <span className="font-mono">npx oli-skills install</span> command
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
            className="px-3 py-2 rounded-lg text-sm font-medium bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
          >
            Add these skills
          </button>
        </form>
      ) : null}
    </div>
  );
}
