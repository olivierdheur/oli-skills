"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { ClipboardSkillRef } from "@/lib/clipboard-skills";

const SkillCatalogContext = createContext<ClipboardSkillRef[]>([]);

/** Loads the slim catalog client-side so it is not inlined in every HTML document. */
export function SkillCatalogProvider({ children }: { children: ReactNode }) {
  const [skills, setSkills] = useState<ClipboardSkillRef[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/skills")
      .then((response) => {
        if (!response.ok) throw new Error("catalog");
        return response.json() as Promise<
          Array<{ slug: string; name: string; source: string }>
        >;
      })
      .then((data) => {
        if (cancelled) return;
        setSkills(
          data.map((skill) => ({
            slug: skill.slug,
            name: skill.name,
            source: skill.source,
          }))
        );
      })
      .catch(() => {
        // Clipboard matching stays empty until a later navigation retries.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <SkillCatalogContext.Provider value={skills}>
      {children}
    </SkillCatalogContext.Provider>
  );
}

export function useSkillCatalog(): ClipboardSkillRef[] {
  return useContext(SkillCatalogContext);
}
