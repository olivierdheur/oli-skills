export type BrowseSkill = {
  source: string;
  category: string;
  name?: string;
  description?: string;
};

/** Parent category match: exact parent or any `Parent > …` child. */
export function skillMatchesCategory(
  skill: Pick<BrowseSkill, "category">,
  categoryFilter: string | null | undefined
): boolean {
  if (!categoryFilter) return true;
  if (categoryFilter.includes(" > ")) return skill.category === categoryFilter;
  return (
    skill.category === categoryFilter || skill.category.startsWith(`${categoryFilter} > `)
  );
}

export function skillMatchesSource(
  skill: Pick<BrowseSkill, "source">,
  sourceFilter: string | null | undefined
): boolean {
  return !sourceFilter || skill.source === sourceFilter;
}

export function skillMatchesSearch(
  skill: Pick<BrowseSkill, "name" | "description">,
  search: string
): boolean {
  if (!search) return true;
  const q = search.toLowerCase();
  return (
    (skill.name || "").toLowerCase().includes(q) ||
    (skill.description || "").toLowerCase().includes(q)
  );
}

export type CategoryParent = {
  name: string;
  count: number;
  subcategories: Array<{ name: string; fullName: string; count: number }>;
};

/** Build parent/subcategory chips from the skills in view (already filtered). */
export function buildCategoryParents(skills: Pick<BrowseSkill, "category">[]): CategoryParent[] {
  const tree = new Map<string, { count: number; subcategories: Map<string, number> }>();

  for (const skill of skills) {
    const parts = skill.category.split(" > ");
    const parent = parts[0];
    const sub = parts[1] || "General";

    if (!tree.has(parent)) {
      tree.set(parent, { count: 0, subcategories: new Map() });
    }
    const node = tree.get(parent)!;
    node.count++;
    node.subcategories.set(sub, (node.subcategories.get(sub) || 0) + 1);
  }

  return Array.from(tree.entries())
    .map(([name, data]) => ({
      name,
      count: data.count,
      subcategories: Array.from(data.subcategories.entries())
        .map(([subName, subCount]) => ({
          name: subName,
          fullName: `${name} > ${subName}`,
          count: subCount,
        }))
        .sort((a, b) => b.count - a.count),
    }))
    .sort((a, b) => b.count - a.count);
}

/** True when the selected category still has at least one skill in the list. */
export function categoryExistsInSkills(
  skills: Pick<BrowseSkill, "category">[],
  categoryFilter: string | null | undefined
): boolean {
  if (!categoryFilter) return true;
  return skills.some((skill) => skillMatchesCategory(skill, categoryFilter));
}
