import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { InfoPage } from "@/components/sections/info-page";
import { media } from "@/data/media";
import type { AppLocale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/seo";

const servicePages = { "entreprises": { key: "business", image: media.services.professional }, "location-longue-duree": { key: "longTerm", image: media.hero.airportTwilight }, "livraison-aeroport": { key: "airportDelivery", image: media.hero.airportArrival } } as const;
type Props = { params: Promise<{ locale: AppLocale; service: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(servicePages).map((service) => ({ service })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { locale, service } = await params; const config = servicePages[service as keyof typeof servicePages]; if (!config) return {}; return createPageMetadata(locale, config.key, `services/${service}`); }
export default async function Page({ params }: Props) { const { locale, service } = await params; setRequestLocale(locale); const config = servicePages[service as keyof typeof servicePages]; if (!config) notFound(); return <InfoPage pageKey={config.key} image={config.image} />; }
