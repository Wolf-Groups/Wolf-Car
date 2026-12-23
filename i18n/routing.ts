import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ar", "en"],
  defaultLocale: "ar",
  localePrefix: "always",
  // every visitor starts in Arabic, whatever their device's language; the
  // header's language switch takes them to /en
  localeDetection: false,
  // each page names its other language itself (lib/seo.ts); the header next-intl
  // sends would point the default at an address that only redirects
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
