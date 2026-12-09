"use client";

import { useState } from "react";
import { toast } from "sonner";
import { AddFromClipboard } from "@/components/add-from-clipboard";
import { useSkillCatalog } from "@/components/skill-catalog";
import { formatSkillCount } from "@/lib/catalog-format";

const AGENTS = [
  "Cursor",
  "Claude Code",
  "Codex",
  "OpenCode",
  "Gemini CLI",
  "GitHub Copilot",
  "Amp",
  "Cline",
  "Roo Code",
  "Windsurf",
  "Continue",
  "Goose",
];

/** Install / use instructions shown as a top-level catalog tab. */
export function UsageGuide() {
  const catalog = useSkillCatalog();
  const [activeTab, setActiveTab] = useState<"install" | "usage">("install");
  const countLabel = catalog.length > 0 ? formatSkillCount(catalog.length) : "these";

  const copyCommand = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    toast.success("Copied to clipboard", { description: cmd, duration: 2000 });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          How to install skills
        </h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          The same SKILL.md files work in Cursor, Claude Code, Codex, Gemini CLI, GitHub Copilot, and
          other agents.
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-200/80 bg-white/90 p-6 backdrop-blur-sm dark:border-zinc-800/80 dark:bg-zinc-900/90 space-y-6">
        <div className="flex flex-wrap gap-1.5">
          {AGENTS.map((agent) => (
            <span
              key={agent}
              className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            >
              {agent}
            </span>
          ))}
        </div>

        <div className="flex gap-2 rounded-xl bg-zinc-100 p-1 dark:bg-zinc-800">
          <button
            type="button"
            onClick={() => setActiveTab("install")}
            className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
              activeTab === "install"
                ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100"
                : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            Install
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("usage")}
            className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
              activeTab === "usage"
                ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100"
                : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            Use them
          </button>
        </div>

        {activeTab === "install" ? (
          <div className="space-y-6">
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              A skill is a folder with one{" "}
              <span className="font-mono text-zinc-800 dark:text-zinc-200">SKILL.md</span> file.
              Cursor can read it, and so can Claude Code, Codex, OpenCode, Gemini CLI, GitHub Copilot,
              and any other agent that follows the Agent Skills format. Install the file once, then ask
              that agent to read it.
            </p>

            <section className="space-y-3">
              <Step number="1" title="Choose the skills" />
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Click <span className="font-medium text-zinc-800 dark:text-zinc-200">+ Add</span> on a
                card. The tray at the bottom holds the selection and builds one install command.
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                If the names are already copied, skip the cards. The clipboard can be a list separated by
                spaces, commas, or new lines, or a command such as{" "}
                <span className="font-mono text-zinc-800 dark:text-zinc-200">
                  npx oli-skills install animate cro
                </span>
                .
              </p>
              <AddFromClipboard />
            </section>

            <section className="space-y-3">
              <Step number="2" title="Run one install command" />
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Copy the command from the tray and run it in the project. It writes each skill to{" "}
                <code className="rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-800">.skills/</code>.
              </p>
              <CopyLine command="npx oli-skills install animate cro" onCopy={copyCommand} />
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                To install all {countLabel} skills, run init. That command also adds a Cursor rule so
                Cursor can find the files. Claude, Codex, and the other agents do not need that rule.
                They need the SKILL.md.
              </p>
              <CopyLine command="npx oli-skills init" onCopy={copyCommand} />
            </section>

            <section className="space-y-3">
              <Step number="3" title="Tell the agent to read one" />
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Load one to three skills for the task, then stop. This works in Cursor, Claude, Codex,
                and the others. Paste either line into the chat:
              </p>
              <div className="space-y-2 rounded-xl bg-zinc-950 p-4 font-mono text-sm">
                <p className="text-amber-400">Read .skills/marketing/cro/SKILL.md</p>
                <p className="text-amber-400">Using the cro skill, review this landing page</p>
              </div>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                <li>
                  Cursor reads <span className="font-mono">.cursor/skills/</span> and the rule created by
                  init.
                </li>
                <li>
                  Claude Code reads <span className="font-mono">.claude/skills/</span>.
                </li>
                <li>
                  Codex reads <span className="font-mono">.codex/skills/</span> and{" "}
                  <span className="font-mono">.agents/skills/</span>.
                </li>
                <li>
                  If another agent only watches its own folder, copy the skill folder there. The SKILL.md
                  stays the same.
                </li>
              </ul>
            </section>

            <section className="space-y-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
              <h3 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                FAQ
              </h3>
              <dl className="space-y-4 text-sm text-zinc-600 dark:text-zinc-400">
                <div>
                  <dt className="font-medium text-zinc-900 dark:text-zinc-100">
                    Do these work outside Claude Code?
                  </dt>
                  <dd className="mt-1 leading-relaxed">
                    Yes. Skills Mixer uses the shared Agent Skills{" "}
                    <span className="font-mono text-zinc-800 dark:text-zinc-200">SKILL.md</span>{" "}
                    format. The same skill works in Cursor, Claude Code, Codex, Gemini CLI, GitHub
                    Copilot, OpenCode, and other agents that load that format.
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-zinc-900 dark:text-zinc-100">What is a skill?</dt>
                  <dd className="mt-1 leading-relaxed">
                    A folder with a{" "}
                    <span className="font-mono text-zinc-800 dark:text-zinc-200">SKILL.md</span>{" "}
                    file: when to use it, plus the steps the agent should follow. Some skills also
                    ship references or scripts. The agent loads a skill only when the task matches.
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-zinc-900 dark:text-zinc-100">
                    Where do installed files go?
                  </dt>
                  <dd className="mt-1 leading-relaxed">
                    <span className="font-mono text-zinc-800 dark:text-zinc-200">
                      npx oli-skills install
                    </span>{" "}
                    writes skills into{" "}
                    <span className="font-mono text-zinc-800 dark:text-zinc-200">.skills/</span> in
                    your project. Cursor can also use{" "}
                    <span className="font-mono text-zinc-800 dark:text-zinc-200">.cursor/skills/</span>{" "}
                    and the rule created by{" "}
                    <span className="font-mono text-zinc-800 dark:text-zinc-200">
                      npx oli-skills init
                    </span>
                    . Claude Code uses{" "}
                    <span className="font-mono text-zinc-800 dark:text-zinc-200">.claude/skills/</span>
                    . Codex uses{" "}
                    <span className="font-mono text-zinc-800 dark:text-zinc-200">.codex/skills/</span>{" "}
                    and{" "}
                    <span className="font-mono text-zinc-800 dark:text-zinc-200">.agents/skills/</span>
                    . If another agent only watches its own folder, copy the skill folder there — the{" "}
                    <span className="font-mono text-zinc-800 dark:text-zinc-200">SKILL.md</span> stays
                    the same.
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-zinc-900 dark:text-zinc-100">
                    Skill vs prompt?
                  </dt>
                  <dd className="mt-1 leading-relaxed">
                    A prompt is one-shot instructions in chat. A skill is a reusable playbook on disk
                    that the agent can load again for matching work.
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-zinc-900 dark:text-zinc-100">
                    Is it safe to install?
                  </dt>
                  <dd className="mt-1 leading-relaxed">
                    A skill runs with your agent&apos;s permissions. Read the{" "}
                    <span className="font-mono text-zinc-800 dark:text-zinc-200">SKILL.md</span> (and
                    any scripts) before you install. A listing on Skills Mixer is not a security audit
                    or an endorsement.
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-zinc-900 dark:text-zinc-100">
                    Browse, pack, or stack?
                  </dt>
                  <dd className="mt-1 leading-relaxed">
                    Browse to search or filter. Open a pack for one source collection. Open a stack for
                    a job-shaped set.
                  </dd>
                </div>
              </dl>
            </section>

            <div className="grid gap-3 sm:grid-cols-2">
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
        ) : (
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
                    className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-left hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-800/50 dark:hover:border-zinc-500"
                  >
                    <span>
                      <span className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">
                        {pack.name}
                      </span>
                      <span className="block text-xs text-zinc-500 dark:text-zinc-400">
                        {pack.skills.join(", ")}
                      </span>
                    </span>
                    <span className="shrink-0 text-xs font-medium text-zinc-700 dark:text-zinc-200">
                      Copy
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

function Step({ number, title }: { number: string; title: string }) {
  return (
    <h3 className="flex items-center gap-3 font-semibold text-zinc-900 dark:text-zinc-50">
      <span
        aria-hidden="true"
        className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900 text-xs font-bold text-white dark:bg-zinc-100 dark:text-zinc-900"
      >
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
    <button type="button" onClick={() => onCopy(command)} className="group w-full text-left">
      <span className="flex items-center justify-between gap-3 rounded-xl bg-zinc-950 p-4 font-mono text-sm transition-colors hover:bg-zinc-900">
        <span className="break-all text-emerald-400">{command}</span>
        <span className="shrink-0 text-xs text-zinc-500 group-hover:text-zinc-300">Copy</span>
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
      className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
    >
      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{label}</p>
      <p className="mt-0.5 text-xs text-zinc-500 underline underline-offset-2 dark:text-zinc-400">
        {text}
      </p>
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
