"use client";

import { useTranslations } from "next-intl";

export default function Loading() {
  const t = useTranslations("Common");

  return (
    <main id="main-content" className="route-loading" aria-live="polite" aria-busy="true">
      <div className="route-loading__mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p>{t("loading")}</p>
    </main>
  );
}
