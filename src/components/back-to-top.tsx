"use client";

import { useEffect, useState } from "react";
import { useSkillTray } from "@/components/skill-tray";

const SHOW_AFTER_PX = 480;

export function BackToTop() {
  const { items, ready } = useSkillTray();
  const [visible, setVisible] = useState(false);
  const trayOpen = ready && items.length > 0;

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > SHOW_AFTER_PX);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => {
        const reduce =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className={`fixed right-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white/95 text-zinc-800 shadow-md backdrop-blur-sm transition-opacity hover:border-zinc-400 hover:bg-white dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-100 dark:hover:border-zinc-500 sm:right-6 ${
        trayOpen ? "bottom-40 sm:bottom-56" : "bottom-4 sm:bottom-6"
      }`}
    >
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}
