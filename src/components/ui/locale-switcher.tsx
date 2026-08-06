"use client";

import { useLocale, useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const localeLabels: Record<AppLocale, string> = { fr: "FR", en: "EN", ar: "AR" };

export function LocaleSwitcher({ compact = false }: { compact?: boolean }) {
  const currentLocale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("Navigation");

  return (
    <nav className={cn("locale-switcher", compact && "locale-switcher--compact")} aria-label={t("languages")}>
      {routing.locales.map((locale) => (
        <Link
          key={locale}
          href={pathname}
          locale={locale}
          hrefLang={locale}
          aria-label={t(`languageNames.${locale}`)}
          aria-current={currentLocale === locale ? "page" : undefined}
        >
          {localeLabels[locale]}
        </Link>
      ))}
    </nav>
  );
}
