export interface ClipboardSkillRef {
  slug: string;
  name: string;
  source: string;
}

export interface SharedSkillName {
  name: string;
  count: number;
}

export interface ClipboardMatch {
  mode: "empty" | "command" | "paths" | "list" | "prose";
  matched: ClipboardSkillRef[];
  already: ClipboardSkillRef[];
  unknown: string[];
  shared: SharedSkillName[];
}

const COMMAND_NOISE = new Set([
  "npx",
  "oli-skills",
  "install",
  "add",
  "init",
  "search",
  "packs",
  "list",
  "show",
]);

const PROSE_NOISE = new Set([
  "a",
  "an",
  "the",
  "and",
  "or",
  "to",
  "in",
  "on",
  "for",
  "of",
  "with",
  "from",
  "your",
  "you",
  "this",
  "that",
  "these",
  "those",
  "skill",
  "skills",
  "using",
  "use",
  "read",
  "just",
  "ask",
  "please",
  "via",
  "npm",
  "command",
  "into",
  "any",
  "project",
  "agent",
  "how",
  "what",
  "when",
  ...COMMAND_NOISE,
]);

/** Single-word catalog names that are also ordinary English. A sentence should not add them. */
const PROSE_SKIP = new Set(["review"]);

function cleanEdges(value: string): string {
  return value
    .trim()
    .replace(/^['"`]+|['"`]+$/g, "")
    .replace(/^@/, "")
    .replace(/^[([{]+|[)\]}.,:;!?]+$/g, "")
    .trim();
}

function scanTokens(input: string): string[] {
  const tokens: string[] = [];
  const pattern = /'([^']*)'|"([^"]*)"|(\S+)/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(input))) {
    const quoted = match[1] !== undefined || match[2] !== undefined;
    const raw = match[1] ?? match[2] ?? match[3] ?? "";
    const token = quoted ? raw.trim() : cleanEdges(raw);
    if (token) tokens.push(token);
  }
  return tokens;
}

function isSkillToken(token: string): boolean {
  if (PROSE_NOISE.has(token.toLowerCase())) return false;
  return /^[A-Za-z0-9][A-Za-z0-9._+/-]*$/.test(token) && /[A-Za-z]/.test(token);
}

function uniqueTokens(tokens: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const token of tokens) {
    const key = token.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(token);
  }
  return result;
}

function commandTokens(text: string): string[] {
  const tokens: string[] = [];
  const pattern = /npx\s+oli-skills\s+(install|add)\b([^\n#]*)/gi;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    for (const token of scanTokens(match[2] ?? "")) {
      if (token.startsWith("-")) continue;
      if (COMMAND_NOISE.has(token.toLowerCase())) continue;
      tokens.push(token);
    }
  }
  return tokens;
}

function pathTokens(text: string): string[] {
  const tokens: string[] = [];
  const pattern = /([A-Za-z0-9._+-]+)[/\\]SKILL\.md/gi;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    const name = match[1];
    if (name && name.toLowerCase() !== "skills") tokens.push(name);
  }
  return tokens;
}

