import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { getAllSkills } from "@/lib/skills";
import { resolveStackSkills, SKILL_STACKS } from "@/lib/skill-stacks";
import { absoluteUrl, HOME_DESCRIPTION, PRODUCT_NAME } from "@/lib/site-seo";

const title = "Template stacks for AI agents | Skills Mixer";
const description =
  "Browse template stacks of Agent Skills on Skills Mixer. Open a stack for SaaS launch, content, legal, and more, then install with one command.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/stacks" },
  openGraph: { title, description, url: "/stacks", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function StacksPage() {
  const skills = getAllSkills();

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-zinc-900">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80">
        <div className="mx-auto max-w-4xl px-6 py-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="-ml-2 gap-2">
              Skills Mixer
            </Button>
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-12">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                name: title,
                description,
                url: absoluteUrl("/stacks"),
                isPartOf: {
                  "@type": "WebSite",
                  name: PRODUCT_NAME,
                  url: absoluteUrl("/"),
                  description: HOME_DESCRIPTION,
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Template stacks",
                    item: absoluteUrl("/stacks"),
                  },
                ],
              },
              {
                "@type": "ItemList",
                name: "Template stacks",
                numberOfItems: SKILL_STACKS.length,
                itemListElement: SKILL_STACKS.map((stack, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: stack.name,
                  url: absoluteUrl(`/stacks/${stack.id}`),
                })),
              },
            ],
          }}
        />
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Template stacks for AI agents
        </h1>
        <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">
          {SKILL_STACKS.length} ready-made stacks of Agent Skills for Cursor, Claude Code, Codex, and
          other agents. Open a stack to browse skills and install them with{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-sm dark:bg-zinc-800">
            npx oli-skills
          </code>
          .
        </p>
        <ul className="mt-8 space-y-3">
          {SKILL_STACKS.map((stack) => {
            const count = resolveStackSkills(stack, skills).length;
            return (
              <li
                key={stack.id}
                className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
              >
                <a
                  href={`/stacks/${stack.id}`}
                  className="font-medium text-zinc-900 hover:underline dark:text-zinc-50"
                >
                  {stack.name}
                </a>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {stack.description}
                </p>
                <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                  {count} skill{count === 1 ? "" : "s"} in catalog
                </p>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}
