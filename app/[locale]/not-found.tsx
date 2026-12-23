import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buttonClass } from "@/components/Button";
import { PublicPage } from "@/components/PublicPage";
import { Link } from "@/i18n/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("NotFound");
  return { title: t("title"), description: t("body") };
}

export default async function NotFound() {
  const t = await getTranslations("NotFound");
  return (
    <PublicPage>
      <div className="py-12 text-center lg:py-20">
        <p className="text-[56px] leading-none font-extrabold text-accent-ink tabular-nums">404</p>
        <h1 className="mt-4 text-[clamp(24px,5vw,34px)] leading-[1.3] font-extrabold">{t("title")}</h1>
        <p className="mx-auto mt-2 max-w-[460px] text-ink-2">{t("body")}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <Link href="/products" className={buttonClass("primary")}>
            {t("products")}
          </Link>
          <Link href="/services" className={buttonClass("outline")}>
            {t("services")}
          </Link>
          <Link href="/" className={buttonClass("outline")}>
            {t("home")}
          </Link>
        </div>
      </div>
    </PublicPage>
  );
}