function listChunks(text: string): string[] {
  return text
    .split(/\r?\n|[,;|]/)
    .map((part) => part.replace(/^\s*[-*•]\s+/, "").trim())
    .map((part) => part.replace(/^['"`]+|['"`]+$/g, "").trim())
    .filter(Boolean);
}

function expandChunk(chunk: string): string[] {
  const parts = scanTokens(chunk);
  if (parts.length > 1 && parts.every(isSkillToken)) return parts;
  return [chunk];
}

function looksLikeSentence(token: string): boolean {
  const words = token.split(/\s+/).filter(Boolean);
  if (words.length >= 4) return true;
  return words.some((word) => PROSE_NOISE.has(cleanEdges(word).toLowerCase()));
}

interface SkillIndex {
  bySlug: Map<string, ClipboardSkillRef>;
  byName: Map<string, ClipboardSkillRef[]>;
}

function indexCatalog(catalog: ClipboardSkillRef[]): SkillIndex {
  const bySlug = new Map<string, ClipboardSkillRef>();
  const byName = new Map<string, ClipboardSkillRef[]>();
  for (const skill of catalog) {
    bySlug.set(skill.slug.toLowerCase(), skill);
    const key = skill.name.toLowerCase();
    const group = byName.get(key) ?? [];
    group.push(skill);
    byName.set(key, group);
  }
  return { bySlug, byName };
}

function lookupToken(token: string, index: SkillIndex): ClipboardSkillRef[] {
  const key = token.trim().toLowerCase();
  if (!key) return [];
  if (key.includes("/")) {
    const bySlug = index.bySlug.get(key);
    if (bySlug) return [bySlug];
  }
  const byName = index.byName.get(key);
  if (byName && byName.length > 0) return byName;
  const bySlug = index.bySlug.get(key);
  return bySlug ? [bySlug] : [];
}

function prosePhrases(text: string, index: SkillIndex): string[] {
  const words = text
    .split(/\s+/)
    .map(cleanEdges)
    .filter(Boolean);
  const found: string[] = [];
  let cursor = 0;
  while (cursor < words.length) {
    let matchedLength = 0;
    const max = Math.min(5, words.length - cursor);
    for (let length = max; length >= 1; length -= 1) {
      const phrase = words.slice(cursor, cursor + length).join(" ");
      if (length === 1 && PROSE_SKIP.has(phrase.toLowerCase())) continue;
      if (lookupToken(phrase, index).length === 0) continue;
      found.push(phrase);
      matchedLength = length;
      break;
    }
    cursor += matchedLength || 1;
  }
  return found;
}

function finish(
  mode: ClipboardMatch["mode"],
  tokens: string[],
  index: SkillIndex,
  alreadySlugs: ReadonlySet<string>,
  reportUnknown: boolean
): ClipboardMatch {
  const matched: ClipboardSkillRef[] = [];
  const already: ClipboardSkillRef[] = [];
  const unknown: string[] = [];
  const shared: SharedSkillName[] = [];
  const seen = new Set<string>();

  for (const token of uniqueTokens(tokens)) {
    const hits = lookupToken(token, index);
    if (hits.length === 0) {
      if (reportUnknown) unknown.push(token);
      continue;
    }
    if (hits.length > 1) shared.push({ name: hits[0].name, count: hits.length });
    for (const hit of hits) {
      if (seen.has(hit.slug)) continue;
      seen.add(hit.slug);
      if (alreadySlugs.has(hit.slug)) already.push(hit);
      else matched.push(hit);
    }
  }

  return { mode, matched, already, unknown, shared };
}

function emptyMatch(mode: ClipboardMatch["mode"]): ClipboardMatch {
  return { mode, matched: [], already: [], unknown: [], shared: [] };
}

export function matchClipboardSkills(
  text: string,
  catalog: ClipboardSkillRef[],
  alreadySlugs: ReadonlySet<string>
): ClipboardMatch {
  const trimmed = text.replace(/\r\n/g, "\n").trim();
  if (!trimmed) return emptyMatch("empty");

  const index = indexCatalog(catalog);
  const fromCommand = commandTokens(trimmed);
  const fromPaths = pathTokens(trimmed);
  if (fromCommand.length > 0 || fromPaths.length > 0) {
    const mode = fromCommand.length > 0 ? "command" : "paths";
    return finish(mode, [...fromCommand, ...fromPaths], index, alreadySlugs, true);
  }

  const chunks = listChunks(trimmed).flatMap((chunk) => {
    if (lookupToken(chunk, index).length > 0) return [chunk];
    return expandChunk(chunk);
  });
  const listed = finish("list", chunks, index, alreadySlugs, true);
  const sentenceUnknown = listed.unknown.filter(looksLikeSentence);
  const listedHits = listed.matched.length + listed.already.length;

  if (listedHits > 0 && sentenceUnknown.length === 0) return listed;

  const proseSource =
    sentenceUnknown.length > 0 ? sentenceUnknown.join("\n") : trimmed;
  const phrases = prosePhrases(proseSource, index);
  if (phrases.length === 0) {
    return {
      ...listed,
      unknown: listed.unknown.filter((token) => !looksLikeSentence(token)),
    };
  }

  const prose = finish("prose", phrases, index, alreadySlugs, false);
  if (listedHits === 0) return prose;

  const seen = new Set([
    ...listed.matched.map((skill) => skill.slug),
    ...listed.already.map((skill) => skill.slug),
  ]);
  return {
    mode: "list",
    matched: [...listed.matched, ...prose.matched.filter((skill) => !seen.has(skill.slug))],
    already: [...listed.already, ...prose.already.filter((skill) => !seen.has(skill.slug))],
    unknown: listed.unknown.filter((token) => !looksLikeSentence(token)),
    shared: [...listed.shared, ...prose.shared],
  };
}

function preview(values: string[], limit = 4): string {
  const head = values.slice(0, limit).join(", ");
  if (values.length <= limit) return head;
  return `${head} and ${values.length - limit} more`;
}

export function describeClipboardMatch(result: ClipboardMatch): string {
  if (result.mode === "empty") {
    return "The clipboard is empty. Paste the skill names below.";
  }
  if (
    result.matched.length === 0 &&
    result.already.length === 0 &&
    result.unknown.length === 0
  ) {
    return "Nothing in that text matched a skill in this catalog.";
  }

  const parts: string[] = [];
  if (result.matched.length > 0) {
    const label = result.matched.length === 1 ? "skill" : "skills";
    const names = uniqueTokens(result.matched.map((skill) => skill.name));
    parts.push(`Added ${result.matched.length} ${label} to the tray: ${preview(names)}.`);
  }
  if (result.already.length > 0) {
    parts.push(
      result.already.length === 1
        ? "1 was already in the tray."
        : `${result.already.length} were already in the tray.`
    );
  }
  if (result.shared.length > 0) {
    const names = result.shared.map((item) => `${item.name} (${item.count} sources)`);
    parts.push(
      `A name is in more than one source, so each match was added: ${preview(names, 2)}. Remove any you do not want.`
    );
  }
  if (result.unknown.length > 0) {
    parts.push(`Not in this catalog: ${preview(result.unknown)}.`);
  }
  return parts.join(" ");
}
