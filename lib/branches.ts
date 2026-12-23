import type { Locale } from "@/i18n/routing";

export type BranchId = "binomran" | "gharrafa";

export interface Branch {
  id: BranchId;
  /** the branch's own page: /branches/<slug> */
  slug: string;
  name: string;
  /** short form without the "branch" prefix, for compact UI like booking pills */
  short: string;
  area: string;
  tel: string;
  wa: string;
  maps: string;
  /** Google Maps embed for the branch card (plus code, so no API key is needed) */
  mapEmbed: string;
  mapTitle: string;
  /** its Google Maps listing, the one with the reviews */
  listing: string;
  lat: number;
  lng: number;
}

/** What is the same in both languages. The listing numbers and coordinates are Google's own (read 2026-12-23). */
const PLACES: Record<BranchId, Pick<Branch, "slug" | "listing" | "lat" | "lng">> = {
  binomran: { slug: "bin-omran", listing: "https://www.google.com/maps?cid=5849113128412707742", lat: 25.3152566, lng: 51.4949598 },
  gharrafa: { slug: "al-gharrafa", listing: "https://www.google.com/maps?cid=3052073004761579925", lat: 25.326971, lng: 51.4645535 },
};

const embed = (plusCode: string, lang: Locale) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(`${plusCode} Doha`)}&hl=${lang}&z=16&output=embed`;

/** Confirmed 2026-09-17. The old Bin Omran number 71009848 is dead — do not use. */
const BRANCHES: Record<Locale, Record<BranchId, Omit<Branch, keyof (typeof PLACES)[BranchId]>>> = {
  ar: {
    binomran: {
      id: "binomran",
      name: "فرع بن عمران",
      short: "بن عمران",
      area: "بن عمران، الدوحة",
      tel: "+97471008939",
      wa: "97471008939",
      maps: "https://www.google.com/maps/search/?api=1&query=8F8V%2B4X%20Doha",
      mapEmbed: embed("8F8V+4X", "ar"),
      mapTitle: "موقع فرع بن عمران على الخريطة",
    },
    gharrafa: {
      id: "gharrafa",
      name: "فرع الغرافة",
      short: "الغرافة",
      area: "سوق الغرافة، الريان",
      tel: "+97471007113",
      wa: "97471007113",
      maps: "https://www.google.com/maps/search/?api=1&query=8FG7%2BRR%20Doha",
      mapEmbed: embed("8FG7+RR", "ar"),
      mapTitle: "موقع فرع الغرافة على الخريطة",
    },
  },
  en: {
    binomran: {
      id: "binomran",
      name: "Bin Omran Branch",
      short: "Bin Omran",
      area: "Bin Omran, Doha",
      tel: "+97471008939",
      wa: "97471008939",
      maps: "https://www.google.com/maps/search/?api=1&query=8F8V%2B4X%20Doha",
      mapEmbed: embed("8F8V+4X", "en"),
      mapTitle: "Map of the Bin Omran branch",
    },
    gharrafa: {
      id: "gharrafa",
      name: "Al Gharrafa Branch",
      short: "Al Gharrafa",
      area: "Al Gharrafa Souq, Al Rayyan",
      tel: "+97471007113",
      wa: "97471007113",
      maps: "https://www.google.com/maps/search/?api=1&query=8FG7%2BRR%20Doha",
      mapEmbed: embed("8FG7+RR", "en"),
      mapTitle: "Map of the Al Gharrafa branch",
    },
  },
};

const HOURS: Record<Locale, string> = {
  ar: "السبت إلى الخميس 10 ص – 11 م · الجمعة 4 م – 11 م",
  en: "Sat–Thu 10 AM – 11 PM · Fri 4 PM – 11 PM",
};

const GREETING: Record<Locale, string> = {
  ar: "السلام عليكم، تواصلت معكم من الموقع",
  en: "Hello, I'm contacting you from the website",
};

export function getBranches(locale: Locale): Record<BranchId, Branch> {
  const b = BRANCHES[locale];
  return { binomran: { ...b.binomran, ...PLACES.binomran }, gharrafa: { ...b.gharrafa, ...PLACES.gharrafa } };
}

export function getBranchList(locale: Locale): Branch[] {
  const b = getBranches(locale);
  return [b.binomran, b.gharrafa];
}

/** Each branch's numbers, the same in both languages (to tell which branch a link leads to). */
export const BRANCH_CONTACTS: Pick<Branch, "id" | "tel" | "wa">[] = Object.values(BRANCHES.en).map(({ id, tel, wa }) => ({ id, tel, wa }));

export function getHours(locale: Locale): string {
  return HOURS[locale];
}

/**
 * Builds a wa.me link. The message MUST go through encodeURIComponent —
 * the old live site skipped it and every "&" in a package name silently
 * truncated the message.
 */
export function waLink(locale: Locale, branch: BranchId, message?: string): string {
  const greeting = GREETING[locale];
  const text = message ? `${greeting}. ${message}` : greeting;
  return `https://wa.me/${BRANCHES[locale][branch].wa}?text=${encodeURIComponent(text)}`;
}

/** "+97471008939" → "7100 8939" */
export function prettyTel(tel: string): string {
  const local = tel.replace("+974", "");
  return `${local.slice(0, 4)} ${local.slice(4)}`;
}

export function telLink(locale: Locale, branch: BranchId): string {
  return `tel:${BRANCHES[locale][branch].tel}`;
}

export function bookingMessage(locale: Locale, branch: BranchId, service: string, where: string): string {
  const b = BRANCHES[locale][branch];
  return locale === "ar"
    ? `أرغب في حجز موعد: ${service}، ${where} (${b.name}).`
    : `I'd like to book an appointment: ${service}, ${where} (${b.name}).`;
}
