import type { TextSection } from "@/lib/service-pages";

/** Short explanations and numbered steps, two to a row on wide screens. */
export function TextSections({ sections }: { sections: readonly TextSection[] }) {
  if (sections.length === 0) return null;
  return (
    <div className="grid gap-2.5 lg:grid-cols-2">
      {sections.map((s) => (
        <section key={s.title} className="rounded-[var(--radius-brand-lg)] border border-line bg-surface p-5 md:p-6 only:lg:col-span-2">
          <h2 className="text-[20px] leading-[1.4] font-extrabold">{s.title}</h2>
          {s.paragraphs?.map((p) => (
            <p key={p} className="mt-2.5 text-ink-2">
              {p}
            </p>
          ))}
          {s.steps && (
            <ol className="mt-3 grid gap-3">
              {s.steps.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span
                    className="grid size-7 shrink-0 place-items-center rounded-[8px] bg-accent text-sm font-extrabold text-white tabular-nums"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <span className="text-ink-2">{step}</span>
                </li>
              ))}
            </ol>
          )}
        </section>
      ))}
    </div>
  );
}
