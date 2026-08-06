import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { AirportDetail } from "@/components/airports/airport-detail";
import { airports, getAirportBySlug, getLocalizedAirportLabel } from "@/data/airports";
import type { AppLocale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: AppLocale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return airports.map((airport) => ({ slug: airport.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const airport = getAirportBySlug(slug);
  if (!airport) return {};
  const t = await getTranslations({ locale, namespace: "Metadata.airport" });
  const label = getLocalizedAirportLabel(airport, locale);
  return buildMetadata(locale, {
    title: t("title", { airport: label.name }),
    description: t("description", { airport: label.name }),
    path: `aeroports/${slug}`,
    image: airport.image,
  });
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const airport = getAirportBySlug(slug);
  if (!airport) notFound();
  return <AirportDetail airport={airport} />;
}
