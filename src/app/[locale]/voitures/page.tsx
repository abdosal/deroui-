import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { FleetPage } from "@/components/vehicles/fleet-page";
import type { AppLocale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: AppLocale }>; searchParams: Promise<{ query?: string; transmission?: string; category?: string; sort?: string; pickup?: string; pickupDate?: string; returnDate?: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { locale } = await params; return createPageMetadata(locale, "fleet", "voitures"); }
export default async function Page({ params, searchParams }: Props) { const { locale } = await params; setRequestLocale(locale); return <FleetPage searchParams={await searchParams} />; }
