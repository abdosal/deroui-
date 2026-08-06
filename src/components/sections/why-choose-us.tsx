import { BadgeCheck, BriefcaseBusiness, Languages, MapPinned, Repeat2, Wrench } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/data/media";

const reasons = [{ id: "airports", icon: MapPinned }, { id: "flexible", icon: Repeat2 }, { id: "languages", icon: Languages }, { id: "transparent", icon: BadgeCheck }, { id: "maintained", icon: Wrench }, { id: "audiences", icon: BriefcaseBusiness }] as const;

export async function WhyChooseUs() {
  const t = await getTranslations("Home.why");
  return <section className="section why-section"><Container className="why-section__grid"><div><SectionHeading eyebrow={t("eyebrow")} title={t("title")} description={t("description")} /><ul className="reason-list">{reasons.map(({ id, icon: Icon }) => <li key={id}><span><Icon aria-hidden="true" size={21} /></span><div><h3>{t(`${id}.title`)}</h3><p>{t(`${id}.description`)}</p></div></li>)}</ul></div><div className="why-section__image"><Image src={media.services.professional} alt={t("imageAlt")} fill sizes="(max-width: 900px) 100vw, 45vw" /></div></Container></section>;
}
