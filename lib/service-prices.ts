import type { Service, ServiceBody, ServiceCatalog, ServiceSection } from "@/lib/api/types";
import { localName } from "@/lib/services";

/**
 * Prices for the service pages, read from the dashboard's services: tables for
 * the page, and single figures for its sentences ("from 4,999 QAR").
 */

/** A film's own spelling, where the dashboard has it typed differently. */
const FILM_NAMES: readonly (readonly [RegExp, string])[] = [
  [/^san?u?n?tek$/i, "SunTek"],
  [/^xpel$/i, "XPEL"],
];
const columnName = (name: string) => FILM_NAMES.find(([typed]) => typed.test(name.trim()))?.[1] ?? name;

export interface PriceTableData {
  /** column headings after the first (packages or films); empty for a table with one price */
  columns: string[];
  rows: { name: string; cells: (number | null)[] }[];
}

/** Services down, packages or films across, for one car type. */
export function priceMatrix({ services, tiers }: ServiceCatalog, sections: readonly ServiceSection[], body: ServiceBody, locale: string): PriceTableData | null {
  const listed = sections.flatMap((section) => services.filter((s) => s.section === section && s.tierSet !== null));
  const set = listed[0]?.tierSet;
  const columns = tiers.filter((t) => t.set === set);
  const rows = listed
    .filter((s) => s.tierSet === set)
    .map((s) => ({
      name: localName(s, locale),
      cells: columns.map((t) => amount(s, (p) => p.tierId === t.id && (!s.bodySplit || p.body === body))),
    }))
    .filter((r) => r.cells.some((c) => c !== null));
  return rows.length ? { columns: columns.map((t) => columnName(localName(t, locale))), rows } : null;
}

/** Services with one price for every car. */
export function singlePrices({ services }: ServiceCatalog, sections: readonly ServiceSection[], locale: string): PriceTableData | null {
  const rows = sections
    .flatMap((section) => services.filter((s) => s.section === section && s.tierSet === null && !s.bodySplit))
    .map((s) => ({ name: localName(s, locale), cells: [amount(s, () => true)] }))
    .filter((r) => r.cells[0] !== null);
  return rows.length ? { columns: [], rows } : null;
}

function amount(service: Service, match: (p: Service["prices"][number]) => boolean): number | null {
  const prices = service.prices.filter((p) => p.price !== null && match(p)).map((p) => Number(p.price));
  return prices.length ? Math.min(...prices) : null;
}

/** The figures the pages' sentences can name. One that is not priced in the dashboard is absent. */
export type PriceFacts = Partial<
  Record<
    | "ppfSedan" | "ppfSuv" | "ppfSedanTop" | "ppfSuvTop"
    | "frontSedan" | "frontSuv" | "quarterSedan" | "windshieldFilm"
    | "tintSedan" | "tintSuv" | "tintWindow"
    | "nano" | "polishFull" | "polishOut" | "polishIn",
    number
  >
>;

export function priceFacts(services: readonly Service[]): PriceFacts {
  const find = (section: ServiceSection, name?: RegExp) => services.filter((s) => s.section === section && (!name || name.test(s.nameEn)));
  const all = (list: Service[], body: ServiceBody | null) =>
    list.flatMap((s) => s.prices.filter((p) => p.price !== null && (body === null || p.body === body)).map((p) => Number(p.price)));
  const low = (list: Service[], body: ServiceBody | null = null) => pick(all(list, body), Math.min);
  const high = (list: Service[], body: ServiceBody | null = null) => pick(all(list, body), Math.max);

  const full = find("ppfFull");
  const front = find("ppfPartial", /full front/i);
  const windows = find("tint", /all windows/i);
  const facts: Record<keyof PriceFacts, number | null> = {
    ppfSedan: low(full, "sedan"),
    ppfSuv: low(full, "suv"),
    ppfSedanTop: high(full, "sedan"),
    ppfSuvTop: high(full, "suv"),
    frontSedan: low(front, "sedan"),
    frontSuv: low(front, "suv"),
    quarterSedan: low(find("ppfPartial", /quarter/i), "sedan"),
    windshieldFilm: low(find("glass", /windshield/i)),
    tintSedan: low(windows, "sedan"),
    tintSuv: low(windows, "suv"),
    tintWindow: low(find("tint", /one window/i)),
    nano: low(find("care", /nano/i)),
    polishFull: low(find("care", /full polish/i)),
    polishOut: low(find("care", /exterior/i)),
    polishIn: low(find("care", /interior/i)),
  };
  return Object.fromEntries(Object.entries(facts).filter(([, v]) => v !== null)) as PriceFacts;
}

const pick = (values: number[], choose: (...n: number[]) => number): number | null => (values.length ? choose(...values) : null);

/**
 * Puts figures into a sentence: "from {ppfSedan} QAR". Null when one of them
 * is missing, so the page can leave the sentence out rather than show a gap.
 */
export function fill(text: string, values: Partial<Record<string, string>>): string | null {
  let missing = false;
  const filled = text.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = values[key];
    if (value === undefined) missing = true;
    return value ?? "";
  });
  return missing ? null : filled;
}
