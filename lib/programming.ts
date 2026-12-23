import type { Locale } from "@/i18n/routing";
import type { PublicProduct } from "@/lib/api/types";
import { isAvailable } from "@/lib/stock";
import { foldArabic } from "@/lib/text";

/**
 * The programming price list. The prices are the dashboard's ("Software"
 * category); the names there were typed for the till, so the ones listed here
 * get a clear name in both languages and the cars they are for. A service
 * added later still shows, under the car its name mentions.
 */
export type Make = "leopard" | "jetour" | "tank" | "haval" | "rox" | "icar" | "denza" | "deepal" | "zeekr" | "any";

/** In the order they are listed. */
const MAKES: readonly { id: Make; name: Record<Locale, string>; token: RegExp }[] = [
  { id: "leopard", name: { ar: "ليوبارد BYD", en: "BYD Leopard" }, token: /ليوبارد|leopard/ },
  { id: "jetour", name: { ar: "جيتور", en: "Jetour" }, token: /جيتور|jetour/ },
  { id: "tank", name: { ar: "تانك", en: "GWM Tank" }, token: /تانك|tank/ },
  { id: "haval", name: { ar: "هافال", en: "Haval" }, token: /هافال|haval/ },
  { id: "rox", name: { ar: "روكس", en: "ROX" }, token: /روكس|rox/ },
  { id: "icar", name: { ar: "آي كار V27", en: "iCAR V27" }, token: /اي ?كار|ica(u)?r/ },
  { id: "denza", name: { ar: "دينزا", en: "Denza" }, token: /دينزا|denza|dinza/ },
  { id: "deepal", name: { ar: "ديبال", en: "Deepal" }, token: /ديبال|deepal|dipal/ },
  { id: "zeekr", name: { ar: "زيكر", en: "Zeekr" }, token: /زيكر|zeekr/ },
  { id: "any", name: { ar: "لكل السيارات", en: "Every car" }, token: /^$/ },
];

interface Known {
  /** as the dashboard writes it */
  was: string;
  ar: string;
  en: string;
  /** the catalogue pages (slugs) it is for, when it is not for every car of the make */
  models?: readonly string[];
}

const KNOWN: readonly Known[] = [
  { was: "ليوبارد - تحديث الشاشات", ar: "تحديث الشاشات", en: "Screen software update" },
  { was: "ليوبارد - تحديث VDS", ar: "تحديث النظام بجهاز VDS", en: "System update with VDS" },
  { was: "ليوبارد - تحديث نظام ADAS", ar: "تحديث أنظمة مساعدة السائق ADAS", en: "Driver assistance (ADAS) update" },
  { was: "ليوبارد - تشخيص اعطال", ar: "تشخيص الأعطال", en: "Fault diagnosis" },
  { was: "ليوبارد - تنزيل البرامج", ar: "تنزيل التطبيقات", en: "App installation" },
  { was: "ليوبارد - تنزيلالبرامج على الشاشة العبري", ar: "تنزيل التطبيقات على شاشة الراكب", en: "App installation on the passenger screen" },
  { was: "ليوبارد - رسوم تفعيل ADB", ar: "تفعيل ADB", en: "ADB activation" },
  { was: "ليوبارد - ماستر اكونت", ar: "ماستر أكاونت", en: "Master account" },
  { was: "ليوبارد - الاوامر الصوتية", ar: "الأوامر الصوتية", en: "Voice commands" },
  { was: "ليوبارد - برمجة كارت NFC او مفتاح", ar: "برمجة بطاقة NFC أو مفتاح", en: "NFC card or key programming" },
  { was: "جيتور G700 - رسوم برمجة اشتراك سنوي", ar: "برمجة G700، اشتراك سنوي", en: "G700 programming, one year", models: ["jetour-g700"] },
  { was: "جيتور G700 - رسوم برمجة اشتراك مفتوح", ar: "برمجة G700، اشتراك مفتوح", en: "G700 programming, lifetime", models: ["jetour-g700"] },
  { was: "جيتور T1 And T2 - رسوم برمجة شاشة", ar: "برمجة شاشة T1 و T2", en: "T1 and T2 screen programming", models: ["jetour-t1", "jetour-t2"] },
  {
    was: "جيتور T2 - رسوم برمجة خرائط - شاشة العداد - اشتراك سنوي",
    ar: "خرائط على شاشة العداد في T2، اشتراك سنوي",
    en: "Maps on the T2 instrument screen, one year",
    models: ["jetour-t2"],
  },
  {
    was: "جيتور T2 - رسوم برمجة خرائط - شاشة العداد - اشتراك مفتوح",
    ar: "خرائط على شاشة العداد في T2، اشتراك مفتوح",
    en: "Maps on the T2 instrument screen, lifetime",
    models: ["jetour-t2"],
  },
  { was: "تانك - رسوم برمجة شاشة", ar: "برمجة الشاشة", en: "Screen programming" },
  { was: "تانك - بكج برامج وثيمات", ar: "بكج برامج وثيمات", en: "Apps and themes package" },
  { was: "هافال - A10 سوفت وير", ar: "سوفت وير A10", en: "A10 software" },
  { was: "هافال - الدخول الذكي مع زر نقلالخرائط", ar: "الدخول الذكي مع زر نقل الخرائط", en: "Smart entry with the map-transfer button" },
  { was: "هافال - بكج الدخول الدكي مع A10", ar: "بكج الدخول الذكي مع سوفت وير A10", en: "Smart entry with A10 software" },
  { was: "هافال - بكج برامج وثيمات", ar: "بكج برامج وثيمات", en: "Apps and themes package" },
  { was: "هافال H9 - تنزيل برامج", ar: "تنزيل التطبيقات على H9", en: "App installation on the H9", models: ["haval-h9"] },
  { was: "HAVAL V7 - تنزيل برامج", ar: "تنزيل التطبيقات على V7", en: "App installation on the V7", models: ["haval-v7"] },
  { was: "روكس - تنزيل برامج", ar: "تنزيل التطبيقات", en: "App installation" },
  { was: "اي كار V27 تحديث برمجة", ar: "تحديث البرمجة", en: "Software update" },
  { was: "ZEEKR - تنزيل البرامج وفتح نظام ADB", ar: "تنزيل التطبيقات وفتح ADB", en: "App installation with ADB activation" },
  { was: "ZEEKR - إعداد الماستر اكاونت وتفعيل وتركيب الشريحة", ar: "ماستر أكاونت مع تركيب الشريحة وتفعيلها", en: "Master account with SIM fitting and activation" },
  { was: "تحديث البطارية", ar: "تحديث نظام البطارية", en: "Battery system update" },
  // the same kind of work, kept in the dashboard's "Services" category
  { was: "فحص كمبيوتر السيارة", ar: "فحص كمبيوتر السيارة", en: "Computer diagnosis" },
  { was: "ENGINE CHECK LIGHT DIAGNOSIS & REPAIR", ar: "تشخيص وإصلاح لمبة المحرك", en: "Engine check light diagnosis and repair" },
  { was: "TRACTION CONTROL SYSTEM REPAIR", ar: "إصلاح نظام مانع الانزلاق", en: "Traction control system repair" },
  { was: "RADAR SYSTEM ADAPTATION", ar: "معايرة نظام الرادار", en: "Radar system adaptation" },
  { was: "SAFE MODE DEACTIVATION", ar: "إلغاء الوضع الآمن", en: "Safe mode deactivation" },
  { was: "VEHICLE REPROGRAMMING", ar: "إعادة برمجة السيارة", en: "Vehicle reprogramming" },
];

