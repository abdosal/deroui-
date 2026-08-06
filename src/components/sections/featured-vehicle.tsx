import { Armchair, ArrowRight, CarFront, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { vehicles } from "@/data/vehicles";

export async function FeaturedVehicle() {
  const t = await getTranslations("Home.featured");
  const vehicleT = await getTranslations("Vehicles");
  const vehicle = vehicles.find((item) => item.id === "renault-megane") ?? vehicles[0];
  return <section className="featured-vehicle"><Container className="featured-vehicle__grid"><div className="featured-vehicle__visual"><div className="shield-shape" aria-hidden="true" /><Image src={vehicle.images[0]} alt={t("imageAlt", { vehicle: vehicle.name })} fill sizes="(max-width: 900px) 100vw, 55vw" /></div><div className="featured-vehicle__copy"><p className="eyebrow">{t("eyebrow")}</p><h2>{vehicle.name}</h2><p>{t("description")}</p><ul>{vehicle.seats ? <li><Armchair aria-hidden="true" />{vehicleT("seats", { count: vehicle.seats })}</li> : null}{vehicle.doors ? <li><CarFront aria-hidden="true" />{vehicleT("doors", { count: vehicle.doors })}</li> : null}<li><ShieldCheck aria-hidden="true" />{t("requestChecked")}</li></ul><strong>{t("priceOnRequest")}</strong><ButtonLink href={`/reservation?vehicle=${vehicle.slug}`}>{t("book")}<ArrowRight aria-hidden="true" size={19} /></ButtonLink></div></Container></section>;
}
