import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { getAllSkills } from "@/lib/skills";
import { skillPackBySource, skillPacks } from "@/lib/skill-packs";
import { sourceLabel } from "@/lib/source-labels";
import {
  absoluteUrl,
  packDocumentTitle,
  packMetaDescription,
  PRODUCT_NAME,
} from "@/lib/site-seo";

export function generateStaticParams() {
  return skillPacks(getAllSkills()).map((pack) => ({ source: pack.source }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ source: string }>;
}): Promise<Metadata> {
  const { source } = await params;
  const pack = skillPackBySource(getAllSkills(), decodeURIComponent(source));
  if (!pack) return {};
  const label = sourceLabel(pack.source);
  const title = packDocumentTitle(label);
  const description = packMetaDescription(label, pack.count);
  const path = `/packs/${encodeURIComponent(pack.source)}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function PackPage({
  params,
}: {
  params: Promise<{ source: string }>;
}) {
  const { source: rawSource } = await params;
  const source = decodeURIComponent(rawSource);
  const pack = skillPackBySource(getAllSkills(), source);
  if (!pack) notFound();

  const label = sourceLabel(pack.source);
  const title = `${label} agent skills`;
  const description = packMetaDescription(label, pack.count);
  const path = `/packs/${encodeURIComponent(pack.source)}`;
  const names = pack.skills.map((skill) => skill.name);
  const command =
    names.length <= 40
      ? `npx oli-skills install ${names.join(" ")}`
      : `npx oli-skills install ${names.slice(0, 40).join(" ")} # +${names.length - 40} more`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-zinc-900">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80">
        <div className="mx-auto flex max-w-4xl items-center gap-2 px-6 py-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="-ml-2 gap-2">
              Skills Mixer
            </Button>
          </Link>
          <span className="text-zinc-300 dark:text-zinc-700">/</span>
          <Link href="/packs">
            <Button variant="ghost" size="sm" className="gap-2">
              Packs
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
                url: absoluteUrl(path),
                isPartOf: {
                  "@type": "WebSite",
                  name: PRODUCT_NAME,
                  url: absoluteUrl("/"),
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Skill packs",
                    item: absoluteUrl("/packs"),
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: label,
                    item: absoluteUrl(path),
                  },
                ],
              },
              {
                "@type": "ItemList",
                name: title,
                numberOfItems: pack.count,
                itemListElement: pack.skills.map((skill, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: skill.name,
                  url: absoluteUrl(`/skill/${skill.slug}`),
                })),
              },
            ],
          }}
        />
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {title}
        </h1>
        <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
        <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
          {pack.count} skills in this pack. Install for Cursor, Claude, Codex, and other agents:
        </p>
        <pre className="mt-4 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-100">
          <code>{command}</code>
        </pre>
        <ul className="mt-8 space-y-3">
          {pack.skills.map((skill) => (
            <li
              key={skill.slug}
              className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
            >
              <a
                href={`/skill/${skill.slug}`}
                className="font-medium text-zinc-900 hover:underline dark:text-zinc-50"
              >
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
