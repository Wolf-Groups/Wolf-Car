import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";

const SITE_NAME: Record<Locale, string> = { ar: "وولف كار لخدمات السيارات", en: "Wolf Car Auto Services" };

/** The picture a shared link shows when the page has none of its own (1200×630). */
const SHARE_IMAGE = { url: "/assets/share/wolf-car.jpg", alt: "Wolf Car" };

export interface ShareImage {
  /** 1200×630, in public/assets/share */
  url: string;
  alt: string;
}

export interface PageMeta {
  locale: Locale;
  /** the address without the language: "" for the home page, "/products/jetour-t2" */
  path: string;
  title: string;
  description?: string;
  image?: ShareImage;
  /** false: open to visitors but left out of search results, for a page that repeats another */
  index?: boolean;
}

/** The page in each language, plus the one for everyone else: visitors start in Arabic. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(routing.locales.map((l) => [l, siteUrl(`/${l}${path}`)])),
    "x-default": siteUrl(`/${routing.defaultLocale}${path}`),
  };
}

/** Everything a public page tells search engines and link previews about itself. */
export function pageMetadata({ locale, path, title, description, image = SHARE_IMAGE, index = true }: PageMeta): Metadata {
  const url = siteUrl(`/${locale}${path}`);
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    ...(!index && { robots: { index: false, follow: true } }),
    openGraph: {
      type: "website",
      siteName: SITE_NAME[locale],
      locale: locale === "ar" ? "ar_QA" : "en_QA",
      title,
      description,
      url,
      images: [{ url: siteUrl(image.url), width: 1200, height: 630, alt: image.alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [siteUrl(image.url)] },
  };
}
