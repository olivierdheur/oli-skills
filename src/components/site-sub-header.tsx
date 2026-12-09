import type { ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteJumpNav } from "@/components/site-jump-nav";

/** Sticky chrome for pack/stack/skill pages: home link + section jump strip. */
export function SiteSubHeader({
  homeLabel = "Skills Mixer",
  trail,
}: {
  homeLabel?: string;
  trail?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto max-w-4xl space-y-3 px-6 py-4">
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/">
            <Button variant="ghost" size="sm" className="-ml-2 gap-2">
              {homeLabel}
            </Button>
          </Link>
          {trail}
        </div>
        <SiteJumpNav />
      </div>
    </header>
  );
}
