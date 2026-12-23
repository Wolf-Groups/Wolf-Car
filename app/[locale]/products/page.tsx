import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CatalogView } from "@/features/catalog/catalog-view";
import { permanentRedirect } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { catalogPath, QUICK_SERVICE } from "@/lib/catalog-pages";
import { fetchPublicCatalog, fetchPublicCategories, fetchPublicQuickService, fetchPublicServices } from "@/lib/public-catalog";
import { pageMetadata } from "@/lib/seo";
import { lowestPrice } from "@/lib/services";
import { groupVariants } from "@/lib/variants";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const resolved = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: resolved, namespace: "ProductsPage" });
  return pageMetadata({ locale: resolved, path: "/products", title: t("metaTitle"), description: t("metaDescription") });
}

type Query = Record<string, string | string[] | undefined>;

/** The whole catalogue. Each car model and product line has its own page: [model]/page.tsx. */
export default async function ProductsPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<Query> }) {
  const { locale: raw } = await params;
  const { category: old, ...query } = await searchParams;
  const locale = hasLocale(routing.locales, raw) ? raw : routing.defaultLocale;
  setRequestLocale(locale);
  const t = await getTranslations("ProductsPage");
  const categories = (await fetchPublicCategories()) ?? [];

  // links shared before each model had its own page: ?category=<id>. The rest of the
  // address (utm_source) goes along; an id that is gone leads to every product
  if (old !== undefined) {
    const category = categories.find((c) => c.id === old);
    const pathname = old === QUICK_SERVICE ? `/products/${QUICK_SERVICE}` : category ? catalogPath(category) : "/products";
    permanentRedirect({ href: Object.keys(query).length > 0 ? { pathname, query } : pathname, locale });
  }

  const [services, quickProducts, products] = await Promise.all([fetchPublicServices(), fetchPublicQuickService(), fetchPublicCatalog()]);

  return (
    <CatalogView
      title={t("title")}
      body={t("body")}
      crumbs={[{ name: t("label"), path: "/products" }]}
      categories={categories}
      quickCount={groupVariants(quickProducts ?? []).length}
      products={products}
      packagesFrom={lowestPrice(services?.services ?? [])}
    />
  );
}
