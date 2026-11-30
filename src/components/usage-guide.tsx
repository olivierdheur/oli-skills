"use client";

import { useState } from "react";
import { toast } from "sonner";
import { AddFromClipboard } from "@/components/add-from-clipboard";
import { useSkillCatalog } from "@/components/skill-catalog";
import { formatSkillCount } from "@/lib/catalog-format";

const AGENTS = ["Cursor", "Claude", "Codex", "OpenCode", "Gemini", "Copilot"];

export function UsageGuide() {
  const catalog = useSkillCatalog();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"install" | "usage">("install");
  const countLabel = catalog.length > 0 ? formatSkillCount(catalog.length) : "these";

  const copyCommand = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    toast.success("Copied to clipboard", { description: cmd, duration: 2000 });
  };

  return (
    <div className="mb-8">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="filter-pill w-full text-left"
        aria-expanded={isOpen}
      >
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <h2 className="font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight">
                Skills browser for AI agents
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                The same SKILL.md files work in Cursor, Claude, Codex, and other agents.
              </p>
            </div>
            <div className={`w-8 h-8 shrink-0 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
              <svg
                className="w-4 h-4 text-zinc-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </button>

      <div
        inert={!isOpen}
        className={`overflow-hidden transition-all duration-300 ease-out ${
          isOpen ? "max-h-[3000px] opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"
        }`}
      >
        <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm p-6 space-y-6">
          <div className="flex flex-wrap gap-1.5">
            {AGENTS.map((agent) => (
              <span
                key={agent}
                className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              >
                {agent}
              </span>
            ))}
          </div>

          <div className="flex gap-2 p-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl">
            <button
              onClick={() => setActiveTab("install")}
              className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "install"
                  ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              Install
            </button>
            <button
              onClick={() => setActiveTab("usage")}
              className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "usage"
                  ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              Use them
            </button>
          </div>

          {activeTab === "install" && (
            <div className="space-y-6">
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                A skill is a folder with one <span className="font-mono text-zinc-800 dark:text-zinc-200">SKILL.md</span> file.
                Cursor can read it, and so can Claude Code, Codex, OpenCode, Gemini CLI, GitHub Copilot, and any other agent that follows the Agent Skills format.
                Install the file once, then ask that agent to read it.
              </p>

              <section className="space-y-3">
                <Step number="1" title="Choose the skills" />
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Click <span className="font-medium text-zinc-800 dark:text-zinc-200">+ Add</span> on a card.
                  The tray at the bottom holds the selection and builds one install command.
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  If the names are already copied, skip the cards. The clipboard can be a list separated by spaces, commas, or new lines, or a command such as{" "}
                  <span className="font-mono text-zinc-800 dark:text-zinc-200">npx oli-skills install animate cro</span>.
                </p>
                <AddFromClipboard />
              </section>

              <section className="space-y-3">
                <Step number="2" title="Run one install command" />
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Copy the command from the tray and run it in the project. It writes each skill to{" "}
                  <code className="bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">.skills/</code>.
                </p>
                <CopyLine command="npx oli-skills install animate cro" onCopy={copyCommand} />
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  To install all {countLabel} skills, run init. That command also adds a Cursor rule so Cursor can find the files. Claude, Codex, and the other agents do not need that rule. They need the SKILL.md.
                </p>
                <CopyLine command="npx oli-skills init" onCopy={copyCommand} />
              </section>

              <section className="space-y-3">
                <Step number="3" title="Tell the agent to read one" />
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Load one to three skills for the task, then stop. This works in Cursor, Claude, Codex, and the others. Paste either line into the chat:
                </p>
                <div className="bg-zinc-950 rounded-xl p-4 font-mono text-sm space-y-2">
                  <p className="text-amber-400">Read .skills/marketing/cro/SKILL.md</p>
                  <p className="text-amber-400">Using the cro skill, review this landing page</p>
                </div>
                <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <li>Cursor reads <span className="font-mono">.cursor/skills/</span> and the rule created by init.</li>
                  <li>Claude Code reads <span className="font-mono">.claude/skills/</span>.</li>
                  <li>Codex reads <span className="font-mono">.codex/skills/</span> and <span className="font-mono">.agents/skills/</span>.</li>
                  <li>If another agent only watches its own folder, copy the skill folder there. The SKILL.md stays the same.</li>
                </ul>
              </section>

              <div className="grid sm:grid-cols-2 gap-3">
                <ResourceLink
                  label="npm package"
                  href="https://www.npmjs.com/package/oli-skills"
                  text="npmjs.com/package/oli-skills"
                />
                <ResourceLink
                  label="GitHub repo"
                  href="https://github.com/olivierdheur/oli-skills"
                  text="github.com/olivierdheur/oli-skills"
                />
              </div>
            </div>
          )}

          {activeTab === "usage" && (
            <div className="space-y-6">
              <section className="space-y-3">
                <Step number="1" title="Keep the context small" />
                <ol className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <li>Start with no skills loaded.</li>
                  <li>Name the job: animation, SEO, a landing page, a bug.</li>
                  <li>Load one to three skills that do that job.</li>
                  <li>When the job is done, do not carry those skills into the next one.</li>
                </ol>
              </section>

              <section className="space-y-3">
                <Step number="2" title="Install a small pack" />
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Click a pack to copy its install command.
                </p>
                <div className="grid gap-2">
                  {PACKS.map((pack) => (
                    <button
                      key={pack.name}
                      type="button"
                      onClick={() => copyCommand(`npx oli-skills install ${pack.skills.join(" ")}`)}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 text-left hover:border-zinc-400 dark:hover:border-zinc-500"
                    >
                      <span>
                        <span className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">{pack.name}</span>
                        <span className="block text-xs text-zinc-500 dark:text-zinc-400">{pack.skills.join(", ")}</span>
                      </span>
                      <span className="shrink-0 text-xs font-medium text-zinc-700 dark:text-zinc-200">Copy</span>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Step({ number, title }: { number: string; title: string }) {
  return (
    <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 flex items-center gap-3">
      <span aria-hidden="true" className="w-7 h-7 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 flex items-center justify-center text-xs font-bold">
        {number}
      </span>
      <span className="sr-only">Step {number}: </span>
      <span className="tracking-tight">{title}</span>
    </h3>
  );
}

function CopyLine({
  command,
  onCopy,
}: {
  command: string;
  onCopy: (command: string) => void;
}) {
  return (
    <button type="button" onClick={() => onCopy(command)} className="w-full group text-left">
      <span className="bg-zinc-950 rounded-xl p-4 font-mono text-sm flex items-center justify-between gap-3 hover:bg-zinc-900 transition-colors">
        <span className="text-emerald-400 break-all">{command}</span>
        <span className="text-xs text-zinc-500 group-hover:text-zinc-300 shrink-0">Copy</span>
      </span>
    </button>
  );
}

function ResourceLink({
  label,
  href,
  text,
}: {
  label: string;
  href: string;
  text: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600"
    >
      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{label}</p>
      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 underline underline-offset-2">{text}</p>
    </a>
  );
}

const PACKS = [
  { name: "Frontend", skills: ["animate", "react-best-practices", "mobile-native"] },
  { name: "Marketing", skills: ["cro", "copywriting", "seo-audit"] },
  { name: "SEO", skills: ["seo-audit", "seo-technical", "seo-schema"] },
  { name: "Workflow", skills: ["brainstorming", "writing-plans", "test-driven-development"] },
  { name: "Design", skills: ["emil-design-eng", "apple-design", "animation-vocabulary"] },
];
