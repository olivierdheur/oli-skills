import { EditorialLayout } from "@/components/editorial-layout";
import { GuideIndex } from "@/components/guide-index";
import { JsonLd } from "@/components/json-ld";
import { TOPIC_PAGES } from "@/lib/editorial-pages";
import { guideMetadata } from "@/lib/guide-metadata";
import { absoluteUrl, PRODUCT_NAME } from "@/lib/site-seo";

const title = "Agent skills by topic";
const description =
  "Twelve topic hubs for SEO, content, video, legal, sales, and more. Each list uses the skill's own description.";
const path = "/topics";

export const metadata = guideMetadata(title, description, path);

export default function TopicsIndexPage() {
  return (
    <EditorialLayout>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: title,
          description,
          url: absoluteUrl(path),
          isPartOf: { "@type": "WebSite", name: PRODUCT_NAME, url: absoluteUrl("/") },
        }}
      />
      <GuideIndex
        title={title}
        lede="Each hub is one category from the catalog, with a short intro and the skills in that category. Install a name with npx oli-skills. The other categories stay on their pack pages."
        items={TOPIC_PAGES.map((page) => ({
          href: `/topics/${page.slug}`,
          title: page.h1,
          description: page.description,
        }))}
      />
    </EditorialLayout>
  );
}
