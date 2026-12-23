import { describe, expect, it } from "vitest";
import type { PublicCategory } from "@/lib/api/types";
import { catalogFacts, catalogFullName, catalogName, catalogPath, catalogSlug, findCategory, knownPage, oldCategoryPath, relatedCars } from "./catalog-pages";

let n = 0;
const category = (name: string, nameEn: string | null, extra: Partial<PublicCategory> = {}): PublicCategory => ({
  id: `00000000-0000-4000-8000-${String(++n).padStart(12, "0")}`,
  name,
  nameEn,
  carModel: null,
  isCar: true,
  imageUrl: null,
  thumbUrl: null,
  count: 20,
  ...extra,
});

describe("catalogue pages", () => {
  it.each([
    // as the dashboard spells them, article and typing slips included
    ["ليوبارد 5", "Leopard 5", "byd-leopard-5"],
    ["الليوبارد 8", "Leopard 8", "byd-leopard-8"],
    ["الجيتور T2", "Jetour T2", "jetour-t2"],
    ["التانك 700", "Tank 700", "gwm-tank-700"],
    ["الهافال V7", "Haval V7", "haval-v7"],
    ["روكس أداماس", "ROX ADAMAS", "rox-adamas"],
    ["LYK-900", "LYK-900", "lynk-co-900"],
    ["iCar", "iCar", "icar-v27"],
    ["دينزا 5", "DINZA 5", "denza-b5"],
    ["اكسسوارات شاومي", "Xiaomi Accessories", "xiaomi-yu7"],
    ["THABT", "THABT", "thabt"],
    ["البكج الاول", null, "ppf-package-1"],
    ["BLACK EDETION", "BLACK EDETION", "black-edition"],
  ])("%s (%s) is at /products/%s", (name, nameEn, slug) => {
    expect(catalogSlug(category(name, nameEn))).toBe(slug);
  });

  it("gives a category it does not know the address of its English name, or its id", () => {
    const avatr = category("أفاتار 11", "Avatr 11");
    expect(catalogPath(avatr)).toBe("/products/avatr-11");
    const arabicOnly = category("أفاتار", null);
    expect(catalogPath(arabicOnly)).toBe(`/products/${arabicOnly.id}`);
    // the address of the "Quick service" tab is taken
    const clash = category("خدمات سريعة", "Quick Service");
    expect(catalogSlug(clash)).toBe(clash.id);
  });

  it("corrects the names it knows and keeps the dashboard's for the rest", () => {
    expect(catalogName(category("دينزا 8", "DINZA 8"), "en")).toBe("Denza B8");
    expect(catalogName(category("الجيتور T2", "Jetour T2"), "ar")).toBe("جيتور T2");
    expect(catalogName(category("البكج الاول", null), "en")).toBe("PPF Package 1");
    expect(catalogName(category("أفاتار 11", "Avatr 11"), "ar")).toBe("أفاتار 11");
    expect(catalogName(category("أفاتار 11", null), "en")).toBe("أفاتار 11");
    expect(catalogFullName(category("ليوبارد 5", "Leopard 5"), "en")).toBe("BYD Leopard 5");
    expect(catalogFullName(category("أفاتار 11", "Avatr 11"), "en")).toBe("Avatr 11");
  });

  it("finds a category by its address, and by its id for old links", () => {
    const t2 = category("الجيتور T2", "Jetour T2");
    const all = [category("ليوبارد 5", "Leopard 5"), t2];
    expect(findCategory(all, "jetour-t2")).toBe(t2);
    expect(findCategory(all, t2.id)).toBe(t2);
    expect(findCategory(all, "jetour-t9")).toBeUndefined();
  });

  it("sends a link from before the pages had their own address to the right page", () => {
    const t2 = category("الجيتور T2", "Jetour T2");
    const all = [category("ليوبارد 5", "Leopard 5"), t2];
    expect(oldCategoryPath(t2.id, all)).toBe("/products/jetour-t2");
    expect(oldCategoryPath("quick-service", all)).toBe("/products/quick-service");
    // the category was deleted
    expect(oldCategoryPath("00000000-0000-4000-8000-999999999999", all)).toBe("/products");
    // the API did not answer: browsers keep a permanent redirect, so no guess is made
    expect(oldCategoryPath(t2.id, null)).toBeNull();
    expect(oldCategoryPath("quick-service", null)).toBe("/products/quick-service");
  });

  it("knows the cars and product lines by their address without the API, not the price lists", () => {
    expect(knownPage("byd-leopard-5")).toMatchObject({ kind: "car", name: { en: "Leopard 5" }, full: { en: "BYD Leopard 5" } });
    expect(knownPage("tesla")).toMatchObject({ kind: "car", name: { ar: "تسلا" }, full: { ar: "تسلا" } });
    expect(knownPage("wurth")).toMatchObject({ kind: "line", full: { en: "WÜRTH oils, fluids and car care" } });
    expect(knownPage("tint-xpel")).toBeUndefined();
    expect(knownPage("jetour-t9")).toBeUndefined();
  });

  it("offers search engines the cars and product lines, not price lists or near-empty pages", () => {
    expect(catalogFacts(category("الجيتور T2", "Jetour T2"))).toMatchObject({ kind: "car", make: "jetour", body: "suv", indexed: true });
    expect(catalogFacts(category("XPEL", "XPEL"))).toMatchObject({ kind: "prices", home: "/services/window-tinting", indexed: false });
    expect(catalogFacts(category("اكسسوارات تسلا", "Tesla Accessories", { count: 4 })).indexed).toBe(false);
    expect(catalogFacts(category("أفاتار 11", "Avatr 11"))).toMatchObject({ kind: "car", make: null, indexed: true });
    expect(catalogFacts(category("قطع أصلية", "Genuine Parts", { isCar: false }))).toMatchObject({ kind: "line", indexed: true });
  });

  it("puts the same maker's cars first among the related ones, and leaves out services", () => {
    const t2 = category("الجيتور T2", "Jetour T2", { count: 92 });
    const all = [
      t2,
      category("ليوبارد 5", "Leopard 5", { count: 114 }),
      category("تانك 500", "Tank 500", { count: 67 }),
      category("الجيتور T1", "Jetour T1", { count: 16 }),
      category("جيتور G700", "Jetour G700", { count: 64 }),
      category("XPEL", "XPEL", { count: 8 }),
      category("THABT", "THABT", { count: 199, isCar: false }),
    ];
    expect(relatedCars(all, t2).map((c) => catalogSlug(c))).toEqual(["jetour-g700", "jetour-t1", "byd-leopard-5", "gwm-tank-500"]);
    expect(relatedCars(all, t2, 2)).toHaveLength(2);
  });
});
