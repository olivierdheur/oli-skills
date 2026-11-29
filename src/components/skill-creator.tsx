"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { AddToTrayButton } from "@/components/skill-tray";
import {
  INDUSTRIES,
  INSTALL_TARGETS,
  buildAgentPrompt,
  buildDescription,
  buildInstallCommand,
  buildSkillMarkdown,
  industryById,
  installPath,
  jobById,
  jobsForIndustry,
  relatedCatalogSkills,
  suggestSkillName,
  toSkillSlug,
  type InstallTarget,
  type JobTemplate,
} from "@/lib/skill-creator";

const DRAFT_KEY = "skill-creator-draft";

const STEPS = ["Project", "Job", "Shape", "Skill", "Add"] as const;

interface CatalogSkill {
  slug: string;
  name: string;
  description: string;
  source: string;
  category: string;
}

interface SkillCreatorProps {
  skills: CatalogSkill[];
}

interface Draft {
  industryId: string;
  project: string;
  jobId: string;
  customJob: string;
  stacks: string[];
  triggers: string[];
  extraTrigger: string;
  outputs: string[];
  guardrails: string[];
  notes: string;
  name: string;
  markdown: string;
  target: InstallTarget;
}

const EMPTY_DRAFT: Draft = {
  industryId: "",
  project: "",
  jobId: "",
  customJob: "",
  stacks: [],
  triggers: [],
  extraTrigger: "",
  outputs: [],
  guardrails: [],
  notes: "",
  name: "",
  markdown: "",
  target: "cursor",
};

function loadDraft(): Draft {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return EMPTY_DRAFT;
    const parsed = JSON.parse(raw) as Partial<Draft>;
    return { ...EMPTY_DRAFT, ...parsed, target: parsed.target || "cursor" };
  } catch {
    return EMPTY_DRAFT;
  }
}

function customJob(title: string): JobTemplate {
  const cleaned = title.trim() || "Project skill";
  return {
    id: "custom",
    title: cleaned,
    category: "Other",
    nameHint: toSkillSlug(cleaned),
    summary: `Do this work the same way each time: ${cleaned}.`,
    steps: [
      "Restate the outcome in one sentence before starting.",
      "List the inputs you have and the inputs you still need.",
      "Do the smallest version that meets the outcome.",
      "Check the result against the done-when list.",
      "Write down what the next person should not undo.",
    ],
    triggers: [`someone asks you to ${cleaned.charAt(0).toLowerCase()}${cleaned.slice(1)}`],
    outputs: ["A result the team can reuse", "The open question, if one remains"],
    guardrails: [
      "Stay inside the project described above.",
      "Do not invent credentials, customer data, or metrics.",
    ],
  };
}

