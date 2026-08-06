import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { FinalCta } from "@/components/sections/final-cta";
import { FaqSection } from "@/components/sections/faq-section";
import { InnerHero } from "@/components/sections/inner-hero";
import { media } from "@/data/media";
import type { AppLocale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/seo";
type Props = { params: Promise<{ locale: AppLocale }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { locale } = await params; return createPageMetadata(locale, "faq", "faq"); }
export default async function Page({ params }: Props) { const { locale } = await params; setRequestLocale(locale); const t = await getTranslations("Faq"); const common = await getTranslations("Common"); return <main id="main-content"><InnerHero eyebrow={t("eyebrow")} title={t("title")} description={t("description")} image={media.hero.airportTwilight} imageAlt={t("imageAlt")} breadcrumbs={[{ label: t("title") }]} homeLabel={common("home")} /><FaqSection full /><FinalCta /></main>; }
