import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { AirportCard } from "@/components/airports/airport-card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { airports } from "@/data/airports";
import { Link } from "@/i18n/navigation";

export async function AirportsSection() {
  const t = await getTranslations("Home.airports");
  return <section className="section airports-section"><Container><div className="section-top"><SectionHeading eyebrow={t("eyebrow")} title={t("title")} description={t("description")} /><Link className="section-link" href="/aeroports">{t("viewAll")}<ArrowRight aria-hidden="true" size={18} /></Link></div><div className="airports-grid">{airports.map((airport) => <AirportCard key={airport.id} airport={airport} serviceLabel={t("delivery")} />)}</div></Container></section>;
}
