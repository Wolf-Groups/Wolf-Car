import { Wrench } from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { PublicCategory } from "@/lib/api/types";
import { catalogPath, QUICK_SERVICE } from "@/lib/catalog-pages";
import { cn } from "@/lib/utils";
import { categoryName } from "./category-name";
import { ModelPicker } from "./model-picker";

/**
 * Car-model navigation for the public catalogue: horizontal chips on phones
 * and tablets, a "shop by car" sidebar from lg up. Plain links to each
 * model's own page (/products/<slug>).
 */
interface Props {
  categories: PublicCategory[];
  /** the selected category id or QUICK_SERVICE; undefined shows every product */
  selected: string | undefined;
  /** how many products the "Quick service" tab holds; it is left out at 0 */
  quickCount: number;
}

const QUICK_PATH = `/products/${QUICK_SERVICE}`;

export async function ModelTabs({ categories, selected, quickCount }: Props) {
  const t = await getTranslations("ProductsPage");
  const locale = await getLocale();
  if (categories.length === 0) return null;

  const total = categories.reduce((sum, c) => sum + c.count, 0);
  const tabs = [
    { id: undefined, href: "/products", name: t("allModels"), count: total },
    ...(quickCount > 0 ? [{ id: QUICK_SERVICE, href: QUICK_PATH, name: t("quickService"), count: quickCount }] : []),
    ...categories.map((c) => ({ id: c.id, href: catalogPath(c), name: categoryName(c, locale), count: c.count })),
  ];

  return (
    <nav aria-label={t("models")} className="-mx-5 mb-5 flex snap-x scroll-px-5 gap-2 overflow-x-auto overscroll-x-contain px-5 pb-1 [scrollbar-width:thin] lg:hidden">
      {/* past a handful of models the row is a long swipe: the whole list is one tap away */}
      {categories.length > 6 && (
        <ModelPicker
          label={t("chooseCar")}
          closeLabel={t("closeImage")}
          choices={tabs.map((c) => ({ key: c.id ?? "all", href: c.href, name: c.name, count: c.count, active: c.id === selected }))}
        />
      )}
      {tabs.map((c) => {
        const active = c.id === selected;
        return (
          <Link
            key={c.id ?? "all"}
            href={c.href}
            aria-current={active ? "page" : undefined}
            dir="auto"
            className={cn(
              "flex shrink-0 snap-start items-center gap-2 rounded-full border px-4 py-2.5 text-[15px] font-bold whitespace-nowrap transition-colors",
              active ? "border-accent bg-accent text-white" : "border-line bg-surface hover:border-accent",
            )}
          >
            {c.name}
            <span
              className={cn(
                "grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-xs tabular-nums",
                active ? "bg-white/25 text-white" : "bg-sand text-ink-2",
              )}
              aria-hidden="true"
            >
              {c.count}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

export async function ModelSidebar({ categories, selected, quickCount }: Props) {
  const t = await getTranslations("ProductsPage");
  const locale = await getLocale();
  if (categories.length === 0) return null;
  const total = categories.reduce((sum, c) => sum + c.count, 0);

  const row = (active: boolean) =>
    cn(
      "flex min-h-[52px] items-center gap-3 border-s-[3px] px-3 py-1.5 text-[15px] font-bold transition-colors",
      active ? "border-accent bg-sand text-ink" : "border-transparent text-ink-2 hover:bg-sand hover:text-ink",
    );

  return (
    <nav
      aria-label={t("models")}
      className="sticky top-[86px] hidden max-h-[calc(100dvh-106px)] self-start overflow-hidden rounded-[var(--radius-brand-lg)] border border-line bg-surface lg:flex lg:flex-col"
    >
      <p className="bg-charcoal px-4 py-3.5 text-[15px] font-extrabold text-white">{t("shopByCar")}</p>
      <ul className="overflow-y-auto py-1.5 [scrollbar-width:thin]">
        <li>
          <Link href="/products" aria-current={selected === undefined ? "page" : undefined} className={row(selected === undefined)}>
            <span className="grid h-9 w-14 shrink-0 place-items-center rounded-md bg-accent text-xs font-extrabold text-white">
              {t("allShort")}
            </span>
            <span className="flex-1">{t("allModels")}</span>
            <Count n={total} />
          </Link>
        </li>
        {quickCount > 0 && (
          <li>
            <Link href={QUICK_PATH} aria-current={selected === QUICK_SERVICE ? "page" : undefined} className={row(selected === QUICK_SERVICE)}>
              <span className="grid h-9 w-14 shrink-0 place-items-center rounded-md bg-charcoal text-white">
                <Wrench className="size-[18px]" aria-hidden="true" strokeWidth={2} />
              </span>
              <span className="flex-1">{t("quickService")}</span>
              <Count n={quickCount} />
            </Link>
          </li>
        )}
        {categories.map((c) => (
          <li key={c.id}>
            <Link href={catalogPath(c)} aria-current={c.id === selected ? "page" : undefined} className={row(c.id === selected)}>
              <span className="relative h-9 w-14 shrink-0">
                {c.thumbUrl && <Image src={c.thumbUrl} alt="" fill sizes="56px" className="object-contain" unoptimized />}
              </span>
              <span dir="auto" className="flex-1 text-start leading-snug">
                {categoryName(c, locale)}
              </span>
              <Count n={c.count} />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Count({ n }: { n: number }) {
  return (
    <span className="grid h-6 min-w-7 place-items-center rounded-full bg-sand px-1.5 text-xs text-ink-2 tabular-nums" aria-hidden="true">
      {n}
    </span>
  );
}
