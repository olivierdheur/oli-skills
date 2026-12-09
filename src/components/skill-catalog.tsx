"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ClipboardSkillRef } from "@/lib/clipboard-skills";
import {
  clearSkillsCatalogCache,
  fetchSkillsCatalog,
  type CatalogSkill,
} from "@/lib/fetch-skills-catalog";

export type SkillCatalogStatus = "loading" | "ready" | "error";

interface SkillCatalogValue {
  skills: CatalogSkill[];
  clipboardSkills: ClipboardSkillRef[];
  status: SkillCatalogStatus;
  reload: () => void;
}

const SkillCatalogContext = createContext<SkillCatalogValue>({
  skills: [],
  clipboardSkills: [],
  status: "loading",
  reload: () => undefined,
});

/** Loads the catalog client-side so it is not inlined in every HTML document. */
export function SkillCatalogProvider({ children }: { children: ReactNode }) {
  const [skills, setSkills] = useState<CatalogSkill[]>([]);
  const [status, setStatus] = useState<SkillCatalogStatus>("loading");
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    fetchSkillsCatalog()
      .then((data) => {
        if (cancelled) return;
        setSkills(data);
        setStatus("ready");
      })
      .catch(() => {
        if (cancelled) return;
        setSkills([]);
        setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [reloadToken]);

  const reload = useCallback(() => {
    clearSkillsCatalogCache();
    setReloadToken((token) => token + 1);
  }, []);

  const clipboardSkills = useMemo(
    () =>
      skills.map((skill) => ({
        slug: skill.slug,
        name: skill.name,
        source: skill.source,
      })),
    [skills]
  );

  const value = useMemo(
    () => ({ skills, clipboardSkills, status, reload }),
    [skills, clipboardSkills, status, reload]
  );

  return (
    <SkillCatalogContext.Provider value={value}>{children}</SkillCatalogContext.Provider>
  );
}

export function useSkillCatalogState(): SkillCatalogValue {
  return useContext(SkillCatalogContext);
}

/** Slim refs for clipboard matching. Empty while loading or after an error. */
export function useSkillCatalog(): ClipboardSkillRef[] {
  return useContext(SkillCatalogContext).clipboardSkills;
}
