import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { SectionHead, Wrap, buttonClass } from "./Button";
import { AskLink } from "./ContactButtons";
import { Link } from "@/i18n/navigation";
import { getServices } from "@/lib/content";

/**
 * Bento layout for five cards: a narrow + wide pair on top, three equal cards
 * below. On tablets the third card spans the full row. On phones each card is
 * a row (picture beside the text), so five services take one screen, not three.
 */
const SPANS = [
  "lg:col-span-5",
  "lg:col-span-7",
  "md:col-span-2 lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
];

const LINK = "inline-flex min-h-[44px] items-center gap-1.5 font-bold text-accent-ink hover:underline hover:underline-offset-4";

export async function Services() {
  const locale = await getLocale();
  const t = await getTranslations("Services");
  const services = getServices(locale);

  return (
    <section id="services" className="py-14 lg:py-20">
      <Wrap>
        <SectionHead label={t("label")} title={t("title")} body={t("body")} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {services.map((s, i) => (
            <article
              key={s.title}
              className={`group flex gap-3.5 rounded-[22px] border border-line bg-sand p-3 md:flex-col md:gap-0 md:p-3.5 ${SPANS[i] ?? "lg:col-span-4"}`}
            >
              <div className="relative w-[112px] shrink-0 self-stretch overflow-hidden rounded-[var(--radius-brand-lg)] border border-line bg-surface md:h-[190px] md:w-auto md:self-auto lg:h-[220px]">
                <Image
                  src={s.image}
                  alt={s.photoAlt}
                  fill
                  sizes="(min-width: 1024px) 640px, (min-width: 768px) 50vw, 112px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col pt-1 md:px-1.5 md:pt-5">
                <h3 className="text-[17px] leading-[1.4] font-bold md:text-[19px]">
                  {s.page ? (
                    <Link href={s.page} className="hover:underline hover:underline-offset-4">
                      {s.title}
                    </Link>
                  ) : (
                    s.title
                  )}
                </h3>
                <p className="mt-1 mb-1.5 text-sm leading-relaxed text-muted md:text-[15px]">{s.blurb}</p>
                <div className="mt-auto">
                  {s.topic ? (
                    <AskLink topic={s.topic}>{s.linkLabel}</AskLink>
                  ) : s.href?.startsWith("/") ? (
                    <Link href={s.href} className={LINK}>
                      {s.linkLabel}
                    </Link>
                  ) : (
                    <a href={s.href} className={LINK}>
                      {s.linkLabel}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6 flex justify-center">
          <Link href="/services" className={buttonClass("outline")}>
            {t("viewAll")}
          </Link>
        </div>
      </Wrap>
    </section>
  );
}
