import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Skills Mixer",
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: "/", label: "Skills Mixer" },
  { href: "/?tab=browser#catalog", label: "Browse skills" },
  { href: "/packs", label: "Packs" },
  { href: "/stacks", label: "Stacks" },
] as const;

export default function NotFound() {
  return (
    <div className="min-h-dvh bg-gradient-to-b from-zinc-50 via-white to-zinc-100/50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <title>Page not found | Skills Mixer</title>
      <header className="border-b border-zinc-200/50 dark:border-zinc-800/50">
        <div className="mx-auto flex max-w-6xl items-center px-6 py-4">
          <Link href="/" className="flex items-center gap-3.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 dark:bg-zinc-100">
              <svg
                className="h-[18px] w-[18px] text-white dark:text-zinc-900"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <rect x="1.5" y="8.5" width="20" height="21" rx="4" stroke="currentColor" strokeWidth="2.5" />
                <rect x="10.5" y="2.5" width="20" height="21" rx="4" fill="currentColor" />
              </svg>
            </span>
            <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Skills Mixer
            </span>
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-xl px-6 py-24">
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Page not found
        </h1>
        <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">
          Skills Mixer has no page at this address. Open the catalog, or browse packs and stacks.
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {LINKS.map((link, index) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={
                  index === 0
                    ? "inline-flex min-h-11 items-center rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                    : "inline-flex min-h-11 items-center rounded-lg border border-zinc-300 px-4 text-sm font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                }
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
