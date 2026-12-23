import type { Locale } from "@/i18n/routing";
import { type Branch, type BranchId, getBranchList } from "@/lib/branches";
import { LOGO, SOCIAL } from "@/lib/content";
import { SITE_URL, siteUrl } from "@/lib/site";

/**
 * Structured data (schema.org): what the pages say, in the form search engines
 * and AI assistants read. It repeats only what a visitor can see on the page.
 */
export type SchemaNode = { "@type": string | string[]; [key: string]: unknown };

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
export const branchSchemaId = (id: BranchId): string => `${SITE_URL}/#${id}`;

const DAYS = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];
const OPENING = [
  { "@type": "OpeningHoursSpecification", dayOfWeek: DAYS, opens: "10:00", closes: "23:00" },
  { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "16:00", closes: "23:00" },
];

const BRANCH_SCHEMA: Record<BranchId, { type: string; name: string; alternateName: string; address: Record<string, string>; image: string }> = {
  binomran: {
    type: "AutoRepair",
    name: "Wolf Car Service - Bin Omran",
    alternateName: "وولف كار بن عمران",
    address: { addressLocality: "Doha", streetAddress: "Bin Omran" },
    image: "/assets/branches/binomran-night.webp",
  },
  gharrafa: {
    type: "AutoPartsStore",
    name: "Wolf Car - Al Gharrafa",
    alternateName: "وولف كار الغرافة",
    address: { addressLocality: "Al Rayyan", streetAddress: "Souq Al Gharrafa" },
    image: "/assets/branches/gharrafa.webp",
  },
};

function branchNode(b: Branch, locale: Locale): SchemaNode {
  const s = BRANCH_SCHEMA[b.id];
  return {
    "@type": s.type,
    "@id": branchSchemaId(b.id),
    name: s.name,
    alternateName: s.alternateName,
    url: siteUrl(`/${locale}/branches/${b.slug}`),
    telephone: b.tel,
    email: SOCIAL.email,
    image: siteUrl(s.image),
    address: { "@type": "PostalAddress", ...s.address, addressCountry: "QA" },
    geo: { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lng },
    hasMap: b.listing,
    openingHoursSpecification: OPENING,
    currenciesAccepted: "QAR",
    areaServed: { "@type": "Country", name: "Qatar" },
    parentOrganization: { "@id": ORGANIZATION_ID },
  };
}

/** The company, its website and its two branches; on every page. */
export function siteSchema(locale: Locale): SchemaNode[] {
  return [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Wolf Car",
      alternateName: ["وولف كار", "وولف كار لخدمات السيارات", "Wolf Car Qatar"],
      url: `${SITE_URL}/`,
      logo: LOGO,
      email: SOCIAL.email,
      sameAs: [SOCIAL.instagram, SOCIAL.tiktok, ...getBranchList(locale).map((b) => b.listing)],
      parentOrganization: { "@type": "Organization", name: "Wolf Group", alternateName: "مجموعة وولف", url: "https://wolf-groups.com/" },
    },
    { "@type": "WebSite", "@id": WEBSITE_ID, name: "Wolf Car", alternateName: "وولف كار", url: `${SITE_URL}/`, inLanguage: ["ar", "en"], publisher: { "@id": ORGANIZATION_ID } },
    ...getBranchList(locale).map((b) => branchNode(b, locale)),
  ];
}

export interface Crumb {
  name: string;
  /** the address without the language */
  path: string;
}

export function breadcrumbSchema(crumbs: readonly Crumb[], locale: Locale): SchemaNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: siteUrl(`/${locale}${c.path}`) })),
  };
}

export interface FaqItem {
  q: string;
  a: string;
}

export function faqSchema(faqs: readonly FaqItem[]): SchemaNode {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export interface ServiceSchema {
  locale: Locale;
  path: string;
  name: string;
  description: string;
  /** where it is done */
  branches: readonly BranchId[];
  /** the prices on the page, in QAR */
  offers: readonly { name: string; price: number }[];
}

export function serviceSchema({ locale, path, name, description, branches, offers }: ServiceSchema): SchemaNode {
  return {
    "@type": "Service",
    "@id": `${siteUrl(`/${locale}${path}`)}#service`,
    name,
    description,
    url: siteUrl(`/${locale}${path}`),
    provider: branches.map((b) => ({ "@id": branchSchemaId(b) })),
    areaServed: { "@type": "Country", name: "Qatar" },
    ...(offers.length > 0 && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name,
        itemListElement: offers.map((o) => ({ "@type": "Offer", name: o.name, price: o.price.toFixed(2), priceCurrency: "QAR" })),
      },
    }),
  };
}

export interface CollectionSchema {
  locale: Locale;
  path: string;
  name: string;
  description: string;
  image: string | null;
  /** a car's own name ("BYD Leopard 5"); null for a product line */
  car: string | null;
  items: readonly { title: string; price: number }[];
}

/** A car's or product line's page: what it is about, and the products on it by name. */
export function collectionSchema({ locale, path, name, description, image, car, items }: CollectionSchema): SchemaNode {
  return {
    "@type": "CollectionPage",
    "@id": siteUrl(`/${locale}${path}`),
    name,
    description,
    url: siteUrl(`/${locale}${path}`),
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    ...(image && { primaryImageOfPage: siteUrl(image) }),
    ...(car && { about: { "@type": "Car", name: car } }),
    mainEntity: {
      "@type": "OfferCatalog",
      name,
      numberOfItems: items.length,
      itemListElement: items.map((i) => ({ "@type": "Offer", name: i.title, price: i.price.toFixed(2), priceCurrency: "QAR" })),
    },
  };
}
