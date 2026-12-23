import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import type { ReactNode } from "react";
import { FaqList } from "@/components/FaqList";
import { Icon } from "@/components/Icon";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { PublicCategory, PublicProduct, ServiceCatalog } from "@/lib/api/types";
import { catalogFacts, catalogName, catalogPath, catalogSlug, relatedCars } from "@/lib/catalog-pages";
import { formatAmount } from "@/lib/format";
import { partGroups, partTitle, priceRange, type PricedItem } from "@/lib/part-types";
import { programmingFor } from "@/lib/programming";
import type { FaqItem } from "@/lib/schema";
import { loadServicePageData } from "@/lib/service-page-data";
import { getServicePage, servicePath, type ServicePageId } from "@/lib/service-pages";
import { priceFacts } from "@/lib/service-prices";
import { hasArabic } from "@/lib/text";

interface Props {
  locale: Locale;
  name: string;
  /** undefined for "Quick service" */
  category: PublicCategory | undefined;
  categories: readonly PublicCategory[];
  products: readonly PublicProduct[];
  items: readonly PricedItem[];
  services: ServiceCatalog | null;
}

/**
 * Under a car's products: every price in one list by kind of part, what we do
 * for this car besides parts, the questions people ask, and the other cars.
 * All of it is in the page's HTML, unlike the grid, which adds its cards as
 * the visitor scrolls.
 */
