"use client";

import { useState } from "react";
import { JsonLd } from "@/components/json-ld";
import { FAQ_ITEMS, faqPageJsonLd, type FaqItem } from "@/lib/faq";

/** Homepage FAQ. Each question opens and closes on its own. */
export function FaqPanel() {
  return (
    <div className="space-y-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...faqPageJsonLd(),
        }}
      />
      <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">FAQ</h2>
      <div className="divide-y divide-zinc-200 rounded-2xl border border-zinc-200/80 bg-white/90 px-6 backdrop-blur-sm dark:divide-zinc-800 dark:border-zinc-800/80 dark:bg-zinc-900/90">
        {FAQ_ITEMS.map((item, index) => (
          <FaqDisclosure key={item.question} item={item} startOpen={index === 0} />
        ))}
      </div>
    </div>
  );
}

function FaqDisclosure({ item, startOpen }: { item: FaqItem; startOpen: boolean }) {
  const [open, setOpen] = useState(startOpen);

  return (
    <details
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
      className="group"
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-medium text-zinc-900 dark:text-zinc-100 [&::-webkit-details-marker]:hidden">
        {item.question}
        <span
          aria-hidden="true"
          className="text-lg leading-none text-zinc-400 transition-transform group-open:rotate-45 dark:text-zinc-500"
        >
          +
        </span>
      </summary>
      <p className="pb-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{item.answer}</p>
    </details>
  );
}
