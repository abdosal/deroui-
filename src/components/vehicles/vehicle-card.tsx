import { Armchair, CarFront, Fuel, Gauge, Snowflake } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { ButtonLink } from "@/components/ui/button";
import { vehicleCategories } from "@/data/categories";
import { Link } from "@/i18n/navigation";
import type { Vehicle } from "@/types/vehicle";

export async function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const t = await getTranslations("Vehicles");
  const categoryT = await getTranslations("Home.categories");
  const category = vehicleCategories.find((item) => item.id === vehicle.category);
  const specs = [
    vehicle.seats ? { icon: Armchair, value: t("seats", { count: vehicle.seats }) } : null,
    vehicle.doors ? { icon: CarFront, value: t("doors", { count: vehicle.doors }) } : null,
    vehicle.transmission ? { icon: Gauge, value: t(`transmission.${vehicle.transmission}`) } : null,
    vehicle.fuel ? { icon: Fuel, value: t(`fuel.${vehicle.fuel}`) } : null,
  ].filter((spec) => spec !== null);

  return (
    <article className="vehicle-card">
      <Link href={`/voitures/${vehicle.slug}`} className="vehicle-card__image">
        <Image src={vehicle.images[0]} alt={t("imageAlt", { vehicle: vehicle.name })} fill sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 33vw" />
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
      </Link>
      <div className="vehicle-card__body">
        {category ? <p className="vehicle-card__category">{categoryT(category.labelKey)}</p> : null}
        <h3><Link href={`/voitures/${vehicle.slug}`}>{vehicle.name}</Link></h3>
        <dl className="vehicle-card__specs">{specs.map(({ icon: Icon, value }, index) => <div key={index}><dt className="sr-only">{t("specification")}</dt><dd><Icon aria-hidden="true" size={16} />{value}</dd></div>)}</dl>
        {vehicle.airConditioning !== undefined ? <div className="vehicle-card__availability"><Snowflake aria-hidden="true" size={16} /><span>{vehicle.airConditioning ? t("airConditioning") : t("withoutAirConditioning")}</span></div> : null}
        <p className="vehicle-card__price">{vehicle.pricePerDay === undefined ? t("priceOnRequest") : t("pricePerDay", { price: vehicle.pricePerDay, currency: vehicle.currency ?? "" })}</p>
        <div className="vehicle-card__actions"><Link className="button button--outline" href={`/voitures/${vehicle.slug}`}>{t("details")}</Link><ButtonLink href={`/reservation?vehicle=${vehicle.slug}`}>{t("book")}</ButtonLink></div>
      </div>
    </article>
  );
}
