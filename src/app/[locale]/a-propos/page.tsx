import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { InfoPage } from "@/components/sections/info-page";
import { media } from "@/data/media";
import type { AppLocale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/seo";
type Props = { params: Promise<{ locale: AppLocale }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { locale } = await params; return createPageMetadata(locale, "about", "a-propos"); }
export default async function Page({ params }: Props) { const { locale } = await params; setRequestLocale(locale); return <InfoPage pageKey="about" image={media.services.professional} />; }
