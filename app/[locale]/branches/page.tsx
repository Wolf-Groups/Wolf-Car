import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Branches } from "@/components/Branches";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Wrap } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { SubpageHeader } from "@/components/SubpageHeader";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const resolved = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: resolved, namespace: "BranchPages" });
  return pageMetadata({ locale: resolved, path: "/branches", title: t("hubMetaTitle"), description: t("hubMetaDescription") });
}

/** Both branches; each has its own page. */
export default async function BranchesPage({ params }: { params: Params }) {
  const { locale: raw } = await params;
  const locale = hasLocale(routing.locales, raw) ? raw : routing.defaultLocale;
  setRequestLocale(locale);
  const t = await getTranslations("BranchPages");

  return (
    <>
      <SubpageHeader />
      <main id="main" className="bg-sand pt-5 pb-10 lg:pt-7">
        <Wrap>
          <Breadcrumbs crumbs={[{ name: t("hub"), path: "/branches" }]} />
          <h1 className="text-[clamp(26px,5vw,40px)] leading-[1.25] font-extrabold">{t("hubTitle")}</h1>
          <p className="mt-2 max-w-[640px] text-ink-2">{t("hubBody")}</p>
        </Wrap>
        <Branches heading={false} />
      </main>
      <Footer />
    </>
  );
}
