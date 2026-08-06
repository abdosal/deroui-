import { MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";

import { LocaleSwitcher } from "@/components/ui/locale-switcher";
import { airports, getLocalizedAirportLabel } from "@/data/airports";
import { publicContact } from "@/data/contact";
import { media } from "@/data/media";
import { navigationItems } from "@/data/navigation";
import { services } from "@/data/services";
import { Link } from "@/i18n/navigation";

export async function SiteFooter() {
  const t = await getTranslations("Footer");
  const nav = await getTranslations("Navigation");
  const serviceT = await getTranslations("Services");
  const locale = await getLocale();

  return (
    <footer className="site-footer">
      <div className="site-footer__accent" aria-hidden="true" />
      <div className="site-container site-footer__grid">
        <div className="site-footer__brand">
          <Image src={media.brand.horizontal} alt="LEONARDCARS" width={1434} height={352} />
          <p>{t("description")}</p>
          <div className="site-footer__contact">
            <a href={publicContact.phoneHref}><Phone aria-hidden="true" size={18} />{publicContact.phoneDisplay}</a>
            <span><MapPin aria-hidden="true" size={18} />{publicContact.address}</span>
            <a href={publicContact.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" size={18} />WhatsApp · {publicContact.whatsappDisplay}</a>
          </div>
        </div>
        <div>
          <h2>{t("navigation")}</h2>
          <ul>{navigationItems.slice(1).map((item) => <li key={item.href}><Link href={item.href}>{nav(item.labelKey)}</Link></li>)}</ul>
        </div>
        <div>
          <h2>{t("services")}</h2>
          <ul>{services.map((service) => <li key={service.id}><Link href={service.href}>{serviceT(`${service.id}.title`)}</Link></li>)}</ul>
        </div>
        <div>
          <h2>{t("airports")}</h2>
          <ul>{airports.slice(0, 4).map((airport) => <li key={airport.id}><Link href={`/aeroports/${airport.slug}`}>{airport.code} — {getLocalizedAirportLabel(airport, locale).city}</Link></li>)}</ul>
        </div>
      </div>
      <div className="site-container site-footer__bottom">
        <p>© {new Date().getFullYear()} LEONARDCARS. {t("rights")}</p>
        <div><Link href="/conditions-location">{t("terms")}</Link><Link href="/politique-confidentialite">{t("privacy")}</Link><LocaleSwitcher compact /></div>
      </div>
    </footer>
  );
}
