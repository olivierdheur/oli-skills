import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { getAllSkills } from "@/lib/skills";
import { resolveStackSkills, SKILL_STACKS } from "@/lib/skill-stacks";
import { absoluteUrl } from "@/lib/site-seo";

export function generateStaticParams() {
  return SKILL_STACKS.map((stack) => ({ id: stack.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const stack = SKILL_STACKS.find((item) => item.id === id);
  if (!stack) return {};
  const title = `${stack.name} skills for AI agents | Skills Mixer`;
  const description = `${stack.description} Install the set for Cursor, Claude, Codex, and other agents with one command.`;
  const path = `/stacks/${stack.id}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function StackPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const stack = SKILL_STACKS.find((item) => item.id === id);
  if (!stack) notFound();
  const included = resolveStackSkills(stack, getAllSkills());
  const command = `npx oli-skills install ${included.map((skill) => skill.name).join(" ")}`.trim();
  const title = `${stack.name} skills for AI agents`;
  const description = `${stack.description} Install the set for Cursor, Claude, Codex, and other agents with one command.`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-zinc-900">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex flex-wrap gap-2">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2 -ml-2">
                Skills Mixer
              </Button>
            </Link>
            <Link href="/stacks">
              <Button variant="ghost" size="sm" className="gap-2">
                All stacks
              </Button>
            </Link>
          </div>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-6 py-12">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: title,
            description,
            url: absoluteUrl(`/stacks/${stack.id}`),
            isPartOf: {
              "@type": "WebSite",
              name: "Skills Mixer",
              url: absoluteUrl("/"),
            },
          }}
        />
        <p className="text-sm text-zinc-500" aria-hidden="true">{stack.emoji}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {title}
        </h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">{stack.description}</p>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {included.length === 0
            ? "None of the skills in this stack are in the catalog."
            : `${included.length} skills for AI agents. Install the set with one command.`}
        </p>
        {included.length > 0 ? (
          <pre className="mt-4 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-100">
            <code>{command}</code>
          </pre>
        ) : null}
        <ul className="mt-8 space-y-3">
          {included.map((skill) => (
            <li key={skill.slug} className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-4">
              <a className="font-medium text-zinc-900 hover:underline dark:text-zinc-50" href={`/skill/${skill.slug}`}>
                {skill.name}
              </a>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{skill.description}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
