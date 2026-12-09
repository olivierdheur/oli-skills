import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllSkills } from "@/lib/skills";
import catalogMeta from "@/lib/catalog-meta.json";
import { formatSkillCount, formatUpdatedOn } from "@/lib/catalog-format";
import { JsonLd } from "@/components/json-ld";
import { PackIndex } from "@/components/pack-index";
import { SeoIntro } from "@/components/seo-intro";
import { StackIndex } from "@/components/stack-index";
import { UsageGuide } from "@/components/usage-guide";
import { HeaderClient } from "@/components/header-client";
import { MainTabs } from "@/components/main-tabs";
import { WeeklyRefreshSection } from "@/components/weekly-refresh-section";
import { skillPacks } from "@/lib/skill-packs";
import { SKILL_STACKS } from "@/lib/skill-stacks";
import { isWeeklySource, sourceLabel } from "@/lib/source-labels";
import {
  absoluteUrl,
  GITHUB_REPO,
  HOME_DESCRIPTION,
  NPM_PACKAGE,
  PRODUCT_NAME,
  SITE_URL,
} from "@/lib/site-seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const skills = getAllSkills();
  const skillCount = formatSkillCount(skills.length);
  const updatedLabel = formatUpdatedOn(catalogMeta.updatedAt);
  const packs = skillPacks(skills);
  // Only the weekly subset is inlined in HTML — the full catalog loads via /api/skills.
  const weeklySkills = skills
    .filter((skill) => isWeeklySource(skill.source))
    .map((skill) => ({
      slug: skill.slug,
      name: skill.name,
      description: skill.description,
      source: skill.source,
      category: skill.category,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="min-h-dvh bg-gradient-to-b from-zinc-50 via-white to-zinc-100/50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: PRODUCT_NAME,
              url: SITE_URL,
              sameAs: [GITHUB_REPO, NPM_PACKAGE],
            },
            {
              "@type": "WebSite",
              name: PRODUCT_NAME,
              url: SITE_URL,
              description: HOME_DESCRIPTION,
              publisher: { "@type": "Organization", name: PRODUCT_NAME, url: SITE_URL },
            },
            {
              "@type": "SoftwareApplication",
              name: PRODUCT_NAME,
              applicationCategory: "DeveloperApplication",
              operatingSystem: "Cross-platform",
              url: absoluteUrl("/"),
              description: HOME_DESCRIPTION,
              installUrl: NPM_PACKAGE,
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            },
            {
              "@type": "ItemList",
              name: "Template stacks",
              numberOfItems: SKILL_STACKS.length,
              itemListElement: SKILL_STACKS.map((stack, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: stack.name,
                url: absoluteUrl(`/stacks/${stack.id}`),
              })),
            },
            {
              "@type": "ItemList",
              name: "Skill packs",
              numberOfItems: Math.min(packs.length, 20),
              itemListElement: packs.slice(0, 20).map((pack, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: sourceLabel(pack.source),
                url: absoluteUrl(`/packs/${encodeURIComponent(pack.source)}`),
              })),
            },
          ],
        }}
      />
      <HeaderClient
        totalSkills={skillCount}
        updatedAt={catalogMeta.updatedAt}
        updatedLabel={updatedLabel}
      />

      <main className="max-w-6xl mx-auto px-6 py-8">
        <Suspense
          fallback={
            <div className="h-96 animate-pulse rounded-2xl bg-zinc-100 dark:bg-zinc-800" />
          }
        >
          <MainTabs />
        </Suspense>
        <WeeklyRefreshSection skills={weeklySkills} />
        <PackIndex />
        <StackIndex />
        <div className="mt-12 space-y-8">
          <SeoIntro />
          <UsageGuide />
        </div>
      </main>

      <footer className="border-t border-zinc-200/50 dark:border-zinc-800/50 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-zinc-500 dark:text-zinc-400 sm:justify-start">
              <span className="whitespace-nowrap font-medium">Skills Mixer</span>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
              <span className="whitespace-nowrap">{skillCount} skills</span>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
              <time className="whitespace-nowrap" dateTime={catalogMeta.updatedAt}>Updated {updatedLabel}</time>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
              <a 
                href="https://github.com/olivierdheur/oli-skills" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
              <a 
                href="https://www.npmjs.com/package/oli-skills" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M0 7.334v8h6.666v1.332H12v-1.332h12v-8H0zm6.666 6.664H5.334v-4H3.999v4H1.335V8.667h5.331v5.331zm4 0v1.336H8.001V8.667h5.334v5.332h-2.669v-.001zm12.001 0h-1.33v-4h-1.336v4h-1.335v-4h-1.33v4h-2.671V8.667h8.002v5.331z"/>
                </svg>
                npm
              </a>
            </div>
            <p className="text-xs text-zinc-400 dark:text-zinc-500">
              Auto-publishes to npm when skills are updated
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
