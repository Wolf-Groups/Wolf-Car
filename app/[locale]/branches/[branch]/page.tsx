import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink, Wrap } from "@/components/Button";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { SubpageHeader } from "@/components/SubpageHeader";
import { ServiceCards } from "@/features/services-site/service-cards";
import { Link } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { type Branch, getBranchList, prettyTel, telLink, waLink } from "@/lib/branches";
import { BRANCH_PHOTOS, BRANCH_SERVICES, getBranchPage } from "@/lib/branch-pages";
import { pageMetadata } from "@/lib/seo";
import { PAGE_SHARE_IMAGES } from "@/lib/share-images";

type Params = Promise<{ locale: string; branch: string }>;

async function read(params: Params): Promise<{ locale: Locale; branch: Branch; other: Branch }> {
  const { locale: raw, branch: slug } = await params;
  const locale = hasLocale(routing.locales, raw) ? raw : routing.defaultLocale;
  const list = getBranchList(locale);
  const branch = list.find((b) => b.slug === slug);
  const other = list.find((b) => b.slug !== slug);
  if (!branch || !other) notFound();
  return { locale, branch, other };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, branch } = await read(params);
  const copy = getBranchPage(locale, branch.id);
  const path = `/branches/${branch.slug}`;
  return pageMetadata({ locale, path, title: copy.metaTitle, description: copy.metaDescription, image: PAGE_SHARE_IMAGES[path] });
}

/** One branch: how to reach it, when it is open and what is done there. */
export default async function BranchPage({ params }: { params: Params }) {
  const { locale, branch: b, other } = await read(params);
  setRequestLocale(locale);
  const t = await getTranslations("BranchPages");
  const common = await getTranslations("Common");
  const services = await getTranslations("ServicePages");
  const copy = getBranchPage(locale, b.id);
  const facts = [
    { icon: "pin", label: t("address"), value: b.area },
    { icon: "phone", label: t("phone"), value: prettyTel(b.tel) },
  ] as const;

  return (
    <>
      <SubpageHeader />
      <main id="main" className="bg-sand pt-5 pb-24 lg:pt-7">
        <Wrap>
          <Breadcrumbs
            crumbs={[
              { name: t("hub"), path: "/branches" },
              { name: b.short, path: `/branches/${b.slug}` },
            ]}
          />
          <section className="mb-10 grid overflow-hidden rounded-[var(--radius-brand-lg)] bg-charcoal text-white md:grid-cols-[1fr_42%]">
            <div className="p-5 md:p-9">
              <p className="text-sm font-bold text-[#FF9A62]">{t("label")}</p>
              <h1 className="mt-1.5 text-[clamp(26px,5vw,40px)] leading-[1.25] font-extrabold">{copy.title}</h1>
              <p className="mt-3 max-w-[560px] text-[16px] leading-relaxed text-white/80">{copy.lead}</p>
              <dl className="mt-5 grid gap-3 text-[15px]">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-start gap-3">
                    <Icon name={f.icon} className="mt-1 size-[18px] shrink-0 text-[#FF9A62]" />
                    <div>
                      <dt className="text-[13px] text-white/60">{f.label}</dt>
                      <dd className="font-bold">
                        {f.icon === "phone" ? (
                          <a href={telLink(locale, b.id)} dir="ltr" className="hover:underline hover:underline-offset-4">
                            {f.value}
                          </a>
                        ) : (
                          f.value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
                <div className="flex items-start gap-3">
                  <Icon name="clock" className="mt-1 size-[18px] shrink-0 text-[#FF9A62]" />
                  <div>
                    <dt className="text-[13px] text-white/60">{t("hours")}</dt>
                    <dd className="font-bold">
                      {t("weekdays")}: {t("weekdayHours")}
                    </dd>
                    <dd className="font-bold">
                      {t("friday")}: {t("fridayHours")}
                    </dd>
                  </div>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <ButtonLink variant="primary" href={waLink(locale, b.id)} target="_blank" rel="noopener">
                  <Icon name="wa" className="size-5" />
                  {common("whatsapp")}
                </ButtonLink>
                <ButtonLink variant="outline" href={telLink(locale, b.id)} className="border-white/25! text-white! hover:border-white!">
                  <Icon name="phone" />
                  {common("call")}
                </ButtonLink>
                <ButtonLink variant="outline" href={b.listing} target="_blank" rel="noopener" className="border-white/25! text-white! hover:border-white!">
                  <Icon name="nav" />
                  {common("mapLabel")}
                </ButtonLink>
              </div>
            </div>
            <div className="relative h-[240px] md:h-full md:min-h-[380px]">
              <Image src={BRANCH_PHOTOS[b.id]} alt={copy.photoAlt} fill preload sizes="(min-width:768px) 480px, 100vw" className="object-cover" />
            </div>
          </section>

          <div className="grid gap-12">
            <section aria-labelledby="branch-services">
              <h2 id="branch-services" className="mb-4 text-[clamp(21px,4.6vw,28px)] leading-[1.35] font-extrabold">
                {t("servicesTitle")}
              </h2>
              <Link
                href="/products"
                className="mb-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-[var(--radius-brand-lg)] border border-line bg-surface p-5 transition-colors hover:border-accent"
              >
                <span>
                  <b className="block text-[18px] leading-[1.4] font-extrabold">{t("accessories")}</b>
                  <span className="text-[15px] text-ink-2">{t("accessoriesBlurb")}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[15px] font-bold text-accent-ink">
                  {services("details")}
                  <ArrowUpRight className="size-[18px] rtl:-scale-x-100" strokeWidth={2.2} aria-hidden="true" />
                </span>
              </Link>
              <ServiceCards locale={locale} only={BRANCH_SERVICES[b.id]} />
            </section>

            <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-brand-lg)] border border-line bg-surface sm:aspect-[21/9]">
              <iframe src={b.mapEmbed} title={b.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="size-full border-0" />
            </div>

            <section aria-labelledby="branch-faq" className="max-w-[860px]">
              <h2 id="branch-faq" className="mb-2 text-[clamp(21px,4.6vw,28px)] leading-[1.35] font-extrabold">
                {t("faqTitle")}
              </h2>
              <FaqList faqs={copy.faqs} />
            </section>

            <Link href={`/branches/${other.slug}`} className="inline-flex min-h-11 w-fit items-center font-bold text-accent-ink hover:underline hover:underline-offset-4">
              {t("otherBranch")}: {getBranchPage(locale, other.id).title}
            </Link>
          </div>
        </Wrap>
      </main>
      <Footer />
    </>
  );
}
