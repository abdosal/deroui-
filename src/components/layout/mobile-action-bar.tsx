import { CalendarDays, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { publicContact } from "@/data/contact";
import { Link } from "@/i18n/navigation";

export async function MobileActionBar() {
  const t = await getTranslations("Home.mobileActions");

  return (
    <div className="mobile-action-bar" aria-label={t("label")}>
      <a href={publicContact.whatsappUrl} target="_blank" rel="noreferrer" className="mobile-action-bar__whatsapp">
        <MessageCircle aria-hidden="true" size={19} />{t("whatsapp")}
      </a>
      <Link href="/reservation" className="mobile-action-bar__book">
        <CalendarDays aria-hidden="true" size={18} />{t("book")}
      </Link>
    </div>
  );
}
