import { describe, expect, it } from "vitest";
import type { PublicCategory } from "@/lib/api/types";
import workshop from "./__fixtures__/workshop.json";
import services from "./__fixtures__/services.json";
import { llmsText } from "./llms";
import { servicePageData } from "./service-page-data";
import { indexedPaths } from "./site-map";
import type { PublicProduct, ServiceCatalog } from "@/lib/api/types";

const category = (id: string, name: string, nameEn: string, count: number, isCar = true): PublicCategory => ({
  id,
  name,
  nameEn,
  carModel: null,
  isCar,
  imageUrl: null,
  thumbUrl: null,
  count,
});
const categories = [
  category("1", "ليوبارد 5", "Leopard 5", 114),
  category("2", "الجيتور T2", "Jetour T2", 92),
  category("3", "THABT", "THABT", 199, false),
  category("4", "XPEL", "XPEL", 8),
  category("5", "اكسسوارات تسلا", "Tesla Accessories", 2),
];

describe("what search engines and assistants are given", () => {
  it("lists every page once, without price lists and near-empty pages", () => {
    const paths = indexedPaths(categories);
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths).toEqual(expect.arrayContaining(["", "/products/byd-leopard-5", "/products/jetour-t2", "/products/thabt", "/services/ppf", "/branches/bin-omran"]));
    expect(paths.join(" ")).not.toMatch(/xpel|tesla/);
  });

  it("describes the business in one page, with today's prices", () => {
    const products = (rows: (string | null)[][]): PublicProduct[] =>
      rows.map(([name, price], i) => ({ id: `p${i}`, name: name as string, description: null, categoryId: null, price, imageUrl: "", thumbUrl: "" }));
    const text = llmsText(categories, servicePageData("en", services as unknown as ServiceCatalog, products(workshop.software), products(workshop.services)));
    expect(text).toContain("- [BYD Leopard 5 (ليوبارد 5)](https://wolfcar.qa/en/products/byd-leopard-5): 114 products with prices");
    expect(text).toContain("7100 8939");
    expect(text).toContain("4,999 QAR");
    expect(text).not.toMatch(/undefined|[{]\w+[}]|71009848/);
  });
});
