import { describe, expect, it } from "vitest";
import type { PublicProduct } from "@/lib/api/types";
import { partGroups, partTitle, partType, pricedItems, priceRange } from "./part-types";

describe("partType", () => {
  // names as the dashboard has them
  it.each([
    ["جيتور T2 - جناح خلفي رياضي", "spoilers"],
    ["ليوبارد 5 - رفارف خارجية مع ديكور للأبواب (10 قطع)", "fenders"],
    ["G700 جيتور - شبك امامي", "bumpers"],
    ["ملحقات الصدام الأمامي – مصباح الزاوية الأيسر", "lights"],
    ["اضاءة لوجو اسفل الابواب", "lights"],
    ["دواسات جانبية كهربائية متحركة", "steps"],
    ["ربلة تخزين العبري (أسود)", "storage"],
    ["ربلة الجير (بني)", "console"],
    ["كاربلاي روكس", "electronics"], // holds "ربل", and is no mat
    ["داش كام 8.2 انش ليوبارد 5", "electronics"],
    ["فريم شاشه صوبين مع طاوله 5", "screens"],
    ["مجموعة حماية الشاشات 3في1", "screens"],
    ["ستارة سقف بانوراما", "shades"],
    ["ارضيات (أسود)", "seats"],
    ["سفايف الأمامية (كبير)", "brakes"],
    ["فلتر زيت المحرك", "service"],
    ["نظام شفط للأبواب", "softClose"],
    ["جهاز فتح الدبه بالريموت", "tailgate"],
    ["طقم تدعيم الشاصي (9 قطع)", "chassis"],
    ["كفر المفتاح بدون براغي 5", "keys"],
    ["احرف ليوبارد 5 (لامع)", "badges"],
    ["إطار لوحة الارقام", "badges"], // a plate frame, not a tyre
    ["غطاء الإطار الاحتياطي (أسود)", "wheels"],
    ["كفرات المرايا", "covers"],
    ["عرشات وهوكات", "roof"],
    ["دواسات عتب ثابت مع لوجو", "steps"],
    ["معطر سياره لوجو (أسود)", "cabin"],
    ["ميني كفر", "other"],
  ])("%s → %s", (name, type) => {
    expect(partType(name)).toBe(type);
  });
});

describe("partTitle", () => {
  it.each([
    ["جيتور T2 - جناح خلفي رياضي", "جناح خلفي رياضي"],
    ["ليوبارد 5 – شعار خلفي بإضاءة LED", "شعار خلفي بإضاءة LED"],
    ["يوبارد 5 – مصباح الضباب الأمامي الأيسر", "مصباح الضباب الأمامي الأيسر"],
    ["ليوبارد- فريم شاشه 8", "فريم شاشه 8"],
    ["جيتور T2 --كشاف امامي كبير", "كشاف امامي كبير"],
    ["صدام أمامي - ليوبارد 8", "صدام أمامي"],
    ["روكس أداماس – غطاء خزان الوقود", "غطاء خزان الوقود"],
    ["ليوبارد 8 – ملحقات الصدام الأمامي – قطعة ديكور", "ملحقات الصدام الأمامي - قطعة ديكور"],
    ["ليوبارد - كفر سيليكون قبضة الجير 5 / 8", "كفر سيليكون قبضة الجير 5 / 8"],
    ["LEOPARD 5 - STICKER", "STICKER"],
    ["زيت تروس EHSF-2LV", "زيت تروس EHSF-2LV"],
    // nothing but the car: better the whole name than none
    ["ليوبارد 5", "ليوبارد 5"],
  ])("%s → %s", (name, title) => {
    expect(partTitle(name)).toBe(title);
  });
});

const product = (id: string, name: string, price: string | null, extra: Partial<PublicProduct> = {}): PublicProduct => ({
  id,
  name,
  description: null,
  categoryId: null,
  price,
  imageUrl: "",
  thumbUrl: "",
  ...extra,
});

describe("price lists", () => {
  const products = [
    product("1", "جناح كبير", "999.00"),
    product("2", "جناح صغير", "499.00"),
    product("3", "سفايف الأمامية", "350.00"),
    product("4", "سفايف خلفية", null), // no price yet
    product("5", "ديسكات الفرامل", "800.00", { available: false }), // out of stock
    product("6", "ارضيات (أسود)", "299.00", { groupId: "mats", variantLabel: "أسود" }),
    product("7", "ارضيات (بيج)", "279.00", { groupId: "mats", variantLabel: "بيج" }),
    product("8", "ميني كفر", "25.00"),
    product("9", "ميني كفر", "25.00"), // entered twice in the dashboard
  ];

  it("lists what can be bought, colours folded together, cheapest first", () => {
    expect(pricedItems(products)).toEqual([
      { key: "p:8", title: "ميني كفر", price: 25 },
      { key: "g:mats", title: "ارضيات", price: 279 },
      { key: "p:3", title: "سفايف الأمامية", price: 350 },
      { key: "p:2", title: "جناح صغير", price: 499 },
      { key: "p:1", title: "جناح كبير", price: 999 },
    ]);
    expect(priceRange(pricedItems(products))).toEqual({ min: 25, max: 999 });
    expect(priceRange([])).toBeNull();
  });

  it("groups by kind, the fullest first and the unknown last", () => {
    expect(partGroups(products).map((g) => [g.type, g.items.length, g.from])).toEqual([
      ["spoilers", 2, 499],
      ["seats", 1, 279],
      ["brakes", 1, 350],
      ["other", 1, 25],
    ]);
  });
});
