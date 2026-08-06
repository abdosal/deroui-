import { ArrowRight, BriefcaseBusiness, CalendarRange, PlaneTakeoff } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { FinalCta } from "@/components/sections/final-cta";
import { InnerHero } from "@/components/sections/inner-hero";
import { Container } from "@/components/ui/container";
import { media } from "@/data/media";
import { services } from "@/data/services";
import { Link } from "@/i18n/navigation";

const icons = { airport: PlaneTakeoff, business: BriefcaseBusiness, longTerm: CalendarRange };

export async function ServicesPage() {
  const t = await getTranslations("Services");
  const common = await getTranslations("Common");
  return <main id="main-content"><InnerHero eyebrow={t("eyebrow")} title={t("title")} description={t("description")} image={media.services.professional} imageAlt={t("imageAlt")} breadcrumbs={[{ label: t("title") }]} homeLabel={common("home")} /><section className="section"><Container><div className="services-editorial">{services.map((service, index) => { const Icon = icons[service.id]; return <article key={service.id} className={index === 0 ? "services-editorial__featured" : ""}><div className="services-editorial__icon"><Icon aria-hidden="true" /></div><div><p className="eyebrow">0{index + 1}</p><h2>{t(`${service.id}.title`)}</h2><p>{t(`${service.id}.description`)}</p><Link className="section-link" href={service.href}>{t("discover")}<ArrowRight aria-hidden="true" size={18} /></Link></div>{index === 0 ? <Image src={media.hero.airportArrival} alt={t(`${service.id}.imageAlt`)} fill sizes="(max-width: 800px) 100vw, 55vw" /> : null}</article>; })}</div></Container></section><FinalCta /></main>;
}
