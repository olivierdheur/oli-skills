import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { SiteSubHeader } from "@/components/site-sub-header";
import { getAllSkills } from "@/lib/skills";
import {
  capabilitySkills,
  recipeSkills,
  resolveStackSkills,
  SKILL_STACKS,
} from "@/lib/skill-stacks";
import { absoluteUrl } from "@/lib/site-seo";

export function generateStaticParams() {
  return SKILL_STACKS.map((stack) => ({ id: stack.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const stack = SKILL_STACKS.find((item) => item.id === id);
  if (!stack) return {};
  const title = `${stack.name} skills for AI agents | Skills Mixer`;
  const description = `${stack.description} Install the set for Cursor, Claude, Codex, and other agents with one command.`;
  const path = `/stacks/${stack.id}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function StackPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const stack = SKILL_STACKS.find((item) => item.id === id);
  if (!stack) notFound();
  const catalog = getAllSkills();
  const included = resolveStackSkills(stack, catalog);
  const command = `npx oli-skills install ${included.map((skill) => skill.slug).join(" ")}`.trim();
  const title = `${stack.name} skills for AI agents`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-zinc-900">
      <SiteSubHeader
        trail={
          <>
            <span className="text-zinc-300 dark:text-zinc-700">/</span>
            <Link href="/stacks">
              <Button variant="ghost" size="sm" className="gap-2">
                All stacks
              </Button>
            </Link>
          </>
        }
      />
      <main className="max-w-4xl mx-auto px-6 py-12">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: title,
            description: stack.description,
            url: absoluteUrl(`/stacks/${stack.id}`),
            isPartOf: {
              "@type": "WebSite",
              name: "Skills Mixer",
              url: absoluteUrl("/"),
            },
          }}
        />
        <p className="text-sm text-zinc-500" aria-hidden="true">{stack.emoji}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {title}
        </h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">{stack.description}</p>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {included.length === 0
            ? "None of the skills in this stack are in the catalog."
            : `${included.length} skills for AI agents. Install one capability, not the whole stack, unless the job needs every skill.`}
        </p>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
          Agents can run <code className="font-mono">npx oli-skills can</code>, then install one capability.
        </p>
        {included.length > 0 ? (
          <pre className="mt-4 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-100">
            <code>{command}</code>
          </pre>
        ) : null}

        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Capabilities</h2>
          <ul className="mt-4 space-y-4">
            {stack.capabilities.map((capability) => {
              const skills = capabilitySkills(capability, catalog);
              return (
                <li key={capability.id} className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-4">
                  <p className="font-mono text-xs text-zinc-500">{capability.id}</p>
                  <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{capability.intent}</p>
                  <ul className="mt-3 space-y-2">
                    {skills.map((skill) => (
                      <li key={skill.slug}>
                        <a className="font-medium text-zinc-900 hover:underline dark:text-zinc-50" href={`/skill/${skill.slug}`}>
                          {skill.name}
                        </a>
                        <span className="ml-2 font-mono text-xs text-zinc-500">{skill.slug}</span>
                      </li>
                    ))}
                  </ul>
                  {skills.length > 0 ? (
                    <pre className="mt-3 overflow-x-auto rounded-lg bg-zinc-900 px-3 py-2 text-xs text-zinc-100">
                      <code>{`npx oli-skills stacks install ${stack.id} --capability ${capability.id}`}</code>
                    </pre>
                  ) : null}
                  {capability.tool ? (
                    <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                      This job can also need a CLI.{" "}
                      <a className="underline underline-offset-2" href={capability.tool.href}>
                        CLI-Hub {capability.tool.matrix} / {capability.tool.capability}
                      </a>
                      {capability.tool.needsKey ? " needs a key or account." : "."} {capability.tool.note}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Recipes</h2>
          <ul className="mt-4 space-y-4">
            {stack.recipes.map((recipe) => {
              const skills = recipeSkills(stack, recipe, catalog);
              return (
                <li key={recipe.id} className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-4">
                  <h3 className="font-medium text-zinc-900 dark:text-zinc-50">{recipe.name}</h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{recipe.description}</p>
                  <pre className="mt-3 overflow-x-auto rounded-lg bg-zinc-900 px-3 py-2 text-xs text-zinc-100">
                    <code>{`npx oli-skills stacks install ${stack.id} --recipe ${recipe.id}`}</code>
                  </pre>
                  <p className="mt-2 text-xs text-zinc-500">
                    {skills.map((skill) => skill.slug).join(", ")}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
    </div>
  );
}
