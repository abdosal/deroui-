import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { guides } from "@/data/guides";
import { Link } from "@/i18n/navigation";

export async function GuidesSection() {
  const t = await getTranslations("Guides");
  const locale = await getLocale();
  return <section className="section guides-section"><Container><div className="section-top"><SectionHeading eyebrow={t("eyebrow")} title={t("title")} description={t("description")} /><Link className="section-link" href="/guides">{t("viewAll")}<ArrowRight aria-hidden="true" size={18} /></Link></div><div className="guides-grid">{guides.map((guide) => <article className="guide-card" key={guide.id}><Link href={`/guides/${guide.slug}`} className="guide-card__image"><Image src={guide.image} alt={t(`${guide.id}.imageAlt`)} fill sizes="(max-width: 767px) 100vw, 33vw" /></Link><div><p><CalendarDays aria-hidden="true" size={15} />{new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(new Date(guide.updatedAt))}</p><h3><Link href={`/guides/${guide.slug}`}>{t(`${guide.id}.title`)}</Link></h3><span>{t(`${guide.id}.excerpt`)}</span><Link className="guide-card__link" href={`/guides/${guide.slug}`}>{t("read")}<ArrowRight aria-hidden="true" size={17} /></Link></div></article>)}</div></Container></section>;
}
