import { CheckCircle2, MailCheck, MapPinCheck, PlaneLanding } from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";

import { BookingSearchForm } from "@/components/booking/booking-search-form";
import { InnerHero } from "@/components/sections/inner-hero";
import { Container } from "@/components/ui/container";
import { VehicleGrid } from "@/components/vehicles/vehicle-grid";
import { airports, getLocalizedAirportLabel } from "@/data/airports";
import { vehicles } from "@/data/vehicles";
import { Link } from "@/i18n/navigation";
import type { Airport } from "@/types/airport";

export async function AirportDetail({ airport }: { airport: Airport }) {
  const t = await getTranslations("AirportDetail");
  const common = await getTranslations("Common");
  const locale = await getLocale();
  const label = getLocalizedAirportLabel(airport, locale);
  const popular = vehicles.filter((vehicle) => airport.popularVehicleIds.includes(vehicle.id));
  const others = airports.filter((item) => item.id !== airport.id).slice(0, 5);
  const steps = [
    { icon: MailCheck, text: t("steps.request") },
    { icon: CheckCircle2, text: t("steps.confirmation") },
    { icon: MapPinCheck, text: t("steps.meeting") },
  ];

  return (
    <main id="main-content">
      <InnerHero
        eyebrow={`${airport.code} — ${label.city}`}
        title={t("title", { airport: label.name })}
        description={t("description", { airport: label.name })}
        image={airport.image}
        imageAlt={t("imageAlt", { airport: label.name })}
        breadcrumbs={[{ label: t("airports"), href: "/aeroports" }, { label: label.name }]}
        homeLabel={common("home")}
      />
      <section className="section airport-detail">
        <Container>
          <div className="airport-detail__intro">
            <div>
              <p className="eyebrow">{t("deliveryEyebrow")}</p>
              <h2>{t("deliveryTitle", { city: label.city })}</h2>
              <p>{t("deliveryDescription", { airport: label.name })}</p>
              <div className="notice-box">{t("meetingDetails")}</div>
            </div>
            <div className="airport-detail__visual">
              <Image src={airport.image} alt={t("serviceImageAlt", { city: label.city })} fill sizes="(max-width: 900px) 100vw, 45vw" />
            </div>
          </div>
          <div className="airport-steps">
            {steps.map(({ icon: Icon, text }, index) => <div key={text}><span>{index + 1}</span><Icon aria-hidden="true" /><p>{text}</p></div>)}
          </div>
          <section className="airport-booking">
            <div><PlaneLanding aria-hidden="true" /><h2>{t("searchTitle")}</h2><p>{t("searchDescription")}</p></div>
            <BookingSearchForm />
          </section>
          <section className="similar-section"><h2>{t("vehiclesTitle")}</h2><p>{t("vehiclesDescription")}</p><VehicleGrid vehicles={popular} /></section>
          <section className="other-airports">
            <h2>{t("otherAirports")}</h2>
            <div>{others.map((item) => <Link key={item.id} href={`/aeroports/${item.slug}`}><strong>{item.code}</strong><span>{getLocalizedAirportLabel(item, locale).city}</span></Link>)}</div>
          </section>
        </Container>
      </section>
    </main>
  );
}
