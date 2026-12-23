import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Wrap } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { TrackModelView } from "@/components/SiteAnalytics";
import { SubpageHeader } from "@/components/SubpageHeader";
import { Link } from "@/i18n/navigation";
import type { PublicCategory, PublicProduct } from "@/lib/api/types";
import { QUICK_SERVICE } from "@/lib/catalog-pages";
import { formatMoney } from "@/lib/format";
import { FLAG_BADGE } from "@/lib/packages";
import type { Crumb } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { CartSheet } from "./cart-sheet";
import { CatalogGrid } from "./catalog-grid";
import { ModelSidebar, ModelTabs } from "./model-tabs";
import { YourCars } from "./your-cars";

export interface CatalogViewProps {
  title: string;
  body: string;
  crumbs: readonly Crumb[];
  categories: PublicCategory[];
  /** the category on screen; undefined for every product and for "Quick service" */
  selected?: PublicCategory;
  quick?: boolean;
  /** how many cards the "Quick service" tab holds; it is left out at 0 */
  quickCount: number;
  /** null when the API could not be reached */
  products: PublicProduct[] | null;
  /** the lowest price of a service or package, for the way across to their page */
  packagesFrom: number | null;
  /** what the page says below the products */
  children?: ReactNode;
  /** a way from the banner straight to a part of it */
  jump?: { href: string; label: string };
}

/**
 * The public catalogue, for every product (/products) and for one car model or
 * product line (/products/<slug>): prices and a basket that is sent to the Bin
 * Omran branch on WhatsApp or paid online. No barcodes.
 */
export async function CatalogView({ title, body, crumbs, categories, selected, quick = false, quickCount, products, packagesFrom, children, jump }: CatalogViewProps) {
  const locale = await getLocale();
  const t = await getTranslations("ProductsPage");
  const pkg = await getTranslations("Packages");
  const tab = quick ? QUICK_SERVICE : selected?.id;
  const perks = [
    { icon: "wa", title: t("perkOrderTitle"), body: t("perkOrderBody") },
    { icon: "wrench", title: t("perkFitTitle"), body: t("perkFitBody") },
    { icon: "card", title: t("perkPayTitle"), body: t("perkPayBody") },
  ] as const;

  return (
    <>
      <SubpageHeader />
      {/* the dashboard's own English name: the visitor statistics already count under it */}
      {selected && <TrackModelView id={selected.id} name={selected.nameEn ?? selected.name} />}
      {quick && <TrackModelView id={QUICK_SERVICE} name="Quick Service" />}
      <main id="main" className="bg-sand pt-5 pb-24 lg:pt-7">
        <Wrap>
          <Breadcrumbs crumbs={crumbs} />
          {/* banner for the selected car model (the Wolf Car van for "all") */}
          <section className="relative mb-5 grid items-center overflow-hidden rounded-[var(--radius-brand-lg)] bg-charcoal text-white md:min-h-[230px] md:grid-cols-[1fr_46%]">
            <div className={cn("relative z-10 p-5 md:p-9", selected && "pb-2")}>
              <p className="text-sm font-bold text-[#FF9A62]">{t("label")}</p>
              <h1 dir="auto" className="mt-1.5 text-start text-[clamp(26px,5vw,40px)] leading-[1.2] font-extrabold text-balance">
                {title}
              </h1>
              <p className="mt-2 max-w-[440px] text-[15px] text-white/70">{body}</p>
              {jump && (
                <a href={jump.href} className="mt-1 inline-flex min-h-11 items-center text-[15px] font-bold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                  {jump.label}
                </a>
              )}
            </div>
            {/* on a phone the van is decoration that pushes the products off the first screen; a chosen car keeps its picture */}
            <div className={cn("relative md:block md:h-full", selected ? "h-[104px]" : "hidden")}>
              <Image
                src={selected?.imageUrl ?? "/assets/van-rtl-45.webp"}
                alt=""
                fill
                preload
                sizes="(min-width:768px) 520px, 100vw"
                className="object-contain object-bottom px-6 pb-4 md:object-center md:py-6"
                unoptimized={Boolean(selected?.imageUrl)}
              />
            </div>
          </section>

          {/* a signed-in customer's own cars first (loads in the browser; the page stays cached) */}
          <YourCars selected={selected?.id} />

          {/* protection packages are services, not parts: a way across to their page */}
          <Link
            href="/packages"
            className="group mb-5 flex items-center gap-3 rounded-[var(--radius-brand-lg)] border border-line bg-surface px-4 py-3 transition-colors hover:border-accent"
          >
            <Image src={FLAG_BADGE.de} alt="" width={35} height={40} className="h-10 w-auto shrink-0" unoptimized />
            <span className="min-w-0 flex-1 leading-snug">
              <b className="block text-[15px] font-extrabold">{pkg("promoTitle")}</b>
              <small className="block text-[13px] text-muted tabular-nums">
                {packagesFrom === null ? pkg("promoBodyPlain") : pkg("promoBody", { price: formatMoney(packagesFrom, locale, { whole: true }) })}
              </small>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-accent-ink">
              <span className="hidden sm:inline">{pkg("promoCta")}</span>
              <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden="true" strokeWidth={2.2} />
            </span>
          </Link>

          <ul className="mb-7 hidden gap-2.5 sm:grid sm:grid-cols-3">
            {perks.map((p) => (
              <li key={p.title} className="flex items-center gap-3 rounded-[var(--radius-brand-lg)] border border-line bg-surface px-4 py-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-[var(--radius-brand)] bg-sand text-accent-ink">
                  <Icon name={p.icon} className="size-5" />
                </span>
                <span className="leading-snug">
                  <b className="block text-[15px] font-extrabold">{p.title}</b>
                  <small className="block text-[13px] text-muted">{p.body}</small>
                </span>
              </li>
            ))}
          </ul>

          <div className="lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-7">
            <ModelSidebar categories={categories} selected={tab} quickCount={quickCount} />
            <div>
              <ModelTabs categories={categories} selected={tab} quickCount={quickCount} />
              {products === null ? (
                <p role="alert" className="rounded-[var(--radius-brand-lg)] border border-line bg-surface px-6 py-12 text-center text-ink-2">
                  {t("unavailable")}
                </p>
              ) : (
                <CatalogGrid key={tab ?? "all"} products={products} />
              )}
            </div>
          </div>

          {children}
        </Wrap>
      </main>
      <CartSheet />
      <Footer />
    </>
  );
}
