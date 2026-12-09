export interface CatalogSkill {
  slug: string;
  name: string;
  description: string;
  source: string;
  category: string;
}

/** One in-flight / cached request so homepage mounts do not download the catalog twice. */
let catalogPromise: Promise<CatalogSkill[]> | null = null;

export function fetchSkillsCatalog(): Promise<CatalogSkill[]> {
  if (!catalogPromise) {
    catalogPromise = fetch("/api/skills")
      .then((response) => {
        if (!response.ok) throw new Error("catalog");
        return response.json() as Promise<CatalogSkill[]>;
      })
      .catch((error) => {
        catalogPromise = null;
        throw error;
      });
  }
  return catalogPromise;
}

/** Drop the cached promise so the next fetch hits the network (retry after error). */
export function clearSkillsCatalogCache(): void {
  catalogPromise = null;
}
