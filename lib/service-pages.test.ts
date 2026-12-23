import { describe, expect, it } from "vitest";
import type { PublicProduct, ServiceCatalog } from "@/lib/api/types";
import live from "./__fixtures__/services.json";
import workshop from "./__fixtures__/workshop.json";
import { fillCopy, servicePageData } from "./service-page-data";
import { getServicePage, SERVICE_PAGE_IDS } from "./service-pages";

const products = (rows: (string | null)[][]): PublicProduct[] =>
  rows.map(([name, price], i) => ({ id: `p${i}`, name: name as string, description: null, categoryId: null, price, imageUrl: "", thumbUrl: "" }));
const catalog = live as unknown as ServiceCatalog;

describe.each(["ar", "en"] as const)("service pages (%s)", (locale) => {
  const data = servicePageData(locale, catalog, products(workshop.software), products(workshop.services));
  const none = servicePageData(locale, { tiers: [], services: [] }, [], []);

  it.each(SERVICE_PAGE_IDS)("%s names today's prices in every sentence", (id) => {
    const copy = getServicePage(locale, id);
    const filled = fillCopy(copy, data.figures);
    // no figure is missing, so neither the plain twins nor a shorter FAQ is used
    expect(filled.faqs).toHaveLength(copy.faqs.length);
    if (copy.lead.includes("{")) expect(filled.lead).not.toBe(copy.leadPlain);
    if (copy.metaDescription.includes("{")) expect(filled.metaDescription).not.toBe(copy.metaPlain);
    expect(JSON.stringify(filled)).not.toMatch(/[{]\w+[}]/);
  });

  it.each(SERVICE_PAGE_IDS)("%s still reads well with no prices", (id) => {
    const filled = fillCopy(getServicePage(locale, id), none.figures);
    expect(filled.lead).not.toMatch(/[{]\w+[}]/);
    expect(filled.faqs.length).toBeGreaterThan(0);
  });

  it.each(SERVICE_PAGE_IDS)("%s fits a search result", (id) => {
    const copy = getServicePage(locale, id);
    const { metaDescription } = fillCopy(copy, data.figures);
    expect(copy.metaTitle.length).toBeLessThanOrEqual(70);
    expect(metaDescription.length).toBeGreaterThan(90);
    expect(metaDescription.length).toBeLessThanOrEqual(200);
  });
});

it("keeps Egyptian words, dashes and the closed phone number out of the Arabic text", () => {
  for (const id of SERVICE_PAGE_IDS) {
    const text = JSON.stringify(getServicePage("ar", id));
    expect(text).not.toMatch(/إزاي|عايز|دلوقتي|بتاع|إيه|فشل|صبغ مطاطي|—|…|71009848/);
  }
});
