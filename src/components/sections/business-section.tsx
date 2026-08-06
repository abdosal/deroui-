import { ArrowRight, BriefcaseBusiness, CalendarRange, CarFront, MessagesSquare, PlaneTakeoff } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { media } from "@/data/media";

const items = [{ id: "duration", icon: CalendarRange }, { id: "airport", icon: PlaneTakeoff }, { id: "vehicles", icon: CarFront }, { id: "communication", icon: MessagesSquare }] as const;

export async function BusinessSection() {
  const t = await getTranslations("Home.business");
  return <section className="business-section"><Container className="business-section__grid"><div className="business-section__image"><Image src={media.services.professional} alt={t("imageAlt")} fill sizes="(max-width: 900px) 100vw, 45vw" /></div><div className="business-section__copy"><p className="eyebrow"><BriefcaseBusiness aria-hidden="true" size={18} />{t("eyebrow")}</p><h2>{t("title")}</h2><p>{t("description")}</p><ul>{items.map(({ id, icon: Icon }) => <li key={id}><Icon aria-hidden="true" size={18} />{t(id)}</li>)}</ul><ButtonLink href="/services/entreprises">{t("quote")}<ArrowRight aria-hidden="true" size={19} /></ButtonLink></div></Container></section>;
}
