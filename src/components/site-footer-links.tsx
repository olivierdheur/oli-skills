const LINKS = [
  { href: "/learn", label: "Guides" },
  { href: "/install", label: "Install" },
  { href: "/topics", label: "Topics" },
  { href: "/compare", label: "Compare" },
  { href: "/llms.txt", label: "llms.txt" },
  { href: "/SKILL.md", label: "SKILL.md" },
] as const;

export function SiteFooterLinks({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="Catalog guides" className={className}>
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-500 dark:text-zinc-400">
        {LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="hover:text-zinc-800 dark:hover:text-zinc-200">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
