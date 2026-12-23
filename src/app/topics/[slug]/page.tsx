import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { EditorialLayout } from "@/components/editorial-layout";
import { TOPIC_PAGES, topicPage } from "@/lib/editorial-pages";
import { guideMetadata } from "@/lib/guide-metadata";
import { getAllSkills } from "@/lib/skills";
import { absoluteUrl, firstSentence, installCommand, PRODUCT_NAME } from "@/lib/site-seo";

export function generateStaticParams() {
  return TOPIC_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = topicPage(slug);
  if (!page) return {};
  return guideMetadata(page.title, page.description, `/topics/${page.slug}`);
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = topicPage(slug);
  if (!page) notFound();
  const skills = getAllSkills()
    .filter((skill) => skill.category === page.category)
    .sort((a, b) => a.name.localeCompare(b.name) || a.slug.localeCompare(b.slug));
  const path = `/topics/${page.slug}`;

  return (
    <EditorialLayout parentHref="/topics" parentLabel="Topics">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: page.h1,
              description: page.intro,
              url: absoluteUrl(path),
              isPartOf: { "@type": "WebSite", name: PRODUCT_NAME, url: absoluteUrl("/") },
            },
            {
              "@type": "ItemList",
              name: page.h1,
              numberOfItems: skills.length,
              itemListElement: skills.map((skill, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: skill.name,
                url: absoluteUrl(`/skill/${skill.slug}`),
              })),
            },
          ],
        }}
      />
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">{page.h1}</h1>
      <p className="mt-4 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">{page.intro}</p>
      <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
        {skills.length} skills in {page.category}.
      </p>
      <ul className="mt-8 space-y-3">
        {skills.map((skill) => (
          <li key={skill.slug} className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <a
              href={`/skill/${skill.slug}`}
              className="font-medium text-zinc-900 underline-offset-2 hover:underline dark:text-zinc-50"
            >
              {skill.name}
            </a>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {firstSentence(skill.description)}
            </p>
            <pre className="mt-3 overflow-x-auto rounded-lg bg-zinc-900 px-3 py-2 text-xs text-zinc-100">
              <code>{installCommand(skill.slug)}</code>
            </pre>
          </li>
        ))}
      </ul>
      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Related</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {page.related.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-medium text-zinc-900 underline-offset-2 hover:underline dark:text-zinc-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </EditorialLayout>
  );
}
