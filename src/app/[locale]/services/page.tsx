import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { ServicesPage } from "@/components/sections/services-page";
import type { AppLocale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: AppLocale }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { locale } = await params; return createPageMetadata(locale, "services", "services"); }
export default async function Page({ params }: Props) { const { locale } = await params; setRequestLocale(locale); return <ServicesPage />; }
