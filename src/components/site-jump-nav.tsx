"use client";

import { useEffect, useState } from "react";
import { activeJumpMatch, type JumpSection } from "@/lib/site-jump-nav";

const ALL_LINKS: Array<{ href: string; label: string; match: JumpSection }> = [
  { href: "/?tab=mixer#catalog", label: "Mixer", match: "mixer" },
  { href: "/?tab=browser#catalog", label: "Browse", match: "browser" },
  { href: "/#packs", label: "Packs", match: "packs" },
  { href: "/#stacks", label: "Stacks", match: "stacks" },
];

const HUB_LINKS = ALL_LINKS.filter((link) => link.match === "packs" || link.match === "stacks");

/** Section jump links. On the homepage header, pass hubsOnly — Mixer/Browse live in MainTabBar. */
export function SiteJumpNav({ hubsOnly = false }: { hubsOnly?: boolean }) {
  const [active, setActive] = useState<JumpSection | null>(null);
  const links = hubsOnly ? HUB_LINKS : ALL_LINKS;

  useEffect(() => {
    const sync = () => {
      setActive(
        activeJumpMatch(window.location.pathname, window.location.search, window.location.hash)
      );
    };
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  return (
    <nav
      aria-label={hubsOnly ? "Catalog hubs" : "Page sections"}
      className="flex flex-wrap items-center gap-1"
    >
      {links.map((link) => {
        const isActive = active === link.match;
        return (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setActive(link.match)}
            className={`inline-flex min-h-9 items-center rounded-lg px-2.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            }`}
            aria-current={isActive ? "page" : undefined}
          >
            {link.label}
          </a>
        );
      })}
    </nav>
  );
}
