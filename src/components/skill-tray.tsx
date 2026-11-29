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
import { toast } from "sonner";

const STORAGE_KEY = "skill-tray";

export interface TraySkill {
  slug: string;
  name: string;
  source: string;
}

interface SkillTrayContextValue {
  items: TraySkill[];
  ready: boolean;
  has: (slug: string) => boolean;
  toggle: (skill: TraySkill) => void;
  addMany: (skills: TraySkill[]) => number;
  remove: (slug: string) => void;
  clear: () => void;
  copyInstallCommand: () => Promise<void>;
}

const SkillTrayContext = createContext<SkillTrayContextValue | null>(null);

function isTraySkill(value: unknown): value is TraySkill {
  if (!value || typeof value !== "object") return false;
  const skill = value as TraySkill;
  return (
    typeof skill.slug === "string" &&
    skill.slug.length > 0 &&
    typeof skill.name === "string" &&
    skill.name.length > 0 &&
    typeof skill.source === "string" &&
    skill.source.length > 0
  );
}

function loadTray(): TraySkill[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const items: TraySkill[] = [];
    for (const entry of parsed) {
      if (!isTraySkill(entry) || seen.has(entry.slug)) continue;
      seen.add(entry.slug);
      items.push({ slug: entry.slug, name: entry.name, source: entry.source });
    }
    return items;
  } catch {
    return [];
  }
}

export function quoteSkillName(name: string): string {
  if (/^[A-Za-z0-9._@/-]+$/.test(name)) return name;
  return `'${name.replaceAll("'", `'\\''`)}'`;
}

export function buildInstallCommand(items: Pick<TraySkill, "name">[]): string {
  const seen = new Set<string>();
  const names: string[] = [];
  for (const item of items) {
    const key = item.name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    names.push(quoteSkillName(item.name));
  }
  return `npx oli-skills install ${names.join(" ")}`;
}

function hasDuplicateNames(items: TraySkill[]): boolean {
  const seen = new Set<string>();
  for (const item of items) {
    const key = item.name.toLowerCase();
    if (seen.has(key)) return true;
    seen.add(key);
  }
  return false;
}

export function SkillTrayProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<TraySkill[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setItems(loadTray());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const has = useCallback(
    (slug: string) => items.some((item) => item.slug === slug),
    [items]
  );

  const toggle = useCallback((skill: TraySkill) => {
    setItems((current) => {
      if (current.some((item) => item.slug === skill.slug)) {
        return current.filter((item) => item.slug !== skill.slug);
      }
      return [
        ...current,
        { slug: skill.slug, name: skill.name, source: skill.source },
      ];
    });
  }, []);

  const addMany = useCallback((skills: TraySkill[]) => {
    const seen = new Set(items.map((item) => item.slug));
    const additions: TraySkill[] = [];
    for (const skill of skills) {
      if (seen.has(skill.slug)) continue;
      seen.add(skill.slug);
      additions.push({ slug: skill.slug, name: skill.name, source: skill.source });
    }
    if (additions.length === 0) return 0;
    setItems((current) => {
      const currentSlugs = new Set(current.map((item) => item.slug));
      const missing = additions.filter((item) => !currentSlugs.has(item.slug));
      if (missing.length === 0) return current;
      return [...current, ...missing];
    });
    return additions.length;
  }, [items]);

  const remove = useCallback((slug: string) => {
    setItems((current) => current.filter((item) => item.slug !== slug));
  }, []);

  const clear = useCallback(() => {
    setItems([]);
  }, []);

  const copyInstallCommand = useCallback(async () => {
    if (items.length === 0) return;
    const command = buildInstallCommand(items);
    try {
      await navigator.clipboard.writeText(command);
      toast.success("Install command copied", {
        description: `${items.length} skill${items.length === 1 ? "" : "s"} in the command`,
        duration: 2500,
      });
    } catch {
      toast.error("Could not copy the install command");
    }
  }, [items]);

  const value = useMemo(
    () => ({ items, ready, has, toggle, addMany, remove, clear, copyInstallCommand }),
    [items, ready, has, toggle, addMany, remove, clear, copyInstallCommand]
  );

  return (
    <SkillTrayContext.Provider value={value}>
      <div data-tray-ready={ready ? "true" : "false"} className="contents">
        {children}
      </div>
    </SkillTrayContext.Provider>
  );
}

export function useSkillTray(): SkillTrayContextValue {
  const value = useContext(SkillTrayContext);
  if (!value) {
    throw new Error("useSkillTray must be used within SkillTrayProvider");
  }
  return value;
}

export function AddToTrayButton({
  skill,
  compact = false,
}: {
  skill: TraySkill;
  compact?: boolean;
}) {
  const { has, toggle } = useSkillTray();
  const selected = has(skill.slug);

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={selected ? `Remove ${skill.name} from tray` : `Add ${skill.name} to tray`}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle(skill);
      }}
      className={
        compact
          ? `inline-flex items-center justify-center w-7 h-7 rounded-md border transition-colors ${
              selected
                ? "bg-zinc-900 border-zinc-900 text-white dark:bg-zinc-100 dark:border-zinc-100 dark:text-zinc-900"
                : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:border-zinc-900 hover:text-zinc-900 dark:hover:border-zinc-100 dark:hover:text-zinc-100"
            }`
          : `inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-medium border transition-colors ${
              selected
                ? "bg-zinc-900 border-zinc-900 text-white dark:bg-zinc-100 dark:border-zinc-100 dark:text-zinc-900"
                : "bg-white/80 dark:bg-zinc-900/80 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:border-zinc-900 hover:text-zinc-900 dark:hover:border-zinc-100 dark:hover:text-zinc-100"
            }`
      }
    >
      <svg className={compact ? "w-3.5 h-3.5" : "w-3.5 h-3.5"} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        {selected ? (
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 111.414-1.414L8.75 11.836l6.543-6.543a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        ) : (
          <path
            fillRule="evenodd"
            d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
            clipRule="evenodd"
          />
        )}
      </svg>
      {compact ? null : selected ? "In tray" : "Add"}
    </button>
  );
}

export function SkillTray({ extra }: { extra?: ReactNode }) {
  const { items, ready, remove, clear, copyInstallCommand } = useSkillTray();

  if (!ready || items.length === 0) return null;

  const duplicateNames = hasDuplicateNames(items);

  return (
    <>
      <div className="h-36 sm:h-52" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4 pointer-events-none">
        <div
          role="region"
          aria-label="Selected skills"
          className="pointer-events-auto mx-auto max-w-3xl rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md shadow-2xl shadow-zinc-900/10"
        >
          <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:p-4">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                {items.length} skill{items.length === 1 ? "" : "s"} selected
              </p>
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                One command installs them for Cursor, Claude, Codex, and other agents.
              </p>
              {duplicateNames ? (
                <p className="mt-0.5 text-xs text-amber-700 dark:text-amber-400">
                  Some picks share a name. The install command includes that name once.
                </p>
              ) : null}
              <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1">
                {items.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => remove(item.slug)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 text-xs text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                    aria-label={`Remove ${item.name}`}
                  >
                    <span className="max-w-[9rem] truncate font-medium">{item.name}</span>
                    <span className="text-zinc-400">{item.source}</span>
                    <span aria-hidden="true">×</span>
                  </button>
                ))}
              </div>
              {extra ? <div className="mt-3 hidden sm:block">{extra}</div> : null}
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={clear}
                className="px-3 py-2 rounded-xl text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => {
                  void copyInstallCommand();
                }}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
              >
                Copy install command
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
