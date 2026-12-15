import { JsonLd } from "@/components/json-ld";
import { FAQ_ITEMS, faqPageJsonLd } from "@/lib/faq";

/** FAQ in the initial HTML. Answers stay in the document when a row is closed. */
export function HomeFaq() {
  return (
    <section id="faq" className="scroll-mt-28" aria-labelledby="faq-heading">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...faqPageJsonLd(),
        }}
      />
      <h2
        id="faq-heading"
        className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
      >
        FAQ
      </h2>
      <div className="mt-4 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white/90 px-6 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/80">
        {FAQ_ITEMS.map((item) => (
          <details key={item.question} className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-medium text-zinc-900 dark:text-zinc-100 [&::-webkit-details-marker]:hidden">
              {item.question}
              <span aria-hidden="true" className="text-lg leading-none text-zinc-400 group-open:rotate-45 dark:text-zinc-500">
                +
              </span>
            </summary>
            <p className="pb-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
