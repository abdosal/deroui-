import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { VehicleGrid } from "@/components/vehicles/vehicle-grid";
import { vehicles } from "@/data/vehicles";
import { Link } from "@/i18n/navigation";

export async function VehiclesSection() {
  const t = await getTranslations("Home.vehicles");
  return <section className="section home-vehicles"><Container><div className="section-top"><SectionHeading eyebrow={t("eyebrow")} title={t("title")} description={t("description")} /><Link className="section-link" href="/voitures">{t("viewAll")}<ArrowRight aria-hidden="true" size={18} /></Link></div><VehicleGrid vehicles={vehicles.filter((vehicle) => vehicle.featured).slice(0, 6)} /></Container></section>;
}
