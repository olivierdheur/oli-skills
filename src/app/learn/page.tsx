import { EditorialLayout } from "@/components/editorial-layout";
import { GuideIndex } from "@/components/guide-index";
import { JsonLd } from "@/components/json-ld";
import { LEARN_PAGES } from "@/lib/editorial-pages";
import { guideMetadata } from "@/lib/guide-metadata";
import { absoluteUrl, CATALOG_SENTENCE, PRODUCT_NAME } from "@/lib/site-seo";

const title = "Agent skill guides";
const description =
  "What an agent skill is, what SKILL.md contains, and how packs differ from stacks. Then install with npx oli-skills.";
const path = "/learn";

export const metadata = guideMetadata(title, description, path);

export default function LearnIndexPage() {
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
        lede={description}
        items={LEARN_PAGES.map((page) => ({
          href: `/learn/${page.slug}`,
          title: page.h1,
          description: page.description,
        }))}
      />
    </EditorialLayout>
  );
}
