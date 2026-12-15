import { notFound } from "next/navigation";
import { EditorialLayout } from "@/components/editorial-layout";
import { GuideArticle, guideArticleJsonLd } from "@/components/guide-article";
import { LEARN_PAGES, learnPage } from "@/lib/editorial-pages";
import { guideMetadata } from "@/lib/guide-metadata";

export function generateStaticParams() {
  return LEARN_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = learnPage(slug);
  if (!page) return {};
  return guideMetadata(page.title, page.description, `/learn/${page.slug}`);
}

export default async function LearnGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = learnPage(slug);
  if (!page) notFound();
  const path = `/learn/${page.slug}`;
  return (
    <EditorialLayout parentHref="/learn" parentLabel="Guides">
      <GuideArticle page={page} jsonLd={guideArticleJsonLd(page, path)} />
    </EditorialLayout>
  );
}
