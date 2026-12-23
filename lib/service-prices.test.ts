import { describe, expect, it } from "vitest";
import type { ServiceCatalog } from "@/lib/api/types";
import live from "./__fixtures__/services.json";
import { fill, priceFacts, priceMatrix, singlePrices } from "./service-prices";

/** Services and packages as the website's API returned them on 2026-12-23. */
const catalog = live as unknown as ServiceCatalog;

describe("service prices", () => {
  it("lays the films out as columns, with their own spelling", () => {
    const table = priceMatrix(catalog, ["tint"], "suv", "en");
    expect(table?.columns).toEqual(["CARONIC", "SunTek", "XPEL"]);
    expect(table?.rows[0]).toEqual({ name: "All windows", cells: [1199, 2999, 1999] });
  });

  it("puts the full packages before the front and the single parts", () => {
    const table = priceMatrix(catalog, ["ppfFull", "ppfPartial", "ppfParts"], "sedan", "ar");
    expect(table?.columns).toEqual(["البكج الأول", "البكج الثاني", "البكج الثالث"]);
    expect(table?.rows.slice(0, 2).map((r) => r.cells)).toEqual([
      [7999, 5999, 4999],
      [3499, 2999, 1699],
    ]);
    expect(table?.rows).toHaveLength(14);
  });

  it("lists services with one price, and nothing for an empty catalogue", () => {
    expect(singlePrices(catalog, ["care"], "en")?.rows.map((r) => r.cells[0])).toEqual([1800, 1200, 600, 600]);
    expect(singlePrices({ tiers: [], services: [] }, ["care"], "en")).toBeNull();
    expect(priceMatrix({ tiers: [], services: [] }, ["tint"], "suv", "en")).toBeNull();
  });

  it("reads the figures the pages' sentences name", () => {
    expect(priceFacts(catalog.services)).toEqual({
      ppfSedan: 4999,
      ppfSuv: 5999,
      ppfSedanTop: 7999,
      ppfSuvTop: 8999,
      frontSedan: 1699,
      frontSuv: 1999,
      quarterSedan: 1499,
      windshieldFilm: 700,
      tintSedan: 999,
      tintSuv: 1199,
      tintWindow: 100,
      nano: 1800,
      polishFull: 1200,
      polishOut: 600,
      polishIn: 600,
    });
    expect(priceFacts([])).toEqual({});
  });

  it("leaves a sentence out when one of its figures is missing", () => {
    expect(fill("from {a} to {b}", { a: "1", b: "2" })).toBe("from 1 to 2");
    expect(fill("from {a} to {b}", { a: "1" })).toBeNull();
  });
});
