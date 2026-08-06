import { ExternalLink, FileCheck2, Landmark, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { verifiedInformation } from "@/data/verified-information";

const icons = {
  documents: FileCheck2,
  airports: Landmark,
  privacy: ShieldCheck,
} as const;

export async function VerifiedInformationSection() {
  const t = await getTranslations("Home.verifiedInformation");

  return (
    <section className="section section--soft verified-information">
      <Container>
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
        />
        <div className="verified-information__grid">
          {verifiedInformation.map((item) => {
            const Icon = icons[item.id];

            return (
              <article key={item.id} className="verified-information__card">
                <Icon aria-hidden="true" size={26} />
                <h3>{t(`items.${item.id}.title`)}</h3>
                <p>{t(`items.${item.id}.description`)}</p>
                <a href={item.sourceUrl} target="_blank" rel="noreferrer">
                  {t("source")}
                  <ExternalLink aria-hidden="true" size={15} />
                </a>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
