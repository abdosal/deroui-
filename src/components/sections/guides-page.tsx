import { GuidesSection } from "@/components/sections/guides-section";
import { InnerHero } from "@/components/sections/inner-hero";
import { media } from "@/data/media";
import { getTranslations } from "next-intl/server";

export async function GuidesPage() { const t = await getTranslations("Guides"); const common = await getTranslations("Common"); return <main id="main-content"><InnerHero eyebrow={t("eyebrow")} title={t("title")} description={t("description")} image={media.hero.airportTwilight} imageAlt={t("heroImageAlt")} breadcrumbs={[{ label: t("title") }]} homeLabel={common("home")} /><GuidesSection /></main>; }
