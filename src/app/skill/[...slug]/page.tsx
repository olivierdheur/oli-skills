import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllSkills, getSkillBySlug, getSkillFile } from "@/lib/skills";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { JsonLd } from "@/components/json-ld";
import { MarkdownContent } from "@/components/markdown-content";
import { SiteFooterLinks } from "@/components/site-footer-links";
import { SkillAnswer } from "@/components/skill-answer";
import { SkillContext } from "@/components/skill-context";
import { AddToTrayButton } from "@/components/skill-tray";
import {
  absoluteUrl,
  duplicateSkillNames,
  isDuplicateSkillFile,
  isThinSkillContent,
  PRODUCT_NAME,
  relatedInCategory,
  sameNameSiblings,
  skillDocumentTitle,
  skillFileName,
  skillFileParam,
  skillMetaDescription,
  splitSkillHeading,
  upstreamRepo,
  whenToUse,
} from "@/lib/site-seo";
import { isWeeklySource, sourceLabel, WEEKLY_BADGE_CLASS } from "@/lib/source-labels";
import catalogMeta from "@/lib/catalog-meta.json";
import matter from "gray-matter";

const duplicateNames = duplicateSkillNames(getAllSkills().map((skill) => skill.name));

export function generateStaticParams() {
  const skills = getAllSkills();
  const params: { slug: string[] }[] = [];

  for (const skill of skills) {
    const slugParts = skill.slug.split("/");
    params.push({ slug: slugParts });

    for (const file of skill.files) {
      if (file === "SKILL.md") continue;
      const parts = skillFileParam(file);
      if (parts.length === 0 || (parts.length === 1 && isDuplicateSkillFile(parts[0]))) continue;
      params.push({ slug: [...slugParts, ...parts] });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const fileName = skillFileName(slug);
  if (slug.length < 2 || (fileName !== null && isDuplicateSkillFile(fileName.replace(/\.md$/i, "")))) {
    return {};
  }
  const fullSlug = `${slug[0]}/${slug[1]}`;
  const skill = getSkillBySlug(fullSlug);
  if (!skill) return {};
  if (slug.length > 2) {
    return {
      title: `${fileName} | Skills Mixer`,
      robots: { index: false, follow: true },
    };
  }
  const { heading } = splitSkillHeading(skill.content, skill.name);
  const title = skillDocumentTitle(heading, skill.source, duplicateNames.has(skill.name));
  const description = skillMetaDescription(skill.description, skill.name);
  const path = `/skill/${fullSlug}`;
  const thin = isThinSkillContent(skill.content);
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: thin ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url: path,
      type: "article",
      images: [{ url: "/opengraph-image", alt: "Skills Mixer" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function SkillPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  
  const fileName = skillFileName(slug);
  if (slug.length < 2 || (fileName !== null && isDuplicateSkillFile(fileName.replace(/\.md$/i, "")))) {
    notFound();
  }

  const source = slug[0];
  const skillSlug = slug[1];
  const fullSlug = `${source}/${skillSlug}`;
  const skill = getSkillBySlug(fullSlug);

  if (!skill) {
    notFound();
  }

  const { heading, body } = splitSkillHeading(skill.content, skill.name);
  const isFileView = fileName !== null;
  const filename = fileName;

  if (isFileView && filename) {
    const fileContent = getSkillFile(fullSlug, filename);
    if (!fileContent) {
      notFound();
    }
    const { content } = matter(fileContent);

    return (
      <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-zinc-900">
        <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-center gap-2">
              <Link href="/">
                <Button variant="ghost" size="sm" className="gap-2 -ml-2">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                  All Skills
                </Button>
              </Link>
              <span className="text-zinc-300 dark:text-zinc-600">/</span>
              <Link href={`/skill/${fullSlug}`}>
                <Button variant="ghost" size="sm">
                  {skill.name}
                </Button>
              </Link>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-6 py-12">
          <div className="mb-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center shrink-0">
                <svg
                  className="w-6 h-6 text-white dark:text-zinc-900"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-2">
                  {filename}
                </h1>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Part of the <span className="font-medium">{skill.name}</span> skill
                </p>
              </div>
            </div>
          </div>

          <Separator className="mb-8" />

          <article className="prose prose-zinc dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-code:before:content-none prose-code:after:content-none prose-code:bg-zinc-100 dark:prose-code:bg-zinc-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-normal prose-pre:bg-zinc-900 dark:prose-pre:bg-zinc-800 prose-pre:border prose-pre:border-zinc-200 dark:prose-pre:border-zinc-700 max-w-none">
            <MarkdownContent content={content} skillSlug={fullSlug} demoteHeadings />
          </article>
        </main>

        <footer className="border-t border-zinc-200 dark:border-zinc-800 py-6 mt-12">
          <div className="max-w-4xl mx-auto px-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
            Skills Mixer
          </div>
        </footer>
      </div>
    );
  }

  const additionalFiles = skill.files.filter((f) => f !== "SKILL.md");
  const catalog = getAllSkills();
  const siblings = sameNameSiblings(catalog, fullSlug, skill.name);
  const related = relatedInCategory(catalog, fullSlug, skill.category);

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-zinc-900">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 -ml-2">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              All Skills
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "TechArticle",
                headline: heading,
                description: skillMetaDescription(skill.description, skill.name),
                url: absoluteUrl(`/skill/${fullSlug}`),
                dateModified: catalogMeta.updatedAt,
                isPartOf: {
                  "@type": "WebSite",
                  name: PRODUCT_NAME,
                  url: absoluteUrl("/"),
                },
                publisher: {
                  "@type": "Organization",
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
                    name: sourceLabel(source),
                    item: absoluteUrl(`/packs/${encodeURIComponent(source)}`),
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: heading,
                    item: absoluteUrl(`/skill/${fullSlug}`),
                  },
                ],
              },
            ],
          }}
        />
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-zinc-500 dark:text-zinc-400">
          <Link href="/" className="underline-offset-2 hover:underline">
            Home
          </Link>
          <span aria-hidden="true"> / </span>
          <Link href={`/packs/${encodeURIComponent(source)}`} className="underline-offset-2 hover:underline">
            {sourceLabel(source)}
          </Link>
          <span aria-hidden="true"> / </span>
          <span className="text-zinc-800 dark:text-zinc-200">{heading}</span>
        </nav>
        <div className="mb-8">
          <div className="mb-4">
              <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                {heading}
              </h1>
              <SkillAnswer
                description={skill.description}
                when={whenToUse(skill.content)}
                name={skill.name}
                source={skill.source}
                repo={upstreamRepo(skill.content)}
              />
              <SkillContext source={source} siblings={siblings} related={related} />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="secondary">
              <code className="font-mono text-xs">/{skill.name}</code>
            </Badge>
            <Badge variant="outline">
              <code className="font-mono text-xs">@{skill.name}</code>
            </Badge>
            <Badge
              variant="outline"
              className={isWeeklySource(skill.source) ? WEEKLY_BADGE_CLASS : "text-xs"}
            >
              {sourceLabel(skill.source)}
            </Badge>
            <AddToTrayButton skill={{ slug: fullSlug, name: skill.name, source: skill.source }} />
          </div>
        </div>

        {additionalFiles.length > 0 && (
          <div className="mb-8 p-4 rounded-lg bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700">
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Additional resources:
            </p>
            <div className="flex flex-wrap gap-2">
              {additionalFiles.map((file) => (
                <Link key={file} href={`/skill/${fullSlug}/${file.replace('.md', '')}`}>
                  <Badge
                    variant="secondary"
                    className="cursor-pointer hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                  >
                    {file}
                  </Badge>
                </Link>
              ))}
            </div>
          </div>
        )}

        <Separator className="mb-8" />

        <article className="prose prose-zinc dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-code:before:content-none prose-code:after:content-none prose-code:bg-zinc-100 dark:prose-code:bg-zinc-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-normal prose-pre:bg-zinc-900 dark:prose-pre:bg-zinc-800 prose-pre:border prose-pre:border-zinc-200 dark:prose-pre:border-zinc-700 max-w-none">
          <MarkdownContent content={body} skillSlug={fullSlug} demoteHeadings />
        </article>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-6 mt-12">
        <div className="max-w-4xl mx-auto px-6">
          <SiteFooterLinks />
        </div>
      </footer>
    </div>
  );
}