/** Entries of the till that say nothing to a customer. */
const LEFT_OUT = new Set(["برنامج WOLF BYD", "خدمة WOLF OS"].map(foldArabic));

const BY_NAME = new Map(KNOWN.map((k) => [foldArabic(k.was), k]));
const WOLFOS = /wolf ?os/;

const makeOf = (folded: string): Make => MAKES.find((m) => m.token.test(folded))?.id ?? "any";
export const makeName = (make: Make, locale: Locale): string => MAKES.find((m) => m.id === make)!.name[locale];

export interface ProgrammingItem {
  id: string;
  make: Make;
  name: string;
  price: number;
  models: readonly string[] | null;
}

/** Whether an entry of the "Services" category is programming or diagnosis rather than maintenance. */
export const isProgramming = (product: Pick<PublicProduct, "name">): boolean => /^[a-z&\s]+$/i.test(product.name.trim()) || BY_NAME.has(foldArabic(product.name));

/** The programming services that can be bought now, in the order of their makes, cheapest first; WolfOS is apart (wolfOsPrices). */
export function programmingItems(products: readonly PublicProduct[], locale: Locale): ProgrammingItem[] {
  const items = products.flatMap((p) => {
    const folded = foldArabic(p.name);
    if (p.price === null || !isAvailable(p) || WOLFOS.test(folded) || LEFT_OUT.has(folded)) return [];
    const known = BY_NAME.get(folded);
    return [{ id: p.id, make: makeOf(folded), name: known?.[locale] ?? p.name, price: Number(p.price), models: known?.models ?? null }];
  });
  const order = (make: Make) => MAKES.findIndex((m) => m.id === make);
  return items.sort((a, b) => order(a.make) - order(b.make) || a.price - b.price);
}

export function programmingByMake(items: readonly ProgrammingItem[]): { make: Make; items: ProgrammingItem[] }[] {
  return MAKES.map((m) => ({ make: m.id, items: items.filter((i) => i.make === m.id) })).filter((g) => g.items.length > 0);
}

/** What applies to one car: the make's own services, without the ones for its other models. */
export function programmingFor(items: readonly ProgrammingItem[], make: string | null, slug: string): ProgrammingItem[] {
  return items.filter((i) => i.make !== "any" && i.make === make && (i.models === null || i.models.includes(slug)));
}

export interface WolfOsPrices {
  yearly: number;
  lifetime: number;
}

/** What WolfOS costs through the branches: one price for every car it runs on. Null until both are priced. */
export function wolfOsPrices(products: readonly PublicProduct[]): WolfOsPrices | null {
  const price = (term: RegExp) => {
    const found = products.filter((p) => p.price !== null && isAvailable(p) && WOLFOS.test(foldArabic(p.name)) && term.test(foldArabic(p.name)));
    return found.length ? Math.min(...found.map((p) => Number(p.price))) : null;
  };
  const yearly = price(/1 year/);
  const lifetime = price(/life ?time/);
  return yearly === null || lifetime === null ? null : { yearly, lifetime };
}
