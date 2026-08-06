import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { BookingSearchForm } from "@/components/booking/booking-search-form";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { media } from "@/data/media";

export async function HeroSection() {
  const t = await getTranslations("Home.hero");
  return (
    <section className="hero">
      <div className="hero__media"><Image src={media.hero.airportArrival} alt={t("imageAlt")} fill priority sizes="100vw" /><div className="hero__overlay" /></div>
      <Container className="hero__content">
        <div className="hero__copy">
          <p className="hero__eyebrow">{t("eyebrow")}</p>
          <h1><span className="hero__title-desktop">{t("title")}</span><span className="hero__title-mobile">{t("mobileTitle")}</span></h1>
          <p className="hero__lead">{t("subtitle")}</p>
          <p className="hero__description"><span className="hero__description-desktop">{t("description")}</span><span className="hero__description-mobile">{t("mobileDescription")}</span></p>
          <div className="hero__actions"><ButtonLink href="#booking-search"><span className="hero__cta-desktop">{t("viewVehicles")}</span><span className="hero__cta-mobile">{t("chooseDates")}</span><ArrowRight aria-hidden="true" size={19} /></ButtonLink><WhatsAppButton label={t("whatsappLabel")} /></div>
        </div>
        <div className="hero__route" aria-hidden="true"><span>CMN</span><i /><span>RAK</span><i /><span>AGA</span></div>
      </Container>
      <Container className="hero__search"><BookingSearchForm /></Container>
    </section>
  );
}
