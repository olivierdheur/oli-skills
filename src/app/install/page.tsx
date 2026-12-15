import { EditorialLayout } from "@/components/editorial-layout";
import { GuideIndex } from "@/components/guide-index";
import { JsonLd } from "@/components/json-ld";
import { INSTALL_PAGES } from "@/lib/editorial-pages";
import { guideMetadata } from "@/lib/guide-metadata";
import { absoluteUrl, CATALOG_SENTENCE, PRODUCT_NAME } from "@/lib/site-seo";

const title = "Install agent skills";
const description =
  "Where Cursor, Claude Code, Codex, and GitHub Copilot read SKILL.md, and the npx oli-skills install command for each.";
const path = "/install";

export const metadata = guideMetadata(title, description, path);

export default function InstallIndexPage() {
  return (
    <EditorialLayout>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: title,
          description: CATALOG_SENTENCE,
          url: absoluteUrl(path),
          isPartOf: { "@type": "WebSite", name: PRODUCT_NAME, url: absoluteUrl("/") },
        }}
      />
      <GuideIndex
        title={title}
        lede={`${description} The catalog and the installer are free.`}
        items={INSTALL_PAGES.map((page) => ({
          href: `/install/${page.slug}`,
          title: page.h1,
          description: page.description,
        }))}
      />
    </EditorialLayout>
  );
}
