import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { AirportCard } from "@/components/airports/airport-card";
import { FinalCta } from "@/components/sections/final-cta";
import { InnerHero } from "@/components/sections/inner-hero";
import { Container } from "@/components/ui/container";
import { airports } from "@/data/airports";
import { media } from "@/data/media";

export async function AirportsPage() {
  const t = await getTranslations("Airports");
  const common = await getTranslations("Common");
  return <main id="main-content"><InnerHero eyebrow={t("eyebrow")} title={t("title")} description={t("description")} image={media.airports.marrakech} imageAlt={t("imageAlt")} breadcrumbs={[{ label: t("title") }]} homeLabel={common("home")} /><section className="section"><Container><div className="airport-index-intro"><div><p className="eyebrow">{t("serviceEyebrow")}</p><h2>{t("serviceTitle")}</h2><p>{t("serviceDescription")}</p></div><div className="airport-index-intro__image"><Image src={media.hero.airportArrival} alt={t("serviceImageAlt")} fill sizes="(max-width: 800px) 100vw, 45vw" /></div></div><div className="airports-grid airports-grid--index">{airports.map((airport) => <AirportCard key={airport.id} airport={airport} serviceLabel={t("delivery")} />)}</div><p className="notice-box">{t("noDeskClaim")}</p></Container></section><FinalCta /></main>;
}
