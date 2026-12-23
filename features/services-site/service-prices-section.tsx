import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { buttonClass } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { PriceTable } from "@/components/PriceTable";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { QUICK_SERVICE } from "@/lib/catalog-pages";
import { WOLFOS, wolfOsLink } from "@/lib/content";
import { formatMoney } from "@/lib/format";
import { maintenanceByKind } from "@/lib/maintenance";
import { BUNDLE_COUPON, BUNDLE_SERVICES } from "@/lib/packages";
import { makeName, programmingByMake } from "@/lib/programming";
import type { ServicePageData } from "@/lib/service-page-data";
import { getTintRules, TINT_RULES_READ, tintSources, type ServicePageId } from "@/lib/service-pages";
import { singlePrices, type PriceTableData } from "@/lib/service-prices";
import { serviceTables } from "./offers";

/** The part of a service page that differs from service to service: its price lists and what belongs next to them. */
export async function ServicePrices({ id, data, locale }: { id: ServicePageId; data: ServicePageData; locale: Locale }) {
  const t = await getTranslations("ServicePages");
  const pkg = await getTranslations("Packages");
  const tables = serviceTables(id, data, locale);
  const list = (items: { name: string; price: number }[]): PriceTableData => ({ columns: [], rows: items.map((i) => ({ name: i.name, cells: [i.price] })) });

  if (id === "home-service") return <WhereDone />;

  if (id === "car-programming") {
    const makes = programmingByMake(data.programming);
    return (
      <Block title={t("pricesTitle")} note={makes.length > 0 ? t("pricesNote") : undefined}>
        <Columns>
          {makes.map((m) => (
            <PriceTable key={m.make} caption={m.make === "any" ? makeName(m.make, locale) : t("programmingTable", { make: makeName(m.make, locale) })} first={t("service")} data={list(m.items)} />
          ))}
          {data.wolfOs && (
            <div className="break-inside-avoid">
              <PriceTable
                caption={t("wolfOsTitle")}
                first={t("service")}
                data={list([
                  { name: t("wolfOsYear"), price: data.wolfOs.yearly },
                  { name: t("wolfOsLife"), price: data.wolfOs.lifetime },
                ])}
              />
              <p className="px-1 pt-2.5 text-[15px] text-ink-2">
                {t("wolfOsBody")}{" "}
                <a {...wolfOsLink(WOLFOS.site(locale), "section")} className="font-bold text-accent-ink hover:underline hover:underline-offset-4">
                  {t("wolfOsLink")} <span className="sr-only">{t("newTab")}</span>
                </a>
              </p>
            </div>
          )}
        </Columns>
      </Block>
    );
  }

  if (id === "maintenance") {
    return (
      <Block title={t("pricesTitle")} note={data.maintenance.length > 0 ? t("pricesNote") : undefined}>
        <Columns>
          {maintenanceByKind(data.maintenance).map((g) => (
            <PriceTable key={g.kind} caption={t(`kinds.${g.kind}`)} first={t("service")} data={list(g.items)} />
          ))}
        </Columns>
        <Link href={`/products/${QUICK_SERVICE}`} className={buttonClass("outline", "md", "mt-4 py-2.5! leading-snug whitespace-normal! text-center")}>
          {t("quickLink")}
        </Link>
      </Block>
    );
  }

  const caption = { ppf: t("ppfTable"), "window-tinting": t("tintTable"), "polishing-ceramic-coating": t("careTable") }[id];
  const glass = id === "ppf" ? singlePrices(data.catalog, ["glass"], locale) : null;
  return (
    <>
      <Block title={t("pricesTitle")} note={tables.length > 0 ? t("pricesNote") : undefined}>
        <div className={tables.length > 1 ? "grid items-start gap-2.5 lg:grid-cols-2" : "max-w-[640px]"}>
          {tables.map(({ body, data: table }) => (
            <PriceTable
              key={body ?? "all"}
              caption={body ? t("forBody", { table: caption, body: pkg(`bodyTypes.${body}`) }) : caption}
              first={id === "ppf" ? t("part") : t("service")}
              data={table}
            />
          ))}
          {glass && <PriceTable caption={t("glassTable")} first={t("part")} data={glass} />}
        </div>
        <Link href="/packages" className={buttonClass("outline", "md", "mt-4")}>
          {t("orderLink")}
        </Link>
      </Block>

      {id === "ppf" && (
        <Block title={t("includesTitle")}>
          <div className="rounded-[var(--radius-brand-lg)] border border-line bg-surface p-5 md:p-6">
            <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {BUNDLE_SERVICES.map((s) => (
                <li key={s} className="flex items-center gap-2.5 font-semibold">
                  <Icon name="shield" className="size-5 shrink-0 text-accent-ink" />
                  {pkg(`services.${s}`)}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-4 text-ink-2">{t("includesCoupon", { amount: formatMoney(BUNDLE_COUPON, locale, { whole: true }) })}</p>
          </div>
        </Block>
      )}

      {id === "window-tinting" && <TintRulesBlock locale={locale} />}
    </>
  );
}

/** Qatar's permit rules, each with its article, and the official pages they were read in. */
async function TintRulesBlock({ locale }: { locale: Locale }) {
  const t = await getTranslations("ServicePages");
  const rules = getTintRules(locale);
  const sources = tintSources(locale);
  const date = new Intl.DateTimeFormat(locale === "ar" ? "ar-QA-u-nu-latn" : "en-GB", { dateStyle: "long", timeZone: "Asia/Qatar" }).format(new Date(TINT_RULES_READ));
  return (
    <Block title={rules.title} note={rules.intro.replace("{date}", date)} id="permit">
      <div className="rounded-[var(--radius-brand-lg)] border border-line bg-surface p-5 md:p-6">
        <ul className="grid gap-3">
          {rules.rules.map((r) => (
            <li key={r} className="flex gap-3">
              <span className="mt-[11px] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-line pt-4">{rules.how}</p>
        <h3 className="mt-4 text-[15px] font-extrabold">{t("sourcesTitle")}</h3>
        <ul className="mt-1.5 grid gap-1 text-[15px]">
          {(["law", "regulation", "permit"] as const).map((k) => (
            <li key={k}>
              <a href={sources[k]} target="_blank" rel="noopener" className="font-semibold text-accent-ink hover:underline hover:underline-offset-4">
                {rules.sources[k]} <span className="sr-only">{t("newTab")}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  );
}

/** What the team does at the customer's home and what needs a branch. */
async function WhereDone() {
  const t = await getTranslations("ServicePages");
  const rows = [
    { key: "accessories", home: true, branch: t("whereBoth") },
    { key: "programming", home: true, branch: t("whereBoth") },
    { key: "tinting", home: true, branch: t("whereBinOmran") },
    { key: "ppf", home: false, branch: t("whereBinOmran") },
  ] as const;
  return (
    <Block title={t("whereTitle")}>
      <div className="max-w-[760px] overflow-hidden rounded-[var(--radius-brand-lg)] border border-line bg-surface">
        <table className="w-full text-[15px]">
          <caption className="sr-only">{t("whereTitle")}</caption>
          <thead className="bg-charcoal text-white">
            <tr>
              {[t("whereService"), t("whereHome"), t("whereBranch")].map((h) => (
                <th key={h} scope="col" className="px-4 py-3 text-start font-extrabold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key} className="border-b border-line last:border-0">
                <th scope="row" className="px-4 py-3 text-start font-semibold">
                  {t(`whereRows.${r.key}`)}
                </th>
                <td className="px-4 py-3 font-extrabold">{r.home ? t("yes") : t("no")}</td>
                <td className="px-4 py-3">{r.branch}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Block>
  );
}

function Block({ title, note, id, children }: { title: string; note?: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-[clamp(21px,4.6vw,28px)] leading-[1.35] font-extrabold text-balance">{title}</h2>
      {note && <p className="mt-1 text-[15px] text-ink-2">{note}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

/** Price lists of different lengths, packed into two columns. */
function Columns({ children }: { children: ReactNode }) {
  return <div className="gap-2.5 lg:columns-2 [&>*]:mb-2.5 [&>*]:break-inside-avoid">{children}</div>;
}
