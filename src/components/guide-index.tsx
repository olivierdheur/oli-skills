export function GuideIndex({
  title,
  lede,
  items,
}: {
  title: string;
  lede: string;
  items: readonly { href: string; title: string; description: string }[];
}) {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">{title}</h1>
      <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">{lede}</p>
      <ul className="mt-8 space-y-3">
        {items.map((item) => (
          <li key={item.href} className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <a
              href={item.href}
              className="font-medium text-zinc-900 underline-offset-2 hover:underline dark:text-zinc-50"
            >
              {item.title}
            </a>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{item.description}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
