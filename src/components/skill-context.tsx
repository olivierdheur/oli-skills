import catalogMeta from "@/lib/catalog-meta.json";
import { formatUpdatedOn } from "@/lib/catalog-format";
import { sourceLabel } from "@/lib/source-labels";

type SkillLink = {
  slug: string;
  name: string;
  source: string;
};

export function SkillContext({
  source,
  siblings,
  related,
}: {
  source: string;
  siblings: readonly SkillLink[];
  related: readonly SkillLink[];
}) {
  const updatedLabel = formatUpdatedOn(catalogMeta.updatedAt);

  return (
    <div className="mt-6 space-y-4 text-sm text-zinc-600 dark:text-zinc-400">
      <p>
        <time dateTime={catalogMeta.updatedAt}>Catalog updated {updatedLabel}</time>
        {" · "}
        <a href={`/packs/${encodeURIComponent(source)}`} className="underline underline-offset-2">
          {sourceLabel(source)} pack
        </a>
      </p>
      {siblings.length > 0 ? (
        <div>
          <p className="font-medium text-zinc-900 dark:text-zinc-50">Same name, other sources</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {siblings.map((skill) => (
              <li key={skill.slug}>
                <a href={`/skill/${skill.slug}`} className="underline underline-offset-2">
                  {skill.name} ({sourceLabel(skill.source)})
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {related.length > 0 ? (
        <div>
          <p className="font-medium text-zinc-900 dark:text-zinc-50">More in this category</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {related.map((skill) => (
              <li key={skill.slug}>
                <a href={`/skill/${skill.slug}`} className="underline underline-offset-2">
                  {skill.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
