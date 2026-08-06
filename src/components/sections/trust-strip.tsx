import { BadgeCheck, CarFront, MessageCircle, PlaneTakeoff } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/ui/container";

const items = [{ id: "airport", icon: PlaneTakeoff }, { id: "whatsapp", icon: MessageCircle }, { id: "transparent", icon: BadgeCheck }, { id: "fleet", icon: CarFront }] as const;

export async function TrustStrip() {
  const t = await getTranslations("Home.trust");
  return <section className="trust-strip" aria-label={t("label")}><Container className="trust-strip__grid">{items.map(({ id, icon: Icon }) => <div className="trust-item" key={id}><Icon aria-hidden="true" /><div><h2>{t(`${id}.title`)}</h2><p>{t(`${id}.description`)}</p></div></div>)}</Container></section>;
}
