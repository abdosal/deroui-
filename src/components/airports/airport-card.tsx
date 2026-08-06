import { ArrowUpRight, MapPin } from "lucide-react";
import { getLocale } from "next-intl/server";

import { getLocalizedAirportLabel } from "@/data/airports";
import { Link } from "@/i18n/navigation";
import type { Airport } from "@/types/airport";

export async function AirportCard({ airport, serviceLabel }: { airport: Airport; serviceLabel: string }) {
  const label = getLocalizedAirportLabel(airport, await getLocale());

  return (
    <Link href={`/aeroports/${airport.slug}`} className="airport-card">
      <span className="airport-card__code">{airport.code}</span>
      <span className="airport-card__city">{label.city}</span>
      <span className="airport-card__name"><MapPin aria-hidden="true" size={15} />{label.name}</span>
      <span className="airport-card__service">{serviceLabel}<ArrowUpRight aria-hidden="true" size={16} /></span>
    </Link>
  );
}
