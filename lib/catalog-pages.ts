import type { Locale } from "@/i18n/routing";
import type { PublicCategory, ServiceBody } from "@/lib/api/types";
import { foldArabic } from "@/lib/text";

/**
 * The website's own page for each catalogue category: /products/<slug>.
 *
 * The categories themselves live in the dashboard and have no address of their
 * own. The ones listed here get a readable one, a corrected name and the name
 * people search for; a category added later still gets a page, addressed by
 * its English name.
 */
export type CatalogKind =
  /** a car model */
  | "car"
  /** a product line that fits many cars */
  | "line"
  /** a price list of services, which has a fuller page of its own (`home`) */
  | "prices";

interface Known {
  slug: string;
  kind: CatalogKind;
  /** the names the dashboard has used for it, in either language */
  aliases: readonly string[];
  /** as tabs, cards and headings show it */
  name: Record<Locale, string>;
  /** with the maker's name, for titles; the short name when absent */
  full?: Record<Locale, string>;
  /** cars of one maker are offered next to each other */
  make?: string;
  /** which column of the service prices this car reads */
  body?: ServiceBody;
  /** where a price list is explained */
  home?: string;
}

const car = (slug: string, make: string, aliases: string[], name: Record<Locale, string>, full?: Record<Locale, string>): Known => ({
  slug,
  kind: "car",
  make,
  aliases,
  name,
  full,
  body: "suv",
});

