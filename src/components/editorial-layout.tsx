import type { ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteFooterLinks } from "@/components/site-footer-links";
import { SiteSubHeader } from "@/components/site-sub-header";

export function EditorialLayout({
  children,
  parentHref,
  parentLabel,
}: {
  children: ReactNode;
  parentHref?: string;
  parentLabel?: string;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-zinc-900">
      <SiteSubHeader
        trail={
          parentHref && parentLabel ? (
            <>
              <span className="text-zinc-300 dark:text-zinc-700">/</span>
              <Link href={parentHref}>
                <Button variant="ghost" size="sm">
                  {parentLabel}
                </Button>
              </Link>
            </>
          ) : null
        }
      />
      <main className="mx-auto max-w-4xl px-6 py-12">{children}</main>
      <footer className="border-t border-zinc-200 py-8 dark:border-zinc-800">
        <div className="mx-auto max-w-4xl px-6">
          <SiteFooterLinks />
        </div>
      </footer>
    </div>
  );
}
