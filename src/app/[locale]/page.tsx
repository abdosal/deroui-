import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";

import { HomePage as HomeContent } from "@/components/sections/home-page";
import type { AppLocale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/seo";

type HomePageProps = {
  params: Promise<{ locale: AppLocale }>;
};

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> { const { locale } = await params; return createPageMetadata(locale, "home"); }

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <HomeContent />;
}
