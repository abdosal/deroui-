import { getTranslations } from "next-intl/server";

import { FinalCta } from "@/components/sections/final-cta";
import { InnerHero } from "@/components/sections/inner-hero";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { FleetFilters } from "@/components/vehicles/fleet-filters";
import { VehicleGrid } from "@/components/vehicles/vehicle-grid";
import { media } from "@/data/media";
import { vehicles } from "@/data/vehicles";

type SearchValues = { query?: string; transmission?: string; category?: string; sort?: string; pickup?: string; pickupDate?: string; returnDate?: string };

export async function FleetPage({ searchParams }: { searchParams: SearchValues }) {
  const t = await getTranslations("Fleet");
  const common = await getTranslations("Common");
  const query = searchParams.query?.toLowerCase().trim();
  let results = vehicles.filter((vehicle) => !query || vehicle.name.toLowerCase().includes(query) || vehicle.brand.toLowerCase().includes(query));
  if (searchParams.transmission) results = results.filter((item) => item.transmission === searchParams.transmission);
  if (searchParams.category) results = results.filter((item) => item.category === searchParams.category);
  results = [...results].sort((a, b) => (searchParams.sort === "brand" ? a.brand.localeCompare(b.brand) : a.name.localeCompare(b.name)));

  return <main id="main-content"><InnerHero eyebrow={t("eyebrow")} title={t("title")} description={t("description")} image={media.hero.airportTwilight} imageAlt={t("imageAlt")} breadcrumbs={[{ label: t("title") }]} homeLabel={common("home")} /><section className="section"><Container>{searchParams.pickup || searchParams.pickupDate ? <div className="search-summary"><strong>{t("searchSummary.title")}</strong><span>{searchParams.pickup ? t("searchSummary.airport", { airport: searchParams.pickup.toUpperCase() }) : null}</span><span>{searchParams.pickupDate && searchParams.returnDate ? t("searchSummary.dates", { pickup: searchParams.pickupDate, return: searchParams.returnDate }) : null}</span></div> : null}<div className="fleet-layout"><FleetFilters values={searchParams} /><div className="fleet-results"><div className="fleet-results__top"><h2>{t("results", { count: results.length })}</h2><p>{t("availabilityNote")}</p></div>{results.length ? <VehicleGrid vehicles={results} /> : <EmptyState title={t("empty.title")} description={t("empty.description")} />}</div></div></Container></section><FinalCta /></main>;
}
