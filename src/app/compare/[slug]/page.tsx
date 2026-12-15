import { notFound } from "next/navigation";
import { EditorialLayout } from "@/components/editorial-layout";
import { CompareArticle } from "@/components/guide-article";
import { COMPARE_PAGES, comparePage } from "@/lib/editorial-pages";
import { guideMetadata } from "@/lib/guide-metadata";

export function generateStaticParams() {
  return COMPARE_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = comparePage(slug);
  if (!page) return {};
  return guideMetadata(page.title, page.description, `/compare/${page.slug}`);
}

export default async function CompareGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = comparePage(slug);
  if (!page) notFound();
  return (
    <EditorialLayout parentHref="/compare" parentLabel="Compare">
      <CompareArticle page={page} />
    </EditorialLayout>
  );
}
