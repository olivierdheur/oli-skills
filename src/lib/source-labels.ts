/** Display names for skill pack sources in the browser UI. */
export const SOURCE_LABELS: Record<string, string> = {
  cursor: "ECC",
  agents: "Emil",
  superpowers: "Superpowers",
  marketing: "Marketing",
  vercel: "Vercel",
  seo: "Claude SEO",
  agency: "Agency",
  mattpocock: "Matt Pocock",
  jmanico: "Jim Manico",
  heygen: "HeyGen",
  "21st": "21st.dev",
  bradautomates: "Brad Automates",
  apify: "Apify",
  langchain: "LangChain",
  aws: "AWS",
  owasp: "OWASP",
  phaedra: "Phaedra",
  productside: "Productside",
  consulting: "Consulting",
  strategy: "Strategy",
  deallens: "DealLens",
  gtm: "GTM",
  finance: "Finance",
  analytics: "Analytics",
  "claude-legal": "Claude Legal",
  "lq-skills": "Legal Quants",
  kevin: "Kevin AI",
  "uk-legal": "UK Legal",
  "ukummar-legal": "Legal AI Skills",
  "social-media": "Social Media",
  "aaron-marketing": "Aaron Marketing",
  "business-skills": "Business Skills",
  pawbytes: "Pawbytes",
  affitor: "Affitor",
  "content-creation": "Content Creation",
  copywriting: "Copywriting",
  fyp: "FYP Skills",
  "gen-media": "Gen Media",
  pexo: "Pexo AI",
  comfiest: "Comfiest",
  "media-skills": "Media Skills",
  "comfyui-dev": "ComfyUI Dev",
  "amazon-sp": "Amazon SP",
  "vibe-seller": "Vibe Seller",
  hasdata: "HasData",
  "growth-marketing": "Growth Marketing",
  fivetran: "Fivetran",
  // Skills copied by the Monday weekly refresh from public GitHub repos.
  discovered: "Weekly",
};

export const WEEKLY_SOURCE = "discovered";

/** Solid Weekly chip with AA contrast for small text (white on emerald-800). */
export const WEEKLY_BADGE_CLASS =
  "text-xs font-semibold uppercase tracking-wide bg-emerald-800 text-white border-emerald-800 dark:bg-emerald-300 dark:text-emerald-950 dark:border-emerald-300";

export const WEEKLY_FILTER_ACTIVE_CLASS =
  "bg-emerald-800 text-white dark:bg-emerald-300 dark:text-emerald-950";

export const WEEKLY_FILTER_IDLE_CLASS =
  "text-emerald-950 dark:text-emerald-100 bg-emerald-100 dark:bg-emerald-950 border border-emerald-800 dark:border-emerald-300 hover:bg-emerald-200 dark:hover:bg-emerald-900";

export function sourceLabel(source: string): string {
  return SOURCE_LABELS[source] || source;
}

export function isWeeklySource(source: string): boolean {
  return source === WEEKLY_SOURCE;
}

/** Keep Weekly near the front of source filters so new skills are easy to find. */
export function sortSourcesForFilter<T extends { key: string; count: number }>(
  sources: T[]
): T[] {
  return [...sources].sort((a, b) => {
    if (a.key === WEEKLY_SOURCE && b.key !== WEEKLY_SOURCE) return -1;
    if (b.key === WEEKLY_SOURCE && a.key !== WEEKLY_SOURCE) return 1;
    return b.count - a.count || a.key.localeCompare(b.key);
  });
}
