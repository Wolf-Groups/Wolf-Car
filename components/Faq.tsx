import { getLocale, getTranslations } from "next-intl/server";
import { SectionHead, Wrap } from "./Button";
import { FaqList } from "./FaqList";
import { getFaqs } from "@/lib/content";

export async function Faq() {
  const locale = await getLocale();
  const t = await getTranslations("Faq");

  return (
    <section id="faq" className="py-14 lg:py-20">
      <Wrap className="max-w-[860px]!">
        <SectionHead label={t("label")} title={t("title")} />
        <FaqList faqs={getFaqs(locale)} />
      </Wrap>
    </section>
  );
}
