import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { GuideArticle } from "@/components/sections/guide-article";
import { getGuideBySlug, guides } from "@/data/guides";
import type { AppLocale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
type Props = { params: Promise<{ locale: AppLocale; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return guides.map((guide) => ({ slug: guide.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { locale, slug } = await params; const guide = getGuideBySlug(slug); if (!guide) return {}; const t = await getTranslations({ locale, namespace: "Guides" }); return buildMetadata(locale, { title: t(`${guide.id}.title`), description: t(`${guide.id}.excerpt`), path: `guides/${slug}`, image: guide.image, type: "article" }); }
export default async function Page({ params }: Props) { const { locale, slug } = await params; setRequestLocale(locale); const guide = getGuideBySlug(slug); if (!guide) notFound(); return <GuideArticle guide={guide} />; }
