import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { media } from "@/data/media";

export async function FinalCta() {
  const t = await getTranslations("Home.finalCta");
  return <section className="final-cta"><Image src={media.hero.airportTwilight} alt="" fill sizes="100vw" /><span className="final-cta__overlay" /><Container><div><p>{t("eyebrow")}</p><h2>{t("title")}</h2><span>{t("description")}</span><div><ButtonLink href="/reservation">{t("book")}<ArrowRight aria-hidden="true" size={19} /></ButtonLink><WhatsAppButton label={t("whatsapp")} /></div></div></Container></section>;
}
