import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { InnerHero } from "@/components/sections/inner-hero";
import { media } from "@/data/media";

export async function InfoPage({ pageKey, image = media.hero.airportArrival }: { pageKey: string; image?: string }) {
  const t = await getTranslations("Pages");
  const common = await getTranslations("Common");
  const points = t.raw(`${pageKey}.points`) as string[];
  const sections = t.raw(`${pageKey}.sections`) as { title: string; text: string }[];
  return <main id="main-content"><InnerHero eyebrow={t(`${pageKey}.eyebrow`)} title={t(`${pageKey}.title`)} description={t(`${pageKey}.description`)} image={image} imageAlt={t(`${pageKey}.imageAlt`)} breadcrumbs={[{ label: t(`${pageKey}.title`) }]} homeLabel={common("home")} /><section className="section info-page"><Container><div className="info-page__intro"><div><p className="eyebrow">{t(`${pageKey}.introEyebrow`)}</p><h2>{t(`${pageKey}.introTitle`)}</h2><p>{t(`${pageKey}.introText`)}</p></div><ul>{points.map((point) => <li key={point}><CheckCircle2 aria-hidden="true" size={20} />{point}</li>)}</ul></div><div className="info-page__sections">{sections.map((section, index) => <article key={section.title}><span>{String(index + 1).padStart(2, "0")}</span><h2>{section.title}</h2><p>{section.text}</p></article>)}</div><div className="info-page__cta"><div><h2>{t(`${pageKey}.ctaTitle`)}</h2><p>{t(`${pageKey}.ctaText`)}</p></div><ButtonLink href="/reservation">{common("sendRequest")}<ArrowRight aria-hidden="true" size={18} /></ButtonLink></div></Container></section></main>;
}
