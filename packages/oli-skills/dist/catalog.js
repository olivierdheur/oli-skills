export function skillSlug(skill) {
  if (skill.slug) return skill.slug;
  return `${skill.source}/${skill.name}`;
}

export function normalizeSkill(skill) {
  return {
    slug: skillSlug(skill),
    name: skill.name,
    source: skill.source,
    description: skill.description || "",
    category: skill.category || "",
  };
}

export function parseArgs(argv) {
  const flags = {
    json: false,
    all: false,
    dryRun: false,
    capability: null,
    recipe: null,
  };
  const args = [];
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--json") {
      flags.json = true;
      continue;
    }
    if (token === "--all") {
      flags.all = true;
      continue;
    }
    if (token === "--dry-run") {
      flags.dryRun = true;
      continue;
    }
    if (token === "--capability" || token === "-c") {
      flags.capability = argv[i + 1] || null;
      i += 1;
      continue;
    }
    if (token === "--recipe") {
      flags.recipe = argv[i + 1] || null;
      i += 1;
      continue;
    }
    args.push(token);
  }
  return { args, flags };
}

export function resolveSkill(index, query) {
  const key = String(query || "").trim().toLowerCase();
  if (!key) return { status: "missing", matches: [] };
  const skills = index.skills.map(normalizeSkill);
  const bySlug = skills.find((skill) => skill.slug.toLowerCase() === key);
  if (bySlug) return { status: "ok", skill: bySlug, matches: [bySlug] };
  const byName = skills.filter((skill) => skill.name.toLowerCase() === key);
  if (byName.length === 1) return { status: "ok", skill: byName[0], matches: byName };
  if (byName.length > 1) return { status: "ambiguous", matches: byName };
  return { status: "missing", matches: [] };
}

export function searchSkills(index, query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return [];
  const words = q.split(/[^a-z0-9/-]+/).filter(Boolean);
  return index.skills
    .map(normalizeSkill)
    .map((skill) => {
      const slug = skill.slug.toLowerCase();
      const name = skill.name.toLowerCase();
      const description = skill.description.toLowerCase();
      let score = 0;
      if (slug === q || name === q) score += 20;
      if (slug.includes(q) || name.includes(q)) score += 8;
      for (const word of words) {
        if (name === word || slug.endsWith(`/${word}`)) score += 6;
        else if (name.includes(word) || slug.includes(word)) score += 3;
        else if (new RegExp(`(^|[^a-z0-9])${word}([^a-z0-9]|$)`).test(description)) score += 1;
      }
      return { skill, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.skill.slug.localeCompare(b.skill.slug))
    .map((item) => item.skill);
}

function tokens(text) {
  return String(text || "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 2);
}

function scoreText(text, words) {
  const hay = String(text || "").toLowerCase();
  let score = 0;
  for (const word of words) {
    if (hay.includes(word)) score += 1;
  }
  return score;
}

export function canQuery(index, stacks, query) {
  const words = tokens(query);
  const phrase = String(query || "").trim().toLowerCase();
  const skills = searchSkills(index, query)
    .map((skill) => ({
      ...skill,
      score: scoreText(`${skill.slug} ${skill.name} ${skill.description}`, words) + (skill.name.toLowerCase().includes(phrase) ? 2 : 0),
    }))
    .sort((a, b) => b.score - a.score || a.slug.localeCompare(b.slug))
    .slice(0, 8);

  const capabilities = [];
  for (const stack of stacks) {
    for (const capability of stack.capabilities || []) {
      const recipeHit = (stack.recipes || []).some((recipe) =>
        `${recipe.id} ${recipe.name} ${recipe.description}`.toLowerCase().includes(phrase)
      );
      const text = `${stack.id} ${stack.name} ${stack.tags.join(" ")} ${capability.id} ${capability.intent} ${capability.skillSlugs.join(" ")}`;
      let score = scoreText(text, words);
      if (recipeHit) score += 3;
      if (capability.intent.toLowerCase().includes(phrase) || capability.id.toLowerCase().includes(phrase)) {
        score += 4;
      }
      if (score <= 0) continue;
      capabilities.push({
        stack: stack.id,
        id: capability.id,
        intent: capability.intent,
        skillSlugs: capability.skillSlugs,
        tool: capability.tool || null,
        score,
      });
    }
  }
  capabilities.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  return {
    query,
    skills,
    capabilities: capabilities.slice(0, 8),
  };
}

export function findStack(stacks, id) {
  return stacks.find((stack) => stack.id === id) || null;
}

export function scopedSkillSlugs(stack, flags) {
  if (flags.capability && flags.recipe) {
    return { status: "usage", error: "Use either --capability or --recipe, not both." };
  }
  if (flags.capability) {
    const capability = (stack.capabilities || []).find((item) => item.id === flags.capability);
    if (!capability) return { status: "missing", error: `Unknown capability: ${flags.capability}` };
    return { status: "ok", slugs: [...capability.skillSlugs] };
  }
  if (flags.recipe) {
    const recipe = (stack.recipes || []).find((item) => item.id === flags.recipe);
    if (!recipe) return { status: "missing", error: `Unknown recipe: ${flags.recipe}` };
    const wanted = new Set(recipe.capabilityIds);
    const slugs = [];
    const seen = new Set();
    for (const capability of stack.capabilities || []) {
      if (!wanted.has(capability.id)) continue;
      for (const slug of capability.skillSlugs) {
        if (seen.has(slug)) continue;
        seen.add(slug);
        slugs.push(slug);
      }
    }
    return { status: "ok", slugs };
  }
  const slugs = [];
  const seen = new Set();
  for (const capability of stack.capabilities || []) {
    for (const slug of capability.skillSlugs) {
      if (seen.has(slug)) continue;
      seen.add(slug);
      slugs.push(slug);
    }
  }
  return { status: "ok", slugs };
}
