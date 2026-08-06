import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ReservationPage } from "@/components/sections/reservation-page";
import type { AppLocale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/seo";
type Props = { params: Promise<{ locale: AppLocale }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { locale } = await params; return createPageMetadata(locale, "reservation", "reservation"); }
export default async function Page({ params }: Props) { const { locale } = await params; setRequestLocale(locale); return <ReservationPage />; }
