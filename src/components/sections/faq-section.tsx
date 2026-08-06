import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Accordion } from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { homeFaqKeys } from "@/data/faqs";
import { Link } from "@/i18n/navigation";

export async function FaqSection({ full = false }: { full?: boolean }) {
  const t = await getTranslations("Faq");
  const keys = full ? [...homeFaqKeys, "differentReturn", "requestProcess", "whatsapp"] as const : homeFaqKeys;
  const items = keys.map((key) => ({ id: key, question: t(`${key}.question`), answer: t(`${key}.answer`) }));
  return <section className="section faq-section"><Container><div className="faq-section__grid"><SectionHeading eyebrow={t("eyebrow")} title={t("title")} description={t("description")} /><div><Accordion items={items} />{!full ? <Link className="section-link faq-section__link" href="/faq">{t("viewAll")}<ArrowRight aria-hidden="true" size={18} /></Link> : null}</div></div></Container></section>;
}