export async function ModelGuide({ locale, name, category, categories, products, items, services }: Props) {
  const t = await getTranslations("CarPage");
  const facts = category ? catalogFacts(category) : null;
  const car = facts?.kind === "car";
  const range = priceRange(items);
  if (!range) return null;
  const min = formatAmount(range.min, locale);
  const max = formatAmount(range.max, locale);
  // a car's parts and "Quick service" by kind of part; a product line in one list
  const groups =
    car || !category ? partGroups(products).map((g) => ({ ...g, title: t(`types.${g.type}`) })) : [{ title: t("all"), items: [...items], from: range.min }];

  const data = car ? await loadServicePageData(locale) : null;
  const programming = data && category ? programmingFor(data.programming, facts?.make ?? null, catalogSlug(category)) : [];
  const prices = priceFacts(services?.services ?? []);
  const body = facts?.body ?? "sedan";
  const ppf = body === "suv" ? prices.ppfSuv : prices.ppfSedan;
  const tint = body === "suv" ? prices.tintSuv : prices.tintSedan;
  const cards: { id: ServicePageId; from?: number }[] = [
    { id: "ppf", from: ppf },
    { id: "window-tinting", from: tint },
    ...(programming.length > 0 ? [{ id: "car-programming" as const, from: programming[0].price }] : []),
    { id: "polishing-ceramic-coating", from: prices.polishOut },
    { id: "maintenance", from: data?.maintenance[0]?.price },
    { id: "home-service" },
  ];

  const list = new Intl.ListFormat(locale, { type: "conjunction" });
  const faqs: FaqItem[] = car
    ? [
        {
          q: t("faqPriceQ", { car: name }),
          a: t("faqPriceA", {
            min,
            max,
            kinds: list.format(
              groups.slice(0, 4).map((g) => t("faqKind", { kind: g.title, price: formatAmount(g.from, locale) })),
            ),
          }),
        },
        { q: t("faqFitQ", { car: name }), a: t("faqFitA") },
        ...(programming.length > 0
          ? [
              {
                q: t("faqProgramQ", { car: name }),
                a: t("faqProgramA", {
                  list: list.format(programming.slice(0, 5).map((p) => t("faqProgramItem", { name: p.name, price: formatAmount(p.price, locale) }))),
                }),
              },
            ]
          : []),
        ...(facts?.body === "suv" && prices.ppfSuv && prices.ppfSuvTop && prices.frontSuv
          ? [
              {
                q: t("faqPpfQ", { car: name }),
                a: t("faqPpfA", {
                  min: formatAmount(prices.ppfSuv, locale),
                  max: formatAmount(prices.ppfSuvTop, locale),
                  front: formatAmount(prices.frontSuv, locale),
                }),
              },
            ]
          : []),
        { q: t("faqPayQ"), a: t("faqPayA") },
      ]
    : [];

  const others = category ? relatedCars(categories, category) : categories.filter((c) => catalogFacts(c).kind === "car" && catalogFacts(c).indexed).slice(0, 8);

  return (
    <div className="mt-14 grid gap-14">
      <section aria-labelledby="price-list">
        <Heading id="price-list" title={car ? t("pricesTitle", { car: name }) : t("linePricesTitle")} body={t(car ? "pricesBody" : "linePricesBody", { min, max })} />
        <div className="grid items-start gap-2.5 md:grid-cols-2">
          {groups.map((g) => (
            <details key={g.title} className="group overflow-hidden rounded-[var(--radius-brand-lg)] border border-line bg-surface open:md:col-span-2">
              <summary className="flex min-h-[60px] cursor-pointer items-center justify-between gap-3 px-4 py-2.5">
                <span className="leading-snug">
                  <b className="block text-[16px] font-extrabold">{g.title}</b>
                  <small className="block text-[13px] text-muted tabular-nums">{t("group", { count: g.items.length, price: formatAmount(g.from, locale) })}</small>
                </span>
                <Icon name="plus" className="size-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <ul className="border-t border-line md:columns-2 md:gap-0">
                {g.items.map((item) => (
                  <li key={item.key} className="flex break-inside-avoid items-baseline justify-between gap-4 border-b border-line px-4 py-2.5 text-[15px]">
                    <span className="min-w-0">
                      <PartName title={car ? partTitle(item.title) : item.title} />
                    </span>
                    <span className="shrink-0 font-extrabold tabular-nums">{t("qar", { price: formatAmount(item.price, locale) })}</span>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        {/* a price list of services has a page that explains them */}
        {facts?.home && (
          <Link href={facts.home} className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-bold text-accent-ink hover:underline hover:underline-offset-4">
            {t("homeLink")}
            <ArrowUpRight className="size-[18px] rtl:-scale-x-100" strokeWidth={2.2} aria-hidden="true" />
          </Link>
        )}
      </section>

      {car && (
        <section aria-labelledby="car-services">
          <Heading id="car-services" title={t("servicesTitle", { car: name })} />
          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c) => (
              <li key={c.id}>
                <Link
                  href={servicePath(c.id)}
                  className="group flex min-h-[72px] items-center justify-between gap-3 rounded-[var(--radius-brand-lg)] border border-line bg-surface px-4 py-3 transition-colors hover:border-accent"
                >
                  <span className="leading-snug">
                    <b className="block text-[16px] font-extrabold">{getServicePage(locale, c.id).name}</b>
                    {c.from !== undefined && <small className="block text-[13px] text-muted tabular-nums">{t("from", { price: formatAmount(c.from, locale) })}</small>}
                  </span>
                  <ArrowUpRight className="size-[18px] shrink-0 text-accent-ink rtl:-scale-x-100" strokeWidth={2.2} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          {programming.length > 0 && (
            <div className="mt-2.5 overflow-hidden rounded-[var(--radius-brand-lg)] border border-line bg-surface">
              <h3 className="bg-charcoal px-4 py-3 text-[15px] font-extrabold text-white">{t("programmingTitle", { car: name })}</h3>
              <ul className="md:columns-2 md:gap-0">
                {programming.map((p) => (
                  <li key={p.id} className="flex break-inside-avoid items-baseline justify-between gap-4 border-b border-line px-4 py-2.5 text-[15px]">
                    <span className="min-w-0">{p.name}</span>
                    <span className="shrink-0 font-extrabold tabular-nums">{t("qar", { price: formatAmount(p.price, locale) })}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {faqs.length > 0 && (
        <section aria-labelledby="car-faq" className="max-w-[860px]">
          <Heading id="car-faq" title={t("faqTitle", { car: name })} />
          <FaqList faqs={faqs} />
        </section>
      )}

      {others.length > 0 && (
        <section aria-labelledby="other-cars">
          <Heading id="other-cars" title={t("relatedTitle")} />
          <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
            {others.map((c) => (
              <li key={c.id}>
                <Link
                  href={catalogPath(c)}
                  className="flex h-full flex-col items-center gap-2 rounded-[var(--radius-brand-lg)] border border-line bg-surface p-3 text-center text-[15px] font-bold transition-colors hover:border-accent"
                >
                  <span className="relative block h-16 w-full">{c.thumbUrl && <Image src={c.thumbUrl} alt="" fill sizes="160px" className="object-contain" unoptimized />}</span>
                  {catalogName(c, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

/** A name in its own direction, lined up with the rest of the list whatever language it opens with. */
function PartName({ title }: { title: string }) {
  return <bdi dir={hasArabic(title) ? "rtl" : "ltr"}>{title}</bdi>;
}

function Heading({ id, title, body }: { id: string; title: string; body?: ReactNode }) {
  return (
    <div className="mb-4">
      <h2 id={id} className="scroll-mt-24 text-[clamp(21px,4.6vw,28px)] leading-[1.35] font-extrabold text-balance">
        {title}
      </h2>
      {body && <p className="mt-1 text-[15px] text-ink-2">{body}</p>}
    </div>
  );
}