const KNOWN: readonly Known[] = [
  car("byd-leopard-5", "leopard", ["ليوبارد 5", "leopard 5"], { ar: "ليوبارد 5", en: "Leopard 5" }, { ar: "ليوبارد 5 (BYD Leopard 5)", en: "BYD Leopard 5" }),
  car("byd-leopard-7", "leopard", ["ليوبارد 7", "leopard 7"], { ar: "ليوبارد 7", en: "Leopard 7" }, { ar: "ليوبارد 7 (BYD Leopard 7)", en: "BYD Leopard 7" }),
  car("byd-leopard-8", "leopard", ["ليوبارد 8", "leopard 8"], { ar: "ليوبارد 8", en: "Leopard 8" }, { ar: "ليوبارد 8 (BYD Leopard 8)", en: "BYD Leopard 8" }),
  car("jetour-t1", "jetour", ["جيتور t1", "jetour t1"], { ar: "جيتور T1", en: "Jetour T1" }, { ar: "جيتور T1 (Jetour T1)", en: "Jetour T1" }),
  car("jetour-t2", "jetour", ["جيتور t2", "jetour t2"], { ar: "جيتور T2", en: "Jetour T2" }, { ar: "جيتور T2 (Jetour T2)", en: "Jetour T2" }),
  car("jetour-g700", "jetour", ["جيتور g700", "jetour g700"], { ar: "جيتور G700", en: "Jetour G700" }, { ar: "جيتور G700 (Jetour G700)", en: "Jetour G700" }),
  car("gwm-tank-300", "tank", ["تانك 300", "tank 300"], { ar: "تانك 300", en: "Tank 300" }, { ar: "تانك 300 (GWM Tank 300)", en: "GWM Tank 300" }),
  car("gwm-tank-500", "tank", ["تانك 500", "tank 500"], { ar: "تانك 500", en: "Tank 500" }, { ar: "تانك 500 (GWM Tank 500)", en: "GWM Tank 500" }),
  car("gwm-tank-700", "tank", ["تانك 700", "tank 700"], { ar: "تانك 700", en: "Tank 700" }, { ar: "تانك 700 (GWM Tank 700)", en: "GWM Tank 700" }),
  car("haval-h9", "haval", ["هافال h9", "haval h9"], { ar: "هافال H9", en: "Haval H9" }, { ar: "هافال H9 (Haval H9)", en: "Haval H9" }),
  car("haval-v7", "haval", ["هافال v7", "haval v7"], { ar: "هافال V7", en: "Haval V7" }, { ar: "هافال V7 (Haval V7)", en: "Haval V7" }),
  car("rox-01", "rox", ["روكس 01", "rox 01"], { ar: "روكس 01", en: "ROX 01" }, { ar: "روكس 01 (ROX 01)", en: "ROX 01" }),
  car("rox-adamas", "rox", ["روكس أداماس", "rox adamas"], { ar: "روكس أداماس", en: "ROX Adamas" }, { ar: "روكس أداماس (ROX Adamas)", en: "ROX Adamas" }),
  car(
    "lynk-co-900",
    "lynk",
    ["lyk-900", "lyk 900", "lynk 900", "lynk & co 900", "لينك 900", "لينك اند كو 900"],
    { ar: "لينك آند كو 900", en: "Lynk & Co 900" },
    { ar: "لينك آند كو 900 (Lynk & Co 900)", en: "Lynk & Co 900" },
  ),
  car("icar-v27", "icar", ["icar", "icaur", "icar v27", "اي كار", "اي كار v27"], { ar: "آي كار V27", en: "iCar V27" }, { ar: "آي كار V27 (iCAR V27)", en: "iCAR V27" }),
  car("denza-b5", "denza", ["دينزا 5", "دينزا b5", "dinza 5", "denza 5", "denza b5"], { ar: "دينزا B5", en: "Denza B5" }, { ar: "دينزا B5 (Denza B5)", en: "Denza B5" }),
  car("denza-b8", "denza", ["دينزا 8", "دينزا b8", "dinza 8", "denza 8", "denza b8"], { ar: "دينزا B8", en: "Denza B8" }, { ar: "دينزا B8 (Denza B8)", en: "Denza B8" }),
  car(
    "xiaomi-yu7",
    "xiaomi",
    ["اكسسوارات شاومي", "xiaomi accessories", "شاومي yu7", "xiaomi yu7"],
    { ar: "شاومي YU7", en: "Xiaomi YU7" },
    { ar: "شاومي YU7 (Xiaomi YU7)", en: "Xiaomi YU7" },
  ),
  { slug: "tesla", kind: "car", make: "tesla", aliases: ["اكسسوارات تسلا", "tesla accessories", "تسلا", "tesla"], name: { ar: "تسلا", en: "Tesla" } },

  {
    slug: "thabt",
    kind: "line",
    aliases: ["thabt", "ثابت"],
    name: { ar: "حوامل ثابت THABT", en: "THABT mounts" },
    full: { ar: "حوامل ثابت (THABT) للجوال والأجهزة في السيارة", en: "THABT phone and device mounts for cars" },
  },
  {
    slug: "car-accessories",
    kind: "line",
    aliases: ["اكسسوارات السيارات", "car accessories"],
    name: { ar: "إكسسوارات السيارات", en: "Car accessories" },
    full: { ar: "إكسسوارات لكل السيارات", en: "Accessories for every car" },
  },
  {
    slug: "wurth",
    kind: "line",
    aliases: ["wurth", "würth", "وورث"],
    name: { ar: "زيوت وسوائل WÜRTH", en: "WÜRTH oils & care" },
    full: { ar: "زيوت وسوائل ومواد عناية WÜRTH", en: "WÜRTH oils, fluids and car care" },
  },
  {
    slug: "other-cars",
    kind: "line",
    aliases: ["سيارات اخري", "سيارات أخرى", "other car", "other cars"],
    name: { ar: "سيارات أخرى", en: "Other cars" },
    full: { ar: "قطع وإكسسوارات لاند كروزر و MG وسيارات أخرى", en: "Land Cruiser, MG and other cars" },
  },

  { slug: "programming", kind: "prices", home: "/services/car-programming", aliases: ["software"], name: { ar: "البرمجة", en: "Programming" } },
  { slug: "maintenance-services", kind: "prices", home: "/services/maintenance", aliases: ["services"], name: { ar: "خدمات الصيانة", en: "Maintenance services" } },
  { slug: "ppf-package-1", kind: "prices", home: "/services/ppf", aliases: ["البكج الاول"], name: { ar: "حماية البكج الأول", en: "PPF Package 1" } },
  { slug: "ppf-package-2", kind: "prices", home: "/services/ppf", aliases: ["البكج الثاني"], name: { ar: "حماية البكج الثاني", en: "PPF Package 2" } },
  { slug: "ppf-package-3", kind: "prices", home: "/services/ppf", aliases: ["البكج الثالث"], name: { ar: "حماية البكج الثالث", en: "PPF Package 3" } },
  { slug: "ppf-glass", kind: "prices", home: "/services/ppf", aliases: ["ppf services"], name: { ar: "حماية الزجاج", en: "Glass protection" } },
  { slug: "tint-caronic", kind: "prices", home: "/services/window-tinting", aliases: ["caronic"], name: { ar: "عازل CARONIC", en: "CARONIC tint" } },
  { slug: "tint-suntek", kind: "prices", home: "/services/window-tinting", aliases: ["suntek", "santek"], name: { ar: "عازل SunTek", en: "SunTek tint" } },
  { slug: "tint-xpel", kind: "prices", home: "/services/window-tinting", aliases: ["xpel"], name: { ar: "عازل XPEL", en: "XPEL tint" } },
  {
    slug: "nano-ceramic",
    kind: "prices",
    home: "/services/polishing-ceramic-coating",
    aliases: ["nano ceramic coating"],
    name: { ar: "النانو سيراميك والتلميع", en: "Nano ceramic & polish" },
  },
  { slug: "black-edition", kind: "prices", home: "/packages", aliases: ["black edetion", "black edition"], name: { ar: "بلاك إديشن", en: "Black Edition" } },
  { slug: "rubber-paint", kind: "prices", home: "/packages", aliases: ["rubber paint"], name: { ar: "Rubber Paint", en: "Rubber Paint" } },
];

