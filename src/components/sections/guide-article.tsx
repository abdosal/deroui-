import { CalendarDays, UserRound } from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";

import { FinalCta } from "@/components/sections/final-cta";
import { InnerHero } from "@/components/sections/inner-hero";
import { Container } from "@/components/ui/container";
import type { guides } from "@/data/guides";
import { Link } from "@/i18n/navigation";

type Guide = (typeof guides)[number];

export async function GuideArticle({ guide }: { guide: Guide }) {
  const t = await getTranslations("Guides");
  const articleT = await getTranslations("GuideArticles");
  const common = await getTranslations("Common");
  const locale = await getLocale();
  const sections = articleT.raw(`${guide.id}.sections`) as { title: string; paragraphs: string[] }[];
  return <main id="main-content"><InnerHero eyebrow={t("eyebrow")} title={t(`${guide.id}.title`)} description={t(`${guide.id}.excerpt`)} image={guide.image} imageAlt={t(`${guide.id}.imageAlt`)} breadcrumbs={[{ label: t("title"), href: "/guides" }, { label: t(`${guide.id}.title`) }]} homeLabel={common("home")} /><article className="guide-article"><Container><div className="guide-article__meta"><span><UserRound aria-hidden="true" size={17} />LEONARDCARS</span><span><CalendarDays aria-hidden="true" size={17} />{new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(new Date(guide.updatedAt))}</span></div><div className="guide-article__layout"><div className="guide-article__content"><p className="guide-article__lead">{articleT(`${guide.id}.lead`)}</p>{sections.map((section) => <section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}<div className="notice-box">{articleT(`${guide.id}.notice`)}</div></div><aside><Image src={guide.image} alt={t(`${guide.id}.imageAlt`)} width={700} height={467} /><h2>{t("needVehicle")}</h2><p>{t("needVehicleDescription")}</p><Link className="button button--primary" href="/reservation">{common("sendRequest")}</Link></aside></div></Container></article><FinalCta /></main>;
}
