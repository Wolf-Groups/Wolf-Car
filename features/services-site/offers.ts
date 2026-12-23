import type { Locale } from "@/i18n/routing";
import type { ServicePageData } from "@/lib/service-page-data";
import type { ServicePageId } from "@/lib/service-pages";
import { priceMatrix, singlePrices, type PriceTableData } from "@/lib/service-prices";

const BODY: Record<Locale, Record<"sedan" | "suv", string>> = {
  ar: { sedan: "صالون", suv: "فورويل" },
  en: { sedan: "sedan", suv: "SUV" },
};

const PPF = ["ppfFull", "ppfPartial", "ppfParts"] as const;

/** The price tables of a page, as both the page and its structured data list them. */
export function serviceTables(id: ServicePageId, { catalog }: ServicePageData, locale: Locale): { body: "sedan" | "suv" | null; data: PriceTableData }[] {
  const byBody = (sections: Parameters<typeof priceMatrix>[1]) =>
    (["suv", "sedan"] as const).flatMap((body) => {
      const data = priceMatrix(catalog, sections, body, locale);
      return data ? [{ body, data }] : [];
    });
  if (id === "ppf") return byBody(PPF);
  if (id === "window-tinting") return byBody(["tint"]);
  if (id === "polishing-ceramic-coating") {
    const data = singlePrices(catalog, ["care"], locale);
    return data ? [{ body: null, data }] : [];
  }
  return [];
}

/** Every price on the page, by name, for its structured data. */
export function serviceOffers(id: ServicePageId, data: ServicePageData, locale: Locale): { name: string; price: number }[] {
  if (id === "car-programming") return data.programming.map((p) => ({ name: p.name, price: p.price }));
  if (id === "maintenance") return data.maintenance.map((m) => ({ name: m.name, price: m.price }));
  return serviceTables(id, data, locale).flatMap(({ body, data: table }) =>
    table.rows.flatMap((row) =>
      row.cells.flatMap((price, i) =>
        price === null ? [] : [{ name: [row.name, table.columns[i], body && BODY[locale][body]].filter(Boolean).join(" · "), price }],
      ),
    ),
  );
}
