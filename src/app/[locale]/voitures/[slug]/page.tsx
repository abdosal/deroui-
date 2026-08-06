import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { VehicleDetail } from "@/components/vehicles/vehicle-detail";
import { getVehicleBySlug, vehicles } from "@/data/vehicles";
import type { AppLocale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: AppLocale; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return vehicles.map((vehicle) => ({ slug: vehicle.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { locale, slug } = await params; const vehicle = getVehicleBySlug(slug); if (!vehicle) return {}; const t = await getTranslations({ locale, namespace: "Metadata.vehicle" }); return buildMetadata(locale, { title: t("title", { vehicle: vehicle.name }), description: t("description", { vehicle: vehicle.name }), path: `voitures/${slug}`, image: vehicle.images[0] }); }
export default async function Page({ params }: Props) { const { locale, slug } = await params; setRequestLocale(locale); const vehicle = getVehicleBySlug(slug); if (!vehicle) notFound(); return <VehicleDetail vehicle={vehicle} />; }
