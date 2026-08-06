import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { ContactForm } from "@/components/forms/contact-form";
import { InnerHero } from "@/components/sections/inner-hero";
import { Container } from "@/components/ui/container";
import { publicContact } from "@/data/contact";
import { media } from "@/data/media";

export async function ContactPage() {
  const t = await getTranslations("Contact");
  const common = await getTranslations("Common");

  return (
    <main id="main-content">
      <InnerHero eyebrow={t("eyebrow")} title={t("title")} description={t("description")} image={media.services.professional} imageAlt={t("imageAlt")} breadcrumbs={[{ label: t("title") }]} homeLabel={common("home")} />
      <section className="section">
        <Container className="contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">{t("directEyebrow")}</p>
            <h2>{t("directTitle")}</h2>
            <p>{t("directDescription")}</p>
            <div className="contact-methods">
              <a href={publicContact.phoneHref}>
                <Phone aria-hidden="true" />
                <span><strong>{t("phone")}</strong>{publicContact.phoneDisplay}</span>
              </a>
              <div>
                <MapPin aria-hidden="true" />
                <span><strong>{t("address")}</strong>{publicContact.address}</span>
              </div>
              <a href={publicContact.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /><span><strong>WhatsApp</strong>{publicContact.whatsappDisplay}</span></a>
            </div>
            <a className="contact-source" href={publicContact.sourceUrl} target="_blank" rel="noreferrer">
              {t("publicSource", { date: publicContact.verifiedOn })}
              <ExternalLink aria-hidden="true" size={14} />
            </a>
          </div>
          <div><ContactForm /></div>
        </Container>
      </section>
    </main>
  );
}
