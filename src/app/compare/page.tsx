import { EditorialLayout } from "@/components/editorial-layout";
import { GuideIndex } from "@/components/guide-index";
import { JsonLd } from "@/components/json-ld";
import { COMPARE_PAGES } from "@/lib/editorial-pages";
import { guideMetadata } from "@/lib/guide-metadata";
import { absoluteUrl, PRODUCT_NAME } from "@/lib/site-seo";

const title = "Skills Mixer compared";
const description =
  "How Skills Mixer differs from skills.sh, QAI, GuildSkills, and CLI-Anything Hub. Counts are dated to the day the public pages were checked.";
const path = "/compare";

export const metadata = guideMetadata(title, description, path);

export default function CompareIndexPage() {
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
        lede="These pages record public differences. Skills Mixer hosts the SKILL.md and installs a chosen name. It does not show install counts or a safety verdict."
        items={COMPARE_PAGES.map((page) => ({
          href: `/compare/${page.slug}`,
          title: page.h1,
          description: page.description,
        }))}
      />
    </EditorialLayout>
  );
}
