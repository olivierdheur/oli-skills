import { notFound } from "next/navigation";
import { EditorialLayout } from "@/components/editorial-layout";
import { InstallArticle } from "@/components/guide-article";
import { INSTALL_PAGES, installPage } from "@/lib/editorial-pages";
import { guideMetadata } from "@/lib/guide-metadata";

export function generateStaticParams() {
  return INSTALL_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = installPage(slug);
  if (!page) return {};
  return guideMetadata(page.title, page.description, `/install/${page.slug}`);
}

export default async function InstallGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = installPage(slug);
  if (!page) notFound();
  return (
    <EditorialLayout parentHref="/install" parentLabel="Install">
      <InstallArticle page={page} />
    </EditorialLayout>
  );
}
