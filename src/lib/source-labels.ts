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
  higgsfield: "Higgsfield",
  taste: "Taste",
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

/** Quiet Weekly chip — outline only so the label does not dominate the UI. */
export const WEEKLY_BADGE_CLASS =
  "text-xs font-medium text-zinc-700 dark:text-zinc-300 border-zinc-300 dark:border-zinc-600 bg-transparent";

export const WEEKLY_FILTER_ACTIVE_CLASS =
  "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900";

export const WEEKLY_FILTER_IDLE_CLASS =
  "text-zinc-800 dark:text-zinc-200 bg-zinc-100/80 dark:bg-zinc-800/80 border border-zinc-300 dark:border-zinc-600 hover:bg-zinc-200 dark:hover:bg-zinc-700";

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
