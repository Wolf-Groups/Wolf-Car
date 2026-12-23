import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { BranchActions } from "@/components/BranchActions";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Wrap } from "@/components/Button";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { PageBanner } from "@/components/PageBanner";
import { SubpageHeader } from "@/components/SubpageHeader";
import { ServiceCards } from "@/features/services-site/service-cards";
import { ServicePrices } from "@/features/services-site/service-prices-section";
import { serviceOffers } from "@/features/services-site/offers";
import { TextSections } from "@/features/services-site/text-sections";
import { type Locale, routing } from "@/i18n/routing";
import { serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { PAGE_SHARE_IMAGES } from "@/lib/share-images";
import { fillCopy, loadServicePageData } from "@/lib/service-page-data";
import { getServicePage, isServicePage, SERVICE_FACTS, servicePath, type ServicePageId } from "@/lib/service-pages";

type Params = Promise<{ locale: string; service: string }>;

async function read(params: Params): Promise<{ locale: Locale; id: ServicePageId }> {
  const { locale: raw, service } = await params;
  if (!isServicePage(service)) notFound();
  return { locale: hasLocale(routing.locales, raw) ? raw : routing.defaultLocale, id: service };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, id } = await read(params);
  const copy = getServicePage(locale, id);
  const { metaDescription } = fillCopy(copy, (await loadServicePageData(locale)).figures);
  return pageMetadata({ locale, path: servicePath(id), title: copy.metaTitle, description: metaDescription, image: PAGE_SHARE_IMAGES[servicePath(id)] });
}

/** One service: what it is and costs in the first lines, then the price list, how it is done and the questions people ask. */
export default async function ServicePage({ params }: { params: Params }) {
  const { locale, id } = await read(params);
  setRequestLocale(locale);
  const t = await getTranslations("ServicePages");
  const copy = getServicePage(locale, id);
  const facts = SERVICE_FACTS[id];
  const data = await loadServicePageData(locale);
  const { lead, metaDescription, faqs } = fillCopy(copy, data.figures);

  return (
    <>
      <SubpageHeader />
      <main id="main" className="bg-sand pt-5 pb-24 lg:pt-7">
        <Wrap>
          <Breadcrumbs
            crumbs={[
              { name: t("hub"), path: "/services" },
              { name: copy.name, path: servicePath(id) },
            ]}
          />
          <PageBanner label={t("label")} title={copy.title} body={lead} image={facts.image} photo={facts.photo} alt={copy.imageAlt}>
            <BranchActions branches={facts.branches} message={t("message", { topic: copy.topic })} />
          </PageBanner>

          <div className="grid gap-12">
            <ServicePrices id={id} data={data} locale={locale} />
            <TextSections sections={copy.sections} />
            <section aria-labelledby="service-faq" className="max-w-[860px]">
              <h2 id="service-faq" className="mb-2 text-[clamp(21px,4.6vw,28px)] leading-[1.35] font-extrabold">
                {t("faqTitle")}
              </h2>
              <FaqList faqs={faqs} />
            </section>
            <section aria-labelledby="other-services">
              <h2 id="other-services" className="mb-4 text-[clamp(21px,4.6vw,28px)] leading-[1.35] font-extrabold">
                {t("otherTitle")}
              </h2>
              <ServiceCards locale={locale} except={id} />
            </section>
          </div>
        </Wrap>
        <JsonLd
          nodes={[
            serviceSchema({ locale, path: servicePath(id), name: copy.title, description: metaDescription, branches: facts.branches, offers: serviceOffers(id, data, locale) }),
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
