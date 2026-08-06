import { ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { ReservationForm } from "@/components/booking/reservation-form";
import { InnerHero } from "@/components/sections/inner-hero";
import { Container } from "@/components/ui/container";
import { media } from "@/data/media";

export async function ReservationPage() {
  const t = await getTranslations("Reservation");
  const common = await getTranslations("Common");

  return (
    <main id="main-content">
      <InnerHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        image={media.hero.airportArrival}
        imageAlt={t("imageAlt")}
        breadcrumbs={[{ label: t("title") }]}
        homeLabel={common("home")}
      />
      <section className="section reservation-page">
        <Container>
          <div className="reservation-page__intro">
            <ShieldCheck aria-hidden="true" />
            <div><h2>{t("noticeTitle")}</h2><p>{t("noticeDescription")}</p></div>
          </div>
          <Suspense fallback={<div className="reservation-form" role="status">{common("loading")}</div>}>
            <ReservationForm />
          </Suspense>
        </Container>
      </section>
    </main>
  );
}
