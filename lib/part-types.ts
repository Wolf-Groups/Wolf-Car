import type { PublicProduct } from "@/lib/api/types";
import { isAvailable } from "@/lib/stock";
import { foldArabic } from "@/lib/text";
import { groupVariants, type ProductGroup } from "@/lib/variants";

/**
 * What a part is, read from its Arabic name, so a car's page can list its
 * prices by kind ("Spoilers", "Brakes") instead of in one long run: Odoo keeps
 * no such field. The first rule that matches wins, so the order matters, and a
 * name no rule knows is listed under "other". Names are compared after
 * foldArabic(), which is why the rules have no hamza, teh marbuta or alef maqsura.
 */
const RULES = [
  ["chassis", /شاصي/],
  ["tailgate", /فتح.*دبه|قفل باب الدبه/],
  ["softClose", /شفط|شفاط/],
  ["service", /فلتر|زيت|بوجي|بواجي|شمع(ه|ات) (ال)?اشعال|مبرد|تسرب|حشيه|جوان|خراطيم|مساح(ات|ه) (زجاج|صغير|كبير)|تبريد|كمبروسر/],
  ["brakes", /فرامل|سفايف|فحمات|بريك|هوب|روتور|ديسك|كليبر/],
  ["roof", /حامل سقف|عرش|خيمه|مجرفه/],
  ["steps", /دواسات|عتب|سلم جانبي/],
  ["cabin", /معطر|ساعه/],
  ["electronics", /داش ?كام|كامير|كمير|كاربلاي|hdmi|usb|اوتوبايلوت|ثروتل|شاحن شاومي|للراكب|تنزيل برامج|سماعه$|حامل هاتف/],
  ["screens", /(فريم|اطار) شاش|حمايه (ال)?شاش/],
  ["lights", /اضاء|كشاف|مصباح|مصابيح|(^|\s)(ال)?ليت(\s|$)|ضوء|اضواء|عاكس/],
  ["badges", /شعار|لوجو|لوغو|احرف|sticker|ملصق (?!nfc)|بلاك اديشن|لوح(ه|ات) (ال)?ارقام/],
  ["keys", /مفتاح (ليوبارد|رقمي|ديجيتال)|كفر (بورده )?(ال)?مفتاح|غطاء المفتاح|nfc|u-sim/],
  ["shades", /شمسي|ستار|حاجب شمس|حمايه نوافذ|اطار (حمايه )?(ال)?نوافذ/],
  ["storage", /تخزي|درج|صندوق|جيب|جيوب|مناديل|نظار|مهملات|حقايب|حقيبه|ثلاج|تلاج|طاول/],
  ["screens", /شاش/],
  ["console", /(^|\s)ل?(ال)?ربل|(^|\s)ربر|كونس|كنسول|كانسول|اكواب|كب هولدر|سيليكون|سيلكون/],
  ["spoilers", /جناح/],
  ["fenders", /رفرف|رفارف|نساف|زعان/],
  ["bumpers", /صدام|شبك|هيكل|واجه|خياشيم|بانه|بودي|موجه الهواء|غطاء المحرك/],
  ["covers", /مراي|بترول|خزان الوقود|مفصلات|مقبض الب|مقبض باب|مقابض (ال)?ابواب|المقابض|مسكات/],
  ["wheels", /سبيسر|براغي|رينج|جنوط|بلف|بيريللي|اطار|اسبير|تاير|فلنج/],
  ["seats", /كراسي|كرسي|مقاعد|مقعد|ارضي|فرش|وساد|مخده|مسند|حزام/],
  ["cabin", /جير|سكان|طاره|ازرار|دعسات|ساعه|ديكور|مقبض|مقابض|مكيف|تكييف|تهويه|داش بورد|تابلوه|دواسه|معطر|باب|ابواب|obd|كابل|كوابل|ناقل الحركه/],
] as const satisfies readonly (readonly [string, RegExp])[];

export type PartType = (typeof RULES)[number][0] | "other";

export function partType(name: string): PartType {
  const folded = foldArabic(name);
  return RULES.find(([, rule]) => rule.test(folded))?.[0] ?? "other";
}

/** The car a part's name opens or ends with, as the dashboard writes it, slips included ("يوبارد 5 – …"). */
const CAR = "(?:ال)?(?:ل?ي?يوبارد|جيتور|تانك|هافال|روكس(?: اداماس)?|لينك|(?:اي|آي) ?كار|دينزا|شاومي|اومي|تي?سلا|gwm|byd|haval|leopard|jetour|tank|rox(?: adamas)?|lyk|icar|denza|xiaomi|tesla)";
const CAR_FIRST = new RegExp(`^${CAR}[\\w\\s./]*$`, "i");

/**
 * A part's name without the car, for a list where the car is already in the
 * heading: "جيتور T2 - جناح خلفي" → "جناح خلفي", "صدام أمامي - ليوبارد 8" → "صدام أمامي".
 */
export function partTitle(name: string): string {
  const parts = name
    .replace(/[\u200e\u200f\u202a-\u202e]/g, "")
    .split(/\s*[-–—]+\s*(?=\D)|\s+[-–—]+\s*/)
    .map((p) => p.trim())
    .filter(Boolean);
  const kept = parts.filter((p) => !CAR_FIRST.test(foldArabic(p)));
  return (kept.length ? kept : parts).join(" - ").replace(/\s+/g, " ");
}

/** One product for a price list: its colours folded together, at the lowest of their prices. */
export interface PricedItem {
  key: string;
  title: string;
  price: number;
}

export interface PartGroup {
  type: PartType;
  /** cheapest first */
  items: PricedItem[];
  /** the lowest price in the group */
  from: number;
}

/**
 * What can be bought now, with a price: a price list, not the stock. Cheapest
 * first. The dashboard sometimes holds one part twice; the same name at the
 * same price is listed once.
 */
export function pricedItems(products: readonly PublicProduct[]): PricedItem[] {
  const seen = new Set<string>();
  return groupVariants(products.filter((p) => p.price !== null && isAvailable(p)))
    .map((g: ProductGroup<PublicProduct>) => ({ key: g.key, title: g.title, price: Math.min(...g.variants.map((v) => Number(v.price))) }))
    .filter((item) => {
      const id = `${foldArabic(item.title)}|${item.price}`;
      return !seen.has(id) && Boolean(seen.add(id));
    })
    .sort((a, b) => a.price - b.price);
}

/** A car's price list by kind of part: the fullest kinds first, "other" last. */
export function partGroups(products: readonly PublicProduct[]): PartGroup[] {
  const groups = new Map<PartType, PricedItem[]>();
  for (const item of pricedItems(products)) {
    const type = partType(item.title);
    groups.set(type, [...(groups.get(type) ?? []), item]);
  }
  return [...groups]
    .map(([type, items]) => ({ type, items, from: items[0].price }))
    .sort((a, b) => Number(a.type === "other") - Number(b.type === "other") || b.items.length - a.items.length);
}

/** The lowest and highest price in a list; null when it is empty. */
export function priceRange(items: readonly PricedItem[]): { min: number; max: number } | null {
  return items.length ? { min: Math.min(...items.map((i) => i.price)), max: Math.max(...items.map((i) => i.price)) } : null;
}