function Chip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
        selected
          ? "bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100"
          : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-zinc-900 dark:hover:border-zinc-100"
      }`}
    >
      {children}
    </button>
  );
}

export function SkillCreator({ skills }: SkillCreatorProps) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setDraft(loadDraft());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }, [draft, ready]);

  const industry = industryById(draft.industryId);
  const jobs = jobsForIndustry(draft.industryId);
  const selectedJob = draft.jobId === "custom" ? customJob(draft.customJob) : jobById(draft.jobId);
  const slug = toSkillSlug(draft.name || selectedJob?.nameHint || "project-skill");
  const filePath = installPath(draft.target, slug);

  const triggers = useMemo(() => {
    const extra = draft.extraTrigger.trim();
    return extra ? [...draft.triggers, extra] : draft.triggers;
  }, [draft.triggers, draft.extraTrigger]);

  const related = useMemo(() => {
    if (!selectedJob || selectedJob.category === "Other") return [];
    return relatedCatalogSkills(skills, selectedJob.category);
  }, [skills, selectedJob]);

  function update(patch: Partial<Draft>) {
    setDraft((current) => ({ ...current, ...patch }));
  }

  function toggle(list: keyof Pick<Draft, "stacks" | "triggers" | "outputs" | "guardrails">, value: string) {
    setDraft((current) => {
      const values = current[list];
      const next = values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
      return { ...current, [list]: next };
    });
  }

  function chooseIndustry(id: string) {
    const next = industryById(id);
    setDraft((current) => ({
      ...current,
      industryId: id,
      jobId: "",
      stacks: next ? next.stacks.slice(0, 2) : [],
      triggers: [],
      outputs: [],
      guardrails: [],
      markdown: "",
    }));
  }

  function chooseJob(id: string) {
    if (id === "custom") {
      update({ jobId: "custom", triggers: [], outputs: [], guardrails: [], name: "", markdown: "" });
      return;
    }
    const job = jobById(id);
    if (!job) return;
    setDraft((current) => ({
      ...current,
      jobId: id,
      triggers: job.triggers,
      outputs: job.outputs,
      guardrails: job.guardrails,
      name: suggestSkillName(job.nameHint, current.project),
      markdown: "",
    }));
  }

  function rebuildMarkdown(name = draft.name) {
    if (!selectedJob) return "";
    const markdown = buildSkillMarkdown({
      industryId: draft.industryId,
      project: draft.project,
      job: selectedJob,
      stacks: draft.stacks,
      triggers,
      outputs: draft.outputs,
      guardrails: draft.guardrails,
      notes: draft.notes,
      name: name || selectedJob.nameHint,
    });
    update({ markdown, name: name || selectedJob.nameHint });
    return markdown;
  }

  function canAdvance(): boolean {
    if (step === 0) {
      if (!draft.industryId) return false;
      if (draft.industryId === "custom") return draft.project.trim().length > 2;
      return true;
    }
    if (step === 1) {
      if (draft.jobId === "custom") return draft.customJob.trim().length > 2;
      return Boolean(draft.jobId);
    }
    if (step === 2) return triggers.length > 0 && draft.outputs.length > 0;
    if (step === 3) return slug.length > 0 && draft.markdown.trim().length > 0;
    return false;
  }

  function goNext() {
    if (!canAdvance()) return;
    if (step === 1 && draft.jobId === "custom") {
      const job = customJob(draft.customJob);
      setDraft((current) => ({
        ...current,
        triggers: current.triggers.length > 0 ? current.triggers : job.triggers,
        outputs: current.outputs.length > 0 ? current.outputs : job.outputs,
        guardrails: current.guardrails.length > 0 ? current.guardrails : job.guardrails,
        name: current.name || suggestSkillName(job.nameHint, current.project),
      }));
    }
    if (step === 2 && selectedJob) {
      const name = draft.name || suggestSkillName(selectedJob.nameHint, draft.project);
      rebuildMarkdown(name);
    }
    setStep((current) => Math.min(current + 1, STEPS.length - 1));
  }

  async function copyText(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(label);
    } catch {
      toast.error("Could not copy. Select the text and copy it manually.");
    }
  }

  function downloadMarkdown() {
    const blob = new Blob([draft.markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "SKILL.md";
    link.click();
    URL.revokeObjectURL(url);
  }

  const description = selectedJob
    ? buildDescription({
        industryId: draft.industryId,
        project: draft.project,
        job: selectedJob,
        stacks: draft.stacks,
        triggers,
        outputs: draft.outputs,
        guardrails: draft.guardrails,
        notes: draft.notes,
        name: slug,
      })
    : "";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Create a skill</h2>
          <p className="mt-1 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            Pick the kind of project and the job. You get a SKILL.md your agent reads when that job comes up, plus a command to add it to the repo.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setDraft(EMPTY_DRAFT);
            setStep(0);
            localStorage.removeItem(DRAFT_KEY);
          }}
          className="text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
        >
          Start over
        </button>
      </div>

      <ol className="flex flex-wrap gap-2">
        {STEPS.map((label, index) => (
          <li key={label}>
            <button
              type="button"
              onClick={() => {
                if (index < step) setStep(index);
              }}
              disabled={index > step}
              aria-current={index === step ? "step" : undefined}
              className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                index === step
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : index < step
                    ? "bg-zinc-200 text-zinc-900 dark:bg-zinc-700 dark:text-zinc-100"
                    : "bg-zinc-100 text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500"
              }`}
            >
              {index + 1}. {label}
            </button>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <section className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">What are you building?</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((item) => {
              const selected = draft.industryId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => chooseIndustry(item.id)}
                  className={`text-left rounded-2xl border p-4 transition-colors ${
                    selected
                      ? "border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-800/70"
                      : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400"
                  }`}
                >
                  <div className="font-medium text-zinc-900 dark:text-zinc-50">{item.label}</div>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{item.detail}</p>
                </button>
              );
            })}
          </div>
          <label className="block">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              {draft.industryId === "custom" ? "Describe the project" : "Project name, if you have one"}
            </span>
            <input
              value={draft.project}
              onChange={(event) => update({ project: event.target.value, name: "" })}
              placeholder={draft.industryId === "custom" ? "A booking tool for climbing gyms" : "Acme"}
              className="mt-1 w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm"
            />
          </label>
        </section>
      )}

      {step === 1 && (
        <section className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Which job should the skill handle?
          </h3>
          <div className="grid gap-3 md:grid-cols-2">
            {jobs.map((job) => {
              const selected = draft.jobId === job.id;
              return (
                <button
                  key={job.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => chooseJob(job.id)}
                  className={`text-left rounded-2xl border p-4 transition-colors ${
                    selected
                      ? "border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-800/70"
                      : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400"
                  }`}
                >
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">{job.category}</div>
                  <div className="mt-1 font-medium text-zinc-900 dark:text-zinc-50">{job.title}</div>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{job.summary}</p>
                </button>
              );
            })}
            <button
              type="button"
              aria-pressed={draft.jobId === "custom"}
              onClick={() => chooseJob("custom")}
              className={`text-left rounded-2xl border border-dashed p-4 ${
                draft.jobId === "custom"
                  ? "border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-800/70"
                  : "border-zinc-300 dark:border-zinc-700"
              }`}
            >
              <div className="font-medium text-zinc-900 dark:text-zinc-50">A different job</div>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Name the job in your own words.</p>
            </button>
          </div>
          {draft.jobId === "custom" && (
            <label className="block">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Job</span>
              <input
                value={draft.customJob}
                onChange={(event) => {
                  update({
                    customJob: event.target.value,
                    name: "",
                    triggers: [],
                    outputs: [],
                    guardrails: [],
                  });
                }}
                placeholder="Reconcile gym class capacity every morning"
                className="mt-1 w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm"
              />
            </label>
          )}
        </section>
      )}

      {step === 2 && selectedJob && industry && (
        <section className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Stack</h3>
            <p className="mt-1 text-sm text-zinc-500">Suggested for {industry.label}. Turn off anything this repo does not use.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {industry.stacks.map((stack) => (
                <Chip key={stack} selected={draft.stacks.includes(stack)} onClick={() => toggle("stacks", stack)}>
                  {stack}
                </Chip>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Use the skill when</h3>
            <div className="mt-3 flex flex-col gap-2">
              {selectedJob.triggers.map((trigger) => (
                <label key={trigger} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={draft.triggers.includes(trigger)}
                    onChange={() => toggle("triggers", trigger)}
                  />
                  <span>{trigger}</span>
                </label>
              ))}
            </div>
            <input
              value={draft.extraTrigger}
              onChange={(event) => update({ extraTrigger: event.target.value })}
              placeholder="Add another trigger"
              className="mt-3 w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Done when the agent has</h3>
            <div className="mt-3 flex flex-col gap-2">
              {selectedJob.outputs.map((output) => (
                <label key={output} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={draft.outputs.includes(output)}
                    onChange={() => toggle("outputs", output)}
                  />
                  <span>{output}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">The agent must not</h3>
            <div className="mt-3 flex flex-col gap-2">
              {selectedJob.guardrails.map((rule) => (
                <label key={rule} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={draft.guardrails.includes(rule)}
                    onChange={() => toggle("guardrails", rule)}
                  />
                  <span>{rule}</span>
                </label>
              ))}
            </div>
          </div>
          <label className="block">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Anything else this skill should know</span>
            <textarea
              value={draft.notes}
              onChange={(event) => update({ notes: event.target.value })}
              rows={3}
              placeholder="We bill annually. Tests live in tests/billing."
              className="mt-1 w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm"
            />
          </label>
        </section>
      )}

      {step === 3 && (
        <section className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Skill name</span>
              <input
                value={draft.name}
                onChange={(event) => update({ name: toSkillSlug(event.target.value) })}
                className="mt-1 w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 font-mono text-sm"
              />
            </label>
            <div className="text-sm text-zinc-500 sm:pt-7">File: {filePath}</div>
          </div>
          {description && (
            <p className="rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-sm text-zinc-600 dark:text-zinc-300">
              {description}
            </p>
          )}
          <label className="block">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">SKILL.md</span>
            <textarea
              value={draft.markdown}
              onChange={(event) => update({ markdown: event.target.value })}
              rows={18}
              spellCheck={false}
              className="mt-1 w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-950 text-zinc-100 px-3 py-3 font-mono text-xs leading-5"
            />
          </label>
          <button
            type="button"
            onClick={() => rebuildMarkdown(draft.name)}
            className="text-sm text-zinc-900 dark:text-zinc-100 underline underline-offset-2"
          >
            Rebuild from your choices
          </button>
        </section>
      )}

      {step === 4 && (
        <section className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {INSTALL_TARGETS.map((target) => (
              <Chip key={target.id} selected={draft.target === target.id} onClick={() => update({ target: target.id })}>
                {target.label}
              </Chip>
            ))}
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            The skill file is the same for every agent. Pick the folder that agent already reads.{" "}
            {INSTALL_TARGETS.find((target) => target.id === draft.target)?.detail} Run this in the project root.
          </p>
          <pre className="overflow-x-auto rounded-xl bg-zinc-950 text-zinc-100 p-4 text-xs leading-5 max-h-64">
            {buildInstallCommand(draft.target, slug, draft.markdown)}
          </pre>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                copyText(buildInstallCommand(draft.target, slug, draft.markdown), "Install command copied")
              }
              className="px-3 py-2 rounded-lg bg-zinc-900 text-white text-sm font-medium dark:bg-zinc-100 dark:text-zinc-900"
            >
              Copy install command
            </button>
            <button
              type="button"
              onClick={() => copyText(buildAgentPrompt(draft.target, slug, draft.markdown), "Prompt copied")}
              className="px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 text-sm"
            >
              Copy prompt for the agent
            </button>
            <button
              type="button"
              onClick={() => copyText(draft.markdown, "SKILL.md copied")}
              className="px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 text-sm"
            >
              Copy SKILL.md
            </button>
            <button
              type="button"
              onClick={downloadMarkdown}
              className="px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 text-sm"
            >
              Download SKILL.md
            </button>
          </div>
          {related.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">Already in the library</h3>
              <p className="mt-1 text-sm text-zinc-500">
                These catalog skills do the same kind of job. Add one to the tray if you want it installed with <span className="font-mono">npx oli-skills install</span>.
              </p>
              <ul className="mt-3 space-y-2">
                {related.map((skill) => (
                  <li
                    key={skill.slug}
                    className="flex items-start justify-between gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2"
                  >
                    <div>
                      <div className="text-sm font-medium text-zinc-900 dark:text-zinc-50">{skill.name}</div>
                      <p className="text-xs text-zinc-500 line-clamp-2">{skill.description}</p>
                    </div>
                    <AddToTrayButton skill={{ slug: skill.slug, name: skill.name, source: skill.source }} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => setStep((current) => Math.max(0, current - 1))}
          disabled={step === 0}
          className="px-3 py-2 rounded-lg text-sm text-zinc-600 dark:text-zinc-300 disabled:opacity-40"
        >
          Back
        </button>
        {step < STEPS.length - 1 && (
          <button
            type="button"
            onClick={goNext}
            disabled={!canAdvance()}
            className="px-4 py-2 rounded-lg bg-zinc-900 text-white text-sm font-medium disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-900"
          >
            Continue
          </button>
        )}
      </div>
    </div>
  );
}
