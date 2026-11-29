"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { ClipboardSkillRef } from "@/lib/clipboard-skills";

const SkillCatalogContext = createContext<ClipboardSkillRef[]>([]);

export function SkillCatalogProvider({
  skills,
  children,
}: {
  skills: ClipboardSkillRef[];
  children: ReactNode;
}) {
  return (
    <SkillCatalogContext.Provider value={skills}>
      {children}
    </SkillCatalogContext.Provider>
  );
}

export function useSkillCatalog(): ClipboardSkillRef[] {
  return useContext(SkillCatalogContext);
}
