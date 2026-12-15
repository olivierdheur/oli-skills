import type { ReactNode } from "react";
import { JsonLd } from "@/components/json-ld";
import type { ComparePage, GuideLink, GuidePage, InstallPage } from "@/lib/editorial-pages";
import { absoluteUrl, PRODUCT_NAME } from "@/lib/site-seo";

function RelatedLinks({ links }: { links: readonly GuideLink[] }) {
  return (
    <ul className="mt-4 space-y-2 text-sm">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            className="font-medium text-zinc-900 underline-offset-2 hover:underline dark:text-zinc-100"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function GuideArticle({
  page,
  jsonLd,
  leading,
  children,
}: {
  page: GuidePage;
  jsonLd: unknown;
  leading?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <>
      <JsonLd data={jsonLd} />
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">{page.h1}</h1>
      <p className="mt-4 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">{page.answer}</p>
      {leading}
      {page.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            {section.heading}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
      {children}
      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Related</h2>
        <RelatedLinks links={page.related} />
      </section>
    </>
  );
}

export function InstallArticle({ page }: { page: InstallPage }) {
  const path = `/install/${page.slug}`;
  return (
    <GuideArticle page={page} jsonLd={installJsonLd(page, path)}>
      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Folders</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
          {page.folders.map((folder) => (
            <li key={folder}>
              <code className="rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-800">{folder}</code>
            </li>
          ))}
        </ul>
        <pre className="mt-4 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-100">
          <code>npx oli-skills install &lt;name&gt;</code>
        </pre>
        {page.docsUrl ? (
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
            GitHub documents these Copilot folders in{" "}
            <a href={page.docsUrl} className="underline underline-offset-2">
              Adding agent skills for GitHub Copilot
            </a>
            .
          </p>
        ) : null}
      </section>
    </GuideArticle>
  );
}

export function CompareArticle({ page }: { page: ComparePage }) {
  const path = `/compare/${page.slug}`;
  return (
    <GuideArticle
      page={page}
      jsonLd={articleJsonLd(page, path)}
      leading={
        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="mb-3 text-left text-base font-semibold text-zinc-900 dark:text-zinc-50">
              Skills Mixer and {page.otherName} on {page.checkedOn}
            </caption>
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800">
                <th scope="col" className="py-2 pr-4 font-medium">
                  Point
                </th>
                <th scope="col" className="py-2 pr-4 font-medium">
                  Skills Mixer
                </th>
                <th scope="col" className="py-2 font-medium">
                  {page.otherName}
                </th>
              </tr>
            </thead>
            <tbody>
              {page.rows.map((row) => (
                <tr key={row.point} className="border-b border-zinc-100 align-top dark:border-zinc-800">
                  <th scope="row" className="py-3 pr-4 font-medium text-zinc-900 dark:text-zinc-100">
                    {row.point}
                  </th>
                  <td className="py-3 pr-4 text-zinc-600 dark:text-zinc-400">{row.mixer}</td>
                  <td className="py-3 text-zinc-600 dark:text-zinc-400">{row.other}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      }
    />
  );
}

function articleJsonLd(page: GuidePage, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.h1,
    description: page.answer,
    url: absoluteUrl(path),
    dateModified: "2026-12-15",
    publisher: { "@type": "Organization", name: PRODUCT_NAME, url: absoluteUrl("/") },
  };
}

function installJsonLd(page: InstallPage, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: page.h1,
    description: page.answer,
    url: absoluteUrl(path),
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Install the skill",
        text: "Run npx oli-skills install and the skill name in the project. Files land in .skills/.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Put the folder where the agent reads",
        text: `Copy the skill folder into ${page.folders.join(" or ")} if that agent does not read .skills/.`,
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Ask the agent to read the file",
        text: "Tell the agent to read the SKILL.md. Load one to three skills for the task, then stop.",
      },
    ],
  };
}

export function guideArticleJsonLd(page: GuidePage, path: string) {
  return articleJsonLd(page, path);
}
