import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BranchActions } from "@/components/BranchActions";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Wrap } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { PageBanner } from "@/components/PageBanner";
import { SubpageHeader } from "@/components/SubpageHeader";
import { ServiceCards } from "@/features/services-site/service-cards";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const resolved = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: resolved, namespace: "ServicePages" });
  return pageMetadata({ locale: resolved, path: "/services", title: t("hubMetaTitle"), description: t("hubMetaDescription") });
}

/** Every service, each a way to its own page. */
export default async function ServicesPage({ params }: { params: Params }) {
  const { locale: raw } = await params;
  const locale = hasLocale(routing.locales, raw) ? raw : routing.defaultLocale;
  setRequestLocale(locale);
  const t = await getTranslations("ServicePages");

  return (
    <>
      <SubpageHeader />
      <main id="main" className="bg-sand pt-5 pb-24 lg:pt-7">
        <Wrap>
          <Breadcrumbs crumbs={[{ name: t("hub"), path: "/services" }]} />
          <PageBanner label={t("hub")} title={t("hubTitle")} body={t("hubBody")} image="/assets/van-rtl-45.webp" photo={false} alt="">
            <BranchActions branches={["binomran", "gharrafa"]} message="" />
          </PageBanner>
          <ServiceCards locale={locale} />
        </Wrap>
      </main>
      <Footer />
    </>
  );
}
