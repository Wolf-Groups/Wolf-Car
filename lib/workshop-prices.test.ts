import { describe, expect, it } from "vitest";
import type { PublicProduct } from "@/lib/api/types";
import fixture from "./__fixtures__/workshop.json";
import { maintenanceByKind, maintenanceItems } from "./maintenance";
import { programmingByMake, programmingFor, programmingItems, wolfOsPrices } from "./programming";

/** The two price lists as the website's API returned them on 2026-12-23. */
const products = (rows: (string | null)[][]): PublicProduct[] =>
  rows.map(([name, price], i) => ({ id: `p${i}`, name: name as string, description: null, categoryId: null, price, imageUrl: "", thumbUrl: "" }));
const software = products(fixture.software);
const services = products(fixture.services);
const programming = [...software, ...services.filter((p) => !/[\u0600-\u06FF]/.test(p.name) || p.name.includes("كمبيوتر"))];

describe("programming price list", () => {
  it("names every service in both languages, with no till spelling left", () => {
    const en = programmingItems(programming, "en");
    expect(en.filter((i) => /[\u0600-\u06FF]/.test(i.name)).map((i) => i.name)).toEqual([]);
    expect(programmingItems(programming, "ar").filter((i) => !/[\u0600-\u06FF]/.test(i.name)).map((i) => i.name)).toEqual([]);
  });

  it("groups by make, cheapest first, with WolfOS apart", () => {
    const groups = programmingByMake(programmingItems(programming, "en"));
    expect(groups.map((g) => [g.make, g.items.length])).toEqual([
      ["leopard", 10],
      ["jetour", 5],
      ["tank", 2],
      ["haval", 6],
      ["rox", 1],
      ["icar", 1],
      ["zeekr", 2],
      ["any", 7],
    ]);
    expect(groups[0].items[0]).toMatchObject({ name: "ADB activation", price: 150 });
    expect(wolfOsPrices(software)).toEqual({ yearly: 500, lifetime: 750 });
    expect(wolfOsPrices([])).toBeNull();
  });

  it("gives a car the services of its make, without those for another model", () => {
    const items = programmingItems(programming, "en");
    expect(programmingFor(items, "jetour", "jetour-g700").map((i) => i.price)).toEqual([500, 750]);
    expect(programmingFor(items, "jetour", "jetour-t2").map((i) => i.price)).toEqual([350, 500, 750]);
    expect(programmingFor(items, "lynk", "lynk-co-900")).toEqual([]);
    expect(programmingFor(items, null, "avatr-11")).toEqual([]);
  });

  it("still lists a service it has never seen, under the car it names", () => {
    const [item] = programmingItems(products([["جيتور T9 - برمجة جديدة", "100.00"]]), "ar");
    expect(item).toMatchObject({ make: "jetour", name: "جيتور T9 - برمجة جديدة", price: 100 });
  });
});

describe("maintenance price list", () => {
  it("names every service in both languages and leaves out programming and call-out fees", () => {
    const en = maintenanceItems(services, "en");
    expect(en.filter((i) => /[\u0600-\u06FF]/.test(i.name)).map((i) => i.name)).toEqual([]);
    expect(en).toHaveLength(23);
    expect(maintenanceByKind(en).map((g) => [g.kind, g.items.length])).toEqual([
      ["oils", 8],
      ["brakes", 8],
      ["engine", 6],
      ["checks", 1],
    ]);
    expect(maintenanceItems(services, "ar")[0]).toMatchObject({ name: "تغيير زيت المحرك والفلتر", price: 49 });
  });
});