/** Address of the "Quick service" tab, which gathers filters, oils and brake pads from every car. */
export const QUICK_SERVICE = "quick-service";

/** A category with fewer cards than this is reachable but not offered to search engines. */
const MIN_INDEXED = 5;

/** The dashboard writes some names with the article: "الجيتور T2", "الليوبارد 8". */
const key = (name: string) => foldArabic(name).replace(/^ال(?=\S{4,})/, "");

const BY_NAME = new Map(KNOWN.flatMap((k) => k.aliases.map((a) => [key(a), k] as const)));

type Named = Pick<PublicCategory, "name" | "nameEn">;

function known(category: Named): Known | undefined {
  return BY_NAME.get(key(category.name)) ?? (category.nameEn ? BY_NAME.get(key(category.nameEn)) : undefined);
}

const slugify = (text: string) =>
  text
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** The category's name on the website: ours when we know it, else the dashboard's. */
export function catalogName(category: Named, locale: string): string {
  const k = known(category);
  if (k) return k.name[locale === "en" ? "en" : "ar"];
  return locale === "en" ? (category.nameEn ?? category.name) : category.name;
}

/** The name with the car maker's own spelling, for page titles. */
export function catalogFullName(category: Named, locale: string): string {
  return known(category)?.full?.[locale === "en" ? "en" : "ar"] ?? catalogName(category, locale);
}

/** The name of a page in the list above, for links that do not wait for the API. */
export const knownCarName = (slug: string, locale: Locale): string => KNOWN.find((k) => k.slug === slug)?.name[locale] ?? slug;

/** A car or product line in the list above, by its address: what its page can still say while the API is down. */
export function knownPage(slug: string): { kind: "car" | "line"; name: Record<Locale, string>; full: Record<Locale, string> } | undefined {
  const k = KNOWN.find((entry) => entry.slug === slug);
  return k && k.kind !== "prices" ? { kind: k.kind, name: k.name, full: k.full ?? k.name } : undefined;
}

/** The last part of the category's address. An unlisted name with no Latin letters falls back to its id. */
export function catalogSlug(category: Named & { id: string }): string {
  const slug = known(category)?.slug ?? slugify(category.nameEn ?? category.name);
  return slug.length > 1 && slug !== QUICK_SERVICE ? slug : category.id;
}

export const catalogPath = (category: Named & { id: string }): string => `/products/${catalogSlug(category)}`;

export function findCategory(categories: readonly PublicCategory[], slug: string): PublicCategory | undefined {
  return categories.find((c) => catalogSlug(c) === slug) ?? categories.find((c) => c.id === slug);
}

/**
 * Where a link from before the pages had their own address leads (?category=<id>).
 * Null while the API cannot say: browsers and search engines keep a permanent redirect.
 */
export function oldCategoryPath(id: string, categories: readonly PublicCategory[] | null): string | null {
  if (id === QUICK_SERVICE) return `/products/${QUICK_SERVICE}`;
  if (categories === null) return null;
  const category = categories.find((c) => c.id === id);
  return category ? catalogPath(category) : "/products";
}

export interface CatalogFacts {
  kind: CatalogKind;
  make: string | null;
  body: ServiceBody | null;
  /** the page that explains a price list; null for cars and product lines */
  home: string | null;
  /** whether search engines are offered the page */
  indexed: boolean;
}

export function catalogFacts(category: PublicCategory): CatalogFacts {
  const k = known(category);
  const kind = k?.kind ?? (category.isCar ? "car" : "line");
  return {
    kind,
    make: k?.make ?? null,
    body: k?.body ?? null,
    home: k?.home ?? null,
    indexed: kind !== "prices" && category.count >= MIN_INDEXED,
  };
}

/** The other cars to offer on a car's page: the same maker's first, then the ones with the most products. */
export function relatedCars(categories: readonly PublicCategory[], current: PublicCategory, limit = 8): PublicCategory[] {
  const make = catalogFacts(current).make;
  const cars = categories.filter((c) => c.id !== current.id && catalogFacts(c).kind === "car" && catalogFacts(c).indexed);
  const same = (c: PublicCategory) => Number(make !== null && catalogFacts(c).make === make);
  return [...cars].sort((a, b) => same(b) - same(a) || b.count - a.count).slice(0, limit);
}
