import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { fetchPublicCategories } from "@/lib/public-catalog";
import { languageAlternates } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import { indexedPaths } from "@/lib/site-map";

/**
 * Every public page in both languages. The car models come from the dashboard,
 * so a new one is in the list as soon as it has products. No dates: a page's
 * products change all the time, and a made-up date is worse than none.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = indexedPaths((await fetchPublicCategories()) ?? []);
  return paths.flatMap((path) => routing.locales.map((locale) => ({ url: siteUrl(`/${locale}${path}`), alternates: { languages: languageAlternates(path) } })));
}
