import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { AppLocale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { BRAND, SITE_CONFIG } from "@/lib/constants";

const openGraphLocales: Record<AppLocale, string> = { fr: "fr_FR", en: "en_US", ar: "ar_MA" };
const brandIcon = "/images/brand/leonardcars-logo-icon.png";

type MetadataInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
};

export function buildMetadata(locale: AppLocale, input: MetadataInput): Metadata {
  const suffix = input.path ? `/${input.path.replace(/^\//, "")}` : "";
  const localizedPath = `/${locale}${suffix}`;
  const languages = Object.fromEntries(routing.locales.map((availableLocale) => [availableLocale, `/${availableLocale}${suffix}`]));

  const isIndexable = SITE_CONFIG.hasOfficialSiteUrl;

  return {
    metadataBase: SITE_CONFIG.officialSiteUrl ? new URL(SITE_CONFIG.officialSiteUrl) : undefined,
    title: input.title,
    description: input.description,
    icons: {
      icon: [{ url: brandIcon, type: "image/png" }],
      shortcut: [{ url: brandIcon, type: "image/png" }],
      apple: [{ url: brandIcon, type: "image/png" }],
    },
    alternates: isIndexable ? { canonical: localizedPath, languages } : undefined,
    openGraph: isIndexable ? {
      type: input.type ?? "website",
      siteName: BRAND.name,
      title: input.title,
      description: input.description,
      url: localizedPath,
      locale: openGraphLocales[locale],
      alternateLocale: routing.locales.filter((item) => item !== locale).map((item) => openGraphLocales[item]),
      images: input.image ? [{ url: input.image }] : undefined,
    } : undefined,
    twitter: isIndexable ? { card: input.image ? "summary_large_image" : "summary", title: input.title, description: input.description, images: input.image ? [input.image] : undefined } : undefined,
    robots: { index: isIndexable, follow: isIndexable },
  };
}

export async function createPageMetadata(locale: AppLocale, key: string, path = "") {
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return buildMetadata(locale, { title: t(`${key}.title`), description: t(`${key}.description`), path, image: "/images/hero/location-voiture-aeroport-maroc-hero.png" });
}

export function buildRootMetadata(locale: AppLocale): Metadata {
  return buildMetadata(locale, { title: BRAND.name, description: SITE_CONFIG.temporaryDescription, image: "/images/hero/location-voiture-aeroport-maroc-hero.png" });
}
