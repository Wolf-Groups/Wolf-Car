import type { Locale } from "@/i18n/routing";
import type { PublicProduct } from "@/lib/api/types";
import { isProgramming } from "@/lib/programming";
import { isAvailable } from "@/lib/stock";
import { foldArabic } from "@/lib/text";

/**
 * The workshop's price list ("Services" category of the dashboard), with the
 * names a customer can follow in both languages. Call-out fees are left out:
 * the website says the home service fee depends on the area.
 */
export type MaintenanceKind = "oils" | "brakes" | "engine" | "checks" | "other";

const KINDS: readonly MaintenanceKind[] = ["oils", "brakes", "engine", "checks", "other"];

/** [as the dashboard writes it, kind, Arabic, English] */
const KNOWN: readonly (readonly [string, MaintenanceKind, string, string])[] = [
  ["تبديل زيت وفلتر", "oils", "تغيير زيت المحرك والفلتر", "Engine oil and filter change"],
  ["تبدل زيت الجير سعة 4 سلندر", "oils", "تغيير زيت الجير، 4 سلندر", "Gearbox oil change, 4 cylinders"],
  ["تبدل زيت الجير سعة 6 سلندر", "oils", "تغيير زيت الجير، 6 سلندر", "Gearbox oil change, 6 cylinders"],
  ["تبديل زيت الدبل", "oils", "تغيير زيت الدبل", "Transfer case oil change"],
  ["تبديل زيت الدفرنشل الامامي", "oils", "تغيير زيت الدفرنشل الأمامي", "Front differential oil change"],
  ["تبديل زيت الدفرنشل الخلفي", "oils", "تغيير زيت الدفرنشل الخلفي", "Rear differential oil change"],
  ["خدمة تبديل زيت البريك", "oils", "تغيير زيت البريك", "Brake fluid change"],
  ["تبديل مياه الراديتر", "oils", "تغيير ماء الراديتر", "Coolant change"],
  ["تبديل سفايف", "brakes", "تبديل السفايف", "Brake pad replacement"],
  ["تبديل جنبينات عدد 4", "brakes", "تبديل 4 جنبينات", "Replacing 4 shock absorbers"],
  ["تبديل مقص سفلي عدد 2", "brakes", "تبديل مقصين سفليين", "Replacing 2 lower control arms"],
  ["تبديل مقص علوي عدد 2", "brakes", "تبديل مقصين علويين", "Replacing 2 upper control arms"],
  ["تبديل هب بيرنج للواحد", "brakes", "تبديل هب بيرنج، للواحد", "Hub bearing replacement, each"],
  ["تبديل اكسل امامي او خلفي للواحد", "brakes", "تبديل أكسل أمامي أو خلفي، للواحد", "Front or rear axle shaft replacement, each"],
  ["تركيب سبيسرات", "brakes", "تركيب سبيسرات", "Fitting wheel spacers"],
  ["تصليح رينغات سيارة - قطعة واحدة", "brakes", "تصليح رنج واحد", "Rim repair, each"],
  ["خدمة تبديل بواجي", "engine", "تبديل البواجي", "Spark plug replacement"],
  ["تبديل كراسي الماكينة", "engine", "تبديل كراسي المكينة", "Engine mount replacement"],
  ["تبديل كرسي الجير", "engine", "تبديل كرسي الجير", "Gearbox mount replacement"],
  ["تبديل كراسي الدفريشن", "engine", "تبديل كراسي الدفرنشل", "Differential mount replacement"],
  ["تبديل الراديتر", "engine", "تبديل الراديتر", "Radiator replacement"],
  ["صيانه تسريب زيت الكارتير", "engine", "إصلاح تسريب زيت الكارتير", "Oil pan leak repair"],
  ["فحص غاز المكيف", "checks", "فحص غاز المكيف", "Air conditioning gas check"],
];

const BY_NAME = new Map(KNOWN.map(([was, kind, ar, en]) => [foldArabic(was), { kind, ar, en }]));
const CALL_OUT_FEE = /رسوم الانتقال|المتنقله/;

export interface MaintenanceItem {
  id: string;
  kind: MaintenanceKind;
  name: string;
  price: number;
}

export function maintenanceItems(products: readonly PublicProduct[], locale: Locale): MaintenanceItem[] {
  return products
    .flatMap((p) => {
      const folded = foldArabic(p.name);
      if (p.price === null || !isAvailable(p) || CALL_OUT_FEE.test(folded) || isProgramming(p)) return [];
      const known = BY_NAME.get(folded);
      return [{ id: p.id, kind: known?.kind ?? ("other" as const), name: known?.[locale] ?? p.name, price: Number(p.price) }];
    })
    .sort((a, b) => a.price - b.price);
}

export function maintenanceByKind(items: readonly MaintenanceItem[]): { kind: MaintenanceKind; items: MaintenanceItem[] }[] {
  return KINDS.map((kind) => ({ kind, items: items.filter((i) => i.kind === kind) })).filter((g) => g.items.length > 0);
}
