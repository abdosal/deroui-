import { Armchair, BriefcaseBusiness, CalendarCheck, CarFront, Fuel, Gauge, Snowflake } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { FaqSection } from "@/components/sections/faq-section";
import { InnerHero } from "@/components/sections/inner-hero";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { VehicleGrid } from "@/components/vehicles/vehicle-grid";
import { vehicleCategories } from "@/data/categories";
import { vehicles } from "@/data/vehicles";
import type { Vehicle } from "@/types/vehicle";

export async function VehicleDetail({ vehicle }: { vehicle: Vehicle }) {
  const t = await getTranslations("VehicleDetail");
  const vt = await getTranslations("Vehicles");
  const categoryT = await getTranslations("Home.categories");
  const common = await getTranslations("Common");
  const category = vehicleCategories.find((item) => item.id === vehicle.category);
  const specs = [
    vehicle.transmission ? { icon: Gauge, label: t("transmission"), value: vt(`transmission.${vehicle.transmission}`) } : null,
    vehicle.fuel ? { icon: Fuel, label: t("fuel"), value: vt(`fuel.${vehicle.fuel}`) } : null,
    vehicle.seats ? { icon: Armchair, label: t("seats"), value: vehicle.seats } : null,
    vehicle.luggage ? { icon: BriefcaseBusiness, label: t("luggage"), value: vehicle.luggage } : null,
    vehicle.doors ? { icon: CarFront, label: t("doors"), value: vehicle.doors } : null,
    vehicle.airConditioning !== undefined ? { icon: Snowflake, label: t("airConditioning"), value: vehicle.airConditioning ? common("yes") : common("no") } : null,
  ].filter((spec) => spec !== null);
  const similar = vehicles.filter((item) => item.id !== vehicle.id).slice(0, 3);

  return (
    <main id="main-content">
      <InnerHero
        eyebrow={t("eyebrow")}
        title={vehicle.name}
        description={t("description")}
        breadcrumbs={[{ label: t("fleet"), href: "/voitures" }, { label: vehicle.name }]}
        homeLabel={common("home")}
      />
      <section className="section vehicle-detail">
        <Container>
          <div className="vehicle-detail__grid">
            <div className="vehicle-gallery">
              <div className="vehicle-gallery__main">
                <Image src={vehicle.images[0]} alt={vt("imageAlt", { vehicle: vehicle.name })} fill priority sizes="(max-width: 900px) 100vw, 60vw" />
                {vehicle.plateOverlay ? (
                  <span
                    className="vehicle-brand-plate"
                    style={{
                      left: `${vehicle.plateOverlay.left}%`,
                      top: `${vehicle.plateOverlay.top}%`,
                      width: `${vehicle.plateOverlay.width}%`,
                      transform: `rotate(${vehicle.plateOverlay.rotate ?? 0}deg)`,
                    }}
                    aria-hidden="true"
                  >LEONARDCARS</span>
                ) : null}
              </div>
            </div>
            <aside className="vehicle-booking-panel">
              {category ? <p className="eyebrow">{categoryT(category.labelKey)}</p> : null}
              <h2>{vehicle.name}</h2>
              <p>{t("requestDescription")}</p>
              <strong>{vt("priceOnRequest")}</strong>
              <ButtonLink href={`/reservation?vehicle=${vehicle.slug}`}>{vt("book")}</ButtonLink>
              <p><CalendarCheck aria-hidden="true" size={17} />{t("availabilityChecked")}</p>
            </aside>
          </div>
          <div className="vehicle-detail__content">
            <section>
              <h2>{t("specifications")}</h2>
              <dl className="spec-grid">
                {specs.map(({ icon: Icon, label, value }) => <div key={label}><dt><Icon aria-hidden="true" size={20} />{label}</dt><dd>{value}</dd></div>)}
              </dl>
            </section>
            <section>
              <h2>{t("about", { vehicle: vehicle.name })}</h2>
              <p>{t("genericDescription", { vehicle: vehicle.name })}</p>
              <div className="notice-box">{t("detailsPending")}</div>
            </section>
          </div>
          <section className="similar-section"><h2>{t("similar")}</h2><VehicleGrid vehicles={similar} /></section>
        </Container>
      </section>
      <FaqSection />
    </main>
  );
}
