"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { AddToTrayButton, buildInstallCommand, useSkillTray } from "@/components/skill-tray";
import { resolveStackSkills, SKILL_STACKS, type SkillStack } from "@/lib/skill-stacks";
import { isWeeklySource, sourceLabel, WEEKLY_SOURCE } from "@/lib/source-labels";

interface Skill {
  slug: string;
  name: string;
  description: string;
  source: string;
  category: string;
}

interface SkillsMixerProps {
  skills: Skill[];
}

export function SkillsMixer({ skills }: SkillsMixerProps) {
  const { addMany } = useSkillTray();
  const [selectedStack, setSelectedStack] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [aiQuery, setAiQuery] = useState("");
  const [aiSuggestions, setAiSuggestions] = useState<Skill[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const skillsForStack = (stack: SkillStack): Skill[] => resolveStackSkills(stack, skills);

  const filteredStacks = useMemo(() => {
    if (!searchQuery) return SKILL_STACKS;
    const q = searchQuery.toLowerCase();
    return SKILL_STACKS.filter(
      (stack) =>
        stack.name.toLowerCase().includes(q) ||
        stack.description.toLowerCase().includes(q) ||
        stack.tags.some((tag) => tag.includes(q))
    );
  }, [searchQuery]);

  const selectedStackData = useMemo(() => {
    if (!selectedStack) return null;
    return SKILL_STACKS.find((s) => s.id === selectedStack);
  }, [selectedStack]);

  const stackSkills = useMemo(() => {
    if (!selectedStackData) return [];
    return resolveStackSkills(selectedStackData, skills);
  }, [selectedStackData, skills]);

  const weeklySkills = useMemo(
    () =>
      skills
        .filter((skill) => isWeeklySource(skill.source))
        .sort((a, b) => a.name.localeCompare(b.name)),
    [skills]
  );

  useEffect(() => {
    if (!selectedStack) return;
    panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [selectedStack]);

  const copyInstallCommand = async (items: Pick<Skill, "name">[]) => {
    if (items.length === 0) {
      toast.error("None of these skills are in the catalog");
      return;
    }
    try {
      await navigator.clipboard.writeText(buildInstallCommand(items));
      toast.success("Install command copied", {
        description: `${items.length} skill${items.length === 1 ? "" : "s"} in the command`,
      });
    } catch {
      toast.error("Could not copy the install command");
    }
  };

  const handleAiSearch = async () => {
    if (!aiQuery.trim()) return;
    setIsAiLoading(true);

    const query = aiQuery.toLowerCase();
    const keywords = query.split(/\s+/).filter((w) => w.length > 2);

    const scored = skills.map((skill) => {
      const text = `${skill.name} ${skill.description} ${skill.category} ${skill.slug}`.toLowerCase();
      let score = 0;

      for (const keyword of keywords) {
        if (text.includes(keyword)) {
          score += 1;
          if (skill.name.toLowerCase().includes(keyword)) score += 2;
          if (skill.category.toLowerCase().includes(keyword)) score += 1;
        }
      }

      if (query.includes("video") && skill.category.includes("Video")) score += 3;
      if (query.includes("image") && skill.category.includes("Image")) score += 3;
      if (query.includes("legal") && skill.category.includes("Legal")) score += 3;
      if (query.includes("marketing") && skill.category.includes("Marketing")) score += 3;
      if (query.includes("security") && skill.category.includes("Security")) score += 3;
      if (query.includes("saas") && (skill.category.includes("Business") || skill.category.includes("Marketing"))) score += 2;
      if (query.includes("startup") && (skill.slug.includes("launch") || skill.slug.includes("pricing"))) score += 2;
      if (query.includes("social") && skill.category.includes("Social")) score += 3;
      if (query.includes("ai") && skill.category.includes("AI")) score += 3;
      if (query.includes("aws") && skill.source === "aws") score += 5;
      if (query.includes("cloud") && skill.source === "aws") score += 3;

      return { skill, score };
    });

    const suggestions = scored
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 15)
      .map((s) => s.skill);

    setTimeout(() => {
      setAiSuggestions(suggestions);
      setIsAiLoading(false);
    }, 300);
  };

  return (
    <div className="space-y-8">
      {/* AI-Powered Mixer */}
      <Card className="border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🤖</span>
            <CardTitle className="text-xl">AI Skills Mixer</CardTitle>
          </div>
          <CardDescription>
            Describe your project and get personalized skill recommendations
          </CardDescription>
        </CardHeader>
        <div className="px-6 pb-6">
          <div className="flex gap-3">
            <input
              type="text"
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAiSearch()}
              placeholder="e.g., I'm building a B2B SaaS for HR teams with AI features..."
              className="flex-1 px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100"
            />
            <button
              onClick={handleAiSearch}
              disabled={isAiLoading}
              className="px-6 py-3 rounded-lg bg-zinc-900 text-white font-medium hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white transition-colors disabled:opacity-50"
            >
              {isAiLoading ? "Finding..." : "Find Skills"}
            </button>
          </div>

          {aiSuggestions.length > 0 && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                  Recommended Skills ({aiSuggestions.length})
                </h4>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      const added = addMany(aiSuggestions);
                      toast.success(
                        added === 0
                          ? "These skills are already in the tray"
                          : `Added ${added} skill${added === 1 ? "" : "s"} to the tray`
                      );
                    }}
                    className="text-xs px-3 py-1.5 rounded-lg bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white transition-colors"
                  >
                    Add all to tray
                  </button>
                  <button
                    onClick={() => {
                      void copyInstallCommand(aiSuggestions);
                    }}
                    className="text-xs px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                  >
                    Copy Install Command
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {aiSuggestions.map((skill) => (
                  <div
                    key={skill.slug}
                    className="inline-flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm"
                  >
                    <AddToTrayButton skill={skill} compact />
                    <a
                      href={`/skill/${skill.slug}`}
                      className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-100"
                    >
                      <span className="font-medium">{skill.name}</span>
                      {isWeeklySource(skill.source) ? (
                        <Badge
                          variant="outline"
                          className="text-[10px] font-semibold bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-700"
                        >
                          Weekly
                        </Badge>
                      ) : (
                        <span className="text-xs text-zinc-400">[{sourceLabel(skill.source)}]</span>
                      )}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>

      {weeklySkills.length > 0 ? (
        <section
          aria-labelledby="weekly-skills-heading"
          className="rounded-xl border border-emerald-300/80 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 sm:p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="text-[10px] font-semibold bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-700"
                >
                  Weekly
                </Badge>
                <h3
                  id="weekly-skills-heading"
                  className="text-lg font-semibold text-zinc-900 dark:text-zinc-100"
                >
                  New from weekly refresh
                </h3>
              </div>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {weeklySkills.length} public GitHub skills added by the Monday refresh. Filter the
                same set in Browse Skills with the Weekly source.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  const added = addMany(weeklySkills);
                  toast.success(
                    added === 0
                      ? "These skills are already in the tray"
                      : `Added ${added} Weekly skill${added === 1 ? "" : "s"} to the tray`
                  );
                }}
                className="px-3 py-2 rounded-lg bg-emerald-700 text-white text-sm font-medium hover:bg-emerald-800 dark:bg-emerald-400 dark:text-emerald-950 dark:hover:bg-emerald-300"
              >
                Add all Weekly
              </button>
              <a
                href={`/?tab=browser&source=${WEEKLY_SOURCE}`}
                className="px-3 py-2 rounded-lg border border-emerald-400 dark:border-emerald-700 text-sm font-medium text-emerald-900 dark:text-emerald-200 hover:bg-emerald-100/80 dark:hover:bg-emerald-950/60"
              >
                Browse Weekly
              </a>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {weeklySkills.slice(0, 12).map((skill) => (
              <div
                key={skill.slug}
                className="flex items-start gap-2 p-3 rounded-lg bg-white dark:bg-zinc-900 border border-emerald-200/80 dark:border-emerald-900"
              >
                <AddToTrayButton skill={skill} compact />
                <a href={`/skill/${skill.slug}`} className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-medium text-sm text-zinc-900 dark:text-zinc-50 truncate">
                      {skill.name}
                    </span>
                    <Badge
                      variant="outline"
                      className="shrink-0 text-[10px] font-semibold bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-700"
                    >
                      Weekly
                    </Badge>
                  </div>
                  <div className="text-xs text-zinc-500 line-clamp-2">{skill.description}</div>
                </a>
              </div>
            ))}
          </div>
          {weeklySkills.length > 12 ? (
            <p className="mt-3 text-xs text-emerald-900/80 dark:text-emerald-200/80">
              Showing 12 of {weeklySkills.length}. Open Browse Weekly for the full list.
            </p>
          ) : null}
        </section>
      ) : null}

      {/* Template Stacks */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Template Stacks
          </h3>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter stacks..."
            className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 w-full sm:w-48"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
          {filteredStacks.map((stack) => {
            const included = skillsForStack(stack);
            const open = selectedStack === stack.id;
            return (
              <div key={stack.id} className="contents">
                <Card
                  role="button"
                  tabIndex={0}
                  aria-expanded={open}
                  className={`cursor-pointer transition-all hover:border-zinc-400 dark:hover:border-zinc-500 ${
                    open ? "ring-2 ring-zinc-900 dark:ring-zinc-100" : ""
                  }`}
                  onClick={() => setSelectedStack(open ? null : stack.id)}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" && event.key !== " ") return;
                    event.preventDefault();
                    setSelectedStack(open ? null : stack.id);
                  }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl" aria-hidden="true">{stack.emoji}</span>
                      <CardTitle className="text-base">
                        <a
                          href={`/stacks/${stack.id}`}
                          className="hover:underline"
                          onClick={(event) => event.stopPropagation()}
                        >
                          {stack.name}
                        </a>
                      </CardTitle>
                    </div>
                    <CardDescription className="text-xs line-clamp-2">
                      {stack.description}
                    </CardDescription>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {stack.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs px-1.5 py-0">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="text-xs text-zinc-500 mt-2">
                      {included.length} skill{included.length === 1 ? "" : "s"}
                    </div>
                  </CardHeader>
                </Card>
                {open && selectedStackData ? (
                  <div
                    ref={panelRef}
                    className="col-span-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 p-4 sm:p-5"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h4 className="font-semibold text-zinc-900 dark:text-zinc-50">
                          {selectedStackData.name}
                        </h4>
                        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                          {stackSkills.length} skill{stackSkills.length === 1 ? "" : "s"} in this stack. Add the ones you want, or add the whole stack.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const added = addMany(stackSkills);
                            toast.success(
                              added === 0
                                ? "These skills are already in the tray"
                                : `Added ${added} skill${added === 1 ? "" : "s"} to the tray`
                            );
                          }}
                          className="px-3 py-2 rounded-lg bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                          Add stack to tray
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            void copyInstallCommand(stackSkills);
                          }}
                          className="px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-600 text-sm font-medium text-zinc-800 dark:text-zinc-100 hover:bg-white dark:hover:bg-zinc-800"
                        >
                          Copy install command
                        </button>
                      </div>
                    </div>
                    {stackSkills.length > 0 ? (
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {stackSkills.map((skill) => (
                          <div
                            key={skill.slug}
                            className="flex items-start gap-2 p-3 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"
                          >
                            <AddToTrayButton skill={skill} compact />
                            <a href={`/skill/${skill.slug}`} className="flex-1 min-w-0">
                              <div className="font-medium text-sm text-zinc-900 dark:text-zinc-50 truncate">{skill.name}</div>
                              <div className="text-xs text-zinc-500 truncate">{skill.description}</div>
                            </a>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-4 text-sm text-zinc-500">
                        None of the skills in this stack are in the catalog.
                      </p>
                    )}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
