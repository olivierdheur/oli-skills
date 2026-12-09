export const SITE_URL = "https://skillsmixer.com";
export const PRODUCT_NAME = "Skills Mixer";
export const HOME_TITLE =
  "Skills Mixer — free Agent Skills for Cursor, Claude Code, and Codex";
export const HOME_DESCRIPTION =
  "Browse free Agent Skills for Cursor, Claude Code, Codex, and other AI agents. Pick skills, packs, or template stacks, then install with npx oli-skills.";
export const GITHUB_REPO = "https://github.com/olivierdheur/oli-skills";
export const NPM_PACKAGE = "https://www.npmjs.com/package/oli-skills";

export function homeMetaDescription(skillCount: number | string): string {
  return `Browse ${skillCount} free Agent Skills for Cursor, Claude Code, Codex, and other AI agents. Pick skills, packs, or template stacks, then install with npx oli-skills.`;
}

const TITLE_SUFFIX = " | Skills Mixer";

export function duplicateSkillNames(names: string[]): Set<string> {
  const counts = new Map<string, number>();
  for (const name of names) {
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return new Set(
    [...counts.entries()].filter(([, count]) => count > 1).map(([name]) => name)
  );
}

export function splitSkillHeading(
  content: string,
  fallback: string
): { heading: string; body: string } {
  const match = content.match(/^#\s+(.+)$/m);
  if (!match || match.index === undefined) {
    return { heading: fallback, body: content };
  }
  const heading = match[1].trim();
  const body = `${content.slice(0, match.index)}${content.slice(match.index + match[0].length)}`.replace(
    /^\n+/,
    ""
  );
  return { heading, body };
}

export function skillDocumentTitle(
  heading: string,
  source: string,
  duplicate: boolean
): string {
  const base = heading.trim() || "Skill";
  const named = duplicate ? `${base} (${source})` : base;
  const withSkill = /skill/i.test(named) ? named : `${named} skill`;
  return `${withSkill}${TITLE_SUFFIX}`;
}

export function installSentence(name: string): string {
  return `Install for Cursor, Claude, Codex, and other agents with npx oli-skills install ${name}.`;
}

export function skillMetaDescription(description: string, name: string): string {
  const install = installSentence(name);
  const job = description.trim().replace(/\s+/g, " ");
  const sentence = job.split(/(?<=\.)\s/)[0] ?? job;
  const text = sentence ? `${sentence} ${install}` : install;
  if (text.length <= 160) return text;
  const room = 159 - install.length;
  if (room < 20) return install.slice(0, 157) + "...";
  return `${sentence.slice(0, room).trimEnd()}… ${install}`;
}

export function whenToUse(content: string): string | null {
  const match = content.match(/## When to [Uu]se\s*\n+([\s\S]*?)(\n## |\n# |$)/);
  if (!match) return null;
  const paragraph = match[1].trim().split(/\n\s*\n/)[0]?.replace(/\s+/g, " ").trim();
  if (!paragraph) return null;
  return paragraph.length > 320 ? `${paragraph.slice(0, 317).trimEnd()}…` : paragraph;
}

export function upstreamRepo(content: string): string | null {
  const match = content.match(/https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+/);
  if (!match) return null;
  return match[0].replace(/[).,]+$/, "").replace(/\.git$/, "");
}

export function skillFileParam(file: string): string[] {
  const stem = file.replace(/\.md$/i, "");
  return stem.split("/").filter((part) => part.length > 0 && part !== "." && part !== "..");
}

export function skillFileName(slug: string[]): string | null {
  if (slug.length <= 2) return null;
  return `${slug.slice(2).join("/")}.md`;
}

export function rewriteSkillHref(href: string | undefined, skillSlug: string): string | undefined {
  if (!href) return href;
  if (/^(https?:|mailto:|tel:|#|\/)/.test(href)) return href;
  const hashIndex = href.indexOf("#");
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
  const path = (hashIndex >= 0 ? href.slice(0, hashIndex) : href)
    .replace(/^\.\//, "")
    .replace(/\.md$/i, "");
  return `/skill/${skillSlug}/${path}${hash}`;
}

export function isDuplicateSkillFile(segment: string): boolean {
  return segment.toLowerCase() === "skill";
}

export function indexablePaths(
  skillSlugs: string[],
  stackIds: string[],
  packSources: string[] = []
): string[] {
  return [
    "/",
    "/packs",
    ...packSources.map((source) => `/packs/${encodeURIComponent(source)}`),
    "/stacks",
    ...stackIds.map((id) => `/stacks/${id}`),
    ...skillSlugs.map((slug) => `/skill/${slug}`),
  ];
}

export function packDocumentTitle(label: string): string {
  return `${label} agent skills | Skills Mixer`;
}

export function packMetaDescription(label: string, count: number, blurb?: string): string {
  const lead = blurb?.trim() || `${count} ${label} Agent Skills for Cursor, Claude Code, Codex, and other AI agents.`;
  const install = "Browse the pack and install with npx oli-skills.";
  const text = `${lead} ${install}`;
  if (text.length <= 160) return text;
  return `${lead.slice(0, 159 - install.length).trimEnd()}… ${install}`;
}

export function absoluteUrl(path: string): string {
  if (path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
