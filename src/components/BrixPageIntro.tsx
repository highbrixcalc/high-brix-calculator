"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function BrixPageIntro() {
  const { t } = useLanguage();

  return (
    <div className="calculator-intro">
      <p className="chip text-[var(--brand)]">{t("brix.page.chip")}</p>
      <p className="calculator-intro-text">{t("brix.page.subtitle")}</p>
    </div>
  );
}
