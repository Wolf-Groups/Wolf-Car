import type { Locale } from "@/i18n/routing";
import type { PublicCategory, PublicProduct, ServiceCatalog } from "@/lib/api/types";
import { catalogSlug } from "@/lib/catalog-pages";
import { formatNumber } from "@/lib/format";
import { maintenanceItems, type MaintenanceItem } from "@/lib/maintenance";
import { isProgramming, programmingItems, wolfOsPrices, type ProgrammingItem, type WolfOsPrices } from "@/lib/programming";
import { fetchPublicCatalog, fetchPublicCategories, fetchPublicServices } from "@/lib/public-catalog";
import { fill, priceFacts } from "@/lib/service-prices";
import type { FaqItem } from "@/lib/schema";
import type { ServicePageCopy } from "@/lib/service-pages";

/** Everything the service pages show from the dashboard. */
export interface ServicePageData {
  catalog: ServiceCatalog;
  programming: ProgrammingItem[];
  wolfOs: WolfOsPrices | null;
  maintenance: MaintenanceItem[];
  /** the figures the pages' sentences name, ready to read ("4,999") */
  figures: Partial<Record<string, string>>;
}

const EMPTY: ServiceCatalog = { tiers: [], services: [] };

export async function loadServicePageData(locale: Locale): Promise<ServicePageData> {
  const [catalog, categories] = await Promise.all([fetchPublicServices(), fetchPublicCategories()]);
  const [software, services] = await Promise.all([productsOf(categories, "programming"), productsOf(categories, "maintenance-services")]);
  return servicePageData(locale, catalog ?? EMPTY, software, services);
}

async function productsOf(categories: PublicCategory[] | null, slug: string): Promise<PublicProduct[]> {
  const category = categories?.find((c) => catalogSlug(c) === slug);
  return category ? ((await fetchPublicCatalog(category.id)) ?? []) : [];
}

export function servicePageData(locale: Locale, catalog: ServiceCatalog, software: PublicProduct[], services: PublicProduct[]): ServicePageData {
  const programming = programmingItems([...software, ...services.filter(isProgramming)], locale);
  const maintenance = maintenanceItems(services, locale);
  const wolfOs = wolfOsPrices(software);
  // the lists are looked up by their English names, whatever the page's language
  const inEnglish = [...programmingItems([...software, ...services.filter(isProgramming)], "en"), ...maintenanceItems(services, "en")];
  const priceOf = (name: string) => inEnglish.find((i) => i.name === name)?.price;
  const leopard = programming.filter((i) => i.make === "leopard").map((i) => i.price);

  const numbers: Partial<Record<string, number>> = {
    ...priceFacts(catalog.services),
    ...(programming.length > 0 && { progFrom: Math.min(...programming.map((i) => i.price)) }),
    ...(leopard.length > 1 && { leopardFrom: Math.min(...leopard), leopardTo: Math.max(...leopard) }),
    leopardScreens: priceOf("Screen software update"),
    leopardCheck: priceOf("Fault diagnosis"),
    jetourScreen: priceOf("T1 and T2 screen programming"),
    g700Year: priceOf("G700 programming, one year"),
    g700Life: priceOf("G700 programming, lifetime"),
    wolfYear: wolfOs?.yearly,
    wolfLife: wolfOs?.lifetime,
    oilChange: priceOf("Engine oil and filter change"),
    pads: priceOf("Brake pad replacement"),
    gearOil: priceOf("Gearbox oil change, 4 cylinders"),
  };
  const figures = Object.fromEntries(Object.entries(numbers).flatMap(([k, v]) => (v === undefined ? [] : [[k, formatNumber(v, locale)]])));
  return { catalog, programming, wolfOs, maintenance, figures };
}

export interface FilledCopy {
  metaDescription: string;
  lead: string;
  faqs: FaqItem[];
}

/** The page's sentences with today's prices in them; a question whose answer lacks a figure is left out. */
export function fillCopy(copy: ServicePageCopy, figures: ServicePageData["figures"]): FilledCopy {
  return {
    metaDescription: fill(copy.metaDescription, figures) ?? copy.metaPlain,
    lead: fill(copy.lead, figures) ?? copy.leadPlain,
    faqs: copy.faqs.flatMap((f) => {
      const a = fill(f.a, figures);
      return a === null ? [] : [{ q: f.q, a }];
    }),
  };
}
