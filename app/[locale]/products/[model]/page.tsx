import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { cache } from "react";
import { JsonLd } from "@/components/JsonLd";
import { CatalogView } from "@/features/catalog/catalog-view";
import { ModelGuide } from "@/features/catalog/model-guide";
import { permanentRedirect } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { catalogFacts, catalogFullName, catalogName, catalogPath, catalogSlug, findCategory, knownPage, QUICK_SERVICE } from "@/lib/catalog-pages";
import { formatAmount } from "@/lib/format";
import { partGroups, pricedItems, priceRange } from "@/lib/part-types";
import { fetchPublicCatalog, fetchPublicCategories, fetchPublicQuickService, fetchPublicServices } from "@/lib/public-catalog";
import { collectionSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { carShareImage } from "@/lib/share-images";
import { lowestPrice } from "@/lib/services";
import { groupVariants } from "@/lib/variants";

type Params = Promise<{ locale: string; model: string }>;

const localeOf = (raw: string): Locale => (hasLocale(routing.locales, raw) ? raw : routing.defaultLocale);

/** What the page and its metadata both need, read once per request. */
const load = cache(async (locale: Locale, rawSlug: string) => {
  const slug = decodeURIComponent(rawSlug).toLowerCase();
  const categories = await fetchPublicCategories();
  const quick = slug === QUICK_SERVICE;
  const category = quick ? undefined : findCategory(categories ?? [], slug);
  // with the API down nothing can be told from a mistyped address: the page says so itself
  if (!quick && !category && categories !== null) notFound();
  const products = quick ? await fetchPublicQuickService() : category ? await fetchPublicCatalog(category.id) : null;

  const t = await getTranslations({ locale, namespace: "CarPage" });
  const facts = category ? catalogFacts(category) : null;
  // the API is down for a moment: a page we know keeps its name, and its place in the search results
  const offline = categories === null ? knownPage(slug) : undefined;
  const items = pricedItems(products ?? []);
  const range = priceRange(items);
  const min = range && formatAmount(range.min, locale);
  const car = (facts ?? offline)?.kind === "car";
  const name = quick
    ? t("quickTitle")
    : category
      ? catalogName(category, locale)
      : offline
        ? offline.name[locale]
        : (await getTranslations({ locale, namespace: "ProductsPage" }))("title");
  const full = category ? catalogFullName(category, locale) : (offline?.full[locale] ?? name);
  // three kinds of part, as they read inside a sentence
  const kinds = car
    ? partGroups(products ?? [])
        .filter((g) => g.type !== "other")
        .slice(0, 3)
        .map((g) => t(`types.${g.type}`).toLocaleLowerCase(locale))
        .join(t("kindsSeparator"))
    : "";
  // as many as there are cards on the page
  const count = groupVariants(products ?? []).length;

  const title = car ? t("title", { car: name }) : quick ? name : full;
  const description = quick
    ? t("quickMetaDescription")
    : car
      ? min && kinds
        ? t("metaDescription", { count, car: name, min, kinds })
        : t("metaPlain", { car: name })
      : min
        ? t("lineMetaDescription", { count, name: full, min })
        : t("lineMetaPlain", { name: full });
  const body = min ? t(car ? "body" : "lineBody", { count, min }) : t(car ? "metaPlain" : "lineMetaPlain", { car: name, name: full });

  return {
    categories: categories ?? [],
    category,
    quick,
    facts,
    products,
    items,
    range,
    name,
    full,
    title,
    description,
    body,
    metaTitle: quick ? t("quickMetaTitle") : car ? t("metaTitle", { car: name }) : t("lineMetaTitle", { name: full }),
    path: category ? catalogPath(category) : `/products/${slug}`,
    indexed: quick || offline !== undefined || (facts?.indexed ?? false),
  };
});

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: raw, model } = await params;
  const locale = localeOf(raw);
  const page = await load(locale, model);
  const image = page.category && carShareImage(catalogSlug(page.category), page.full);
  return pageMetadata({ locale, path: page.path, title: page.metaTitle, description: page.description, image, index: page.indexed });
}

/** One car model or product line: its products, then its price list, its services and its questions. */
export default async function ModelPage({ params, searchParams }: { params: Params; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { locale: raw, model } = await params;
  const locale = localeOf(raw);
  setRequestLocale(locale);
  const page = await load(locale, model);
  // one address per page: an id, or capitals, leads to it, with the rest of the address (utm_source)
  if (page.category && page.path !== `/products/${model}`) {
    const query = await searchParams;
    permanentRedirect({ href: Object.keys(query).length > 0 ? { pathname: page.path, query } : page.path, locale });
  }

  const t = await getTranslations("ProductsPage");
  const guide = await getTranslations("CarPage");
  const [services, quickProducts] = await Promise.all([fetchPublicServices(), page.quick ? page.products : fetchPublicQuickService()]);

  return (
    <CatalogView
      title={page.title}
      body={page.body}
      crumbs={[
        { name: t("label"), path: "/products" },
        { name: page.name, path: page.path },
      ]}
      categories={page.categories}
      selected={page.category}
      quick={page.quick}
      quickCount={groupVariants(quickProducts ?? []).length}
      products={page.products}
      packagesFrom={lowestPrice(services?.services ?? [])}
      jump={page.items.length > 0 ? { href: "#price-list", label: guide("jump") } : undefined}
    >
      {page.products !== null && page.items.length > 0 && (
        <ModelGuide
          locale={locale}
          name={page.name}
          category={page.category}
          categories={page.categories}
          products={page.products}
          items={page.items}
          services={services}
        />
      )}
      {page.indexed && page.items.length > 0 && (
        <JsonLd
          nodes={[
            collectionSchema({
              locale,
              path: page.path,
              name: page.title,
              description: page.description,
              image: page.category?.imageUrl ?? null,
              car: page.category && page.facts?.kind === "car" ? catalogFullName(page.category, "en") : null,
              items: page.items,
            }),
          ]}
        />
      )}
    </CatalogView>
  );
}
