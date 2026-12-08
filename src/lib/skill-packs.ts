import type { Skill } from "./skills";

export interface SkillPack {
  source: string;
  count: number;
  skills: Skill[];
}

export function skillPacks(skills: Skill[]): SkillPack[] {
  const bySource = new Map<string, Skill[]>();
  for (const skill of skills) {
    const list = bySource.get(skill.source);
    if (list) list.push(skill);
    else bySource.set(skill.source, [skill]);
  }

  return [...bySource.entries()]
    .map(([source, packSkills]) => ({
      source,
      count: packSkills.length,
      skills: [...packSkills].sort((a, b) => a.name.localeCompare(b.name)),
    }))
    .sort((a, b) => b.count - a.count || a.source.localeCompare(b.source));
}

export function skillPackBySource(skills: Skill[], source: string): SkillPack | null {
  return skillPacks(skills).find((pack) => pack.source === source) ?? null;
}
