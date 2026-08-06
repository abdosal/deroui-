import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Inter, Manrope } from "next/font/google";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { publicContact } from "@/data/contact";
import { routing } from "@/i18n/routing";
import { BRAND, SITE_CONFIG } from "@/lib/constants";
import { buildRootMetadata } from "@/lib/seo";

import "../globals.css";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  return buildRootMetadata(locale);
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const common = await getTranslations({ locale, namespace: "Common" });

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body className={`${inter.variable} ${manrope.variable}`}>
        <NextIntlClientProvider>
          <a className="skip-link" href="#main-content">{common("skipToContent")}</a>
          <SiteHeader />
          {children}
          <SiteFooter />
        </NextIntlClientProvider>
        {SITE_CONFIG.officialSiteUrl ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "AutoRental", name: BRAND.name, url: SITE_CONFIG.officialSiteUrl, logo: `${SITE_CONFIG.officialSiteUrl}${BRAND.logoPath}`, telephone: publicContact.phoneDisplay, address: { "@type": "PostalAddress", streetAddress: "Angle rue Oussama Bnou Zaid et rue Ahmed Joumari, Galerie Familia n° 22, 1er étage", addressLocality: "Casablanca", postalCode: "20000", addressCountry: "MA" }, sameAs: [publicContact.sourceUrl] }).replace(/</g, "\\u003c") }} /> : null}
      </body>
    </html>
  );
}
