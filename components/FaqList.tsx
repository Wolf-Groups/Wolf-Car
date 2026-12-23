import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";
import { faqSchema, type FaqItem } from "@/lib/schema";

/** Questions that open on a press; the answers are in the page either way, and in its structured data. */
export function FaqList({ faqs }: { faqs: readonly FaqItem[] }) {
  return (
    <>
      {faqs.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex min-h-[60px] cursor-pointer items-center justify-between gap-3 py-2 text-[17px] font-bold">
            {f.q}
            <Icon name="plus" className="size-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <p className="pb-4 text-ink-2">{f.a}</p>
        </details>
      ))}
      <JsonLd nodes={[faqSchema(faqs)]} />
    </>
  );
}
