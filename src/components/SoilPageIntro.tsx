"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function SoilPageIntro() {
  const { t } = useLanguage();

  return (
    <div className="calculator-intro calculator-intro-spaced soil-print-hide">
      <p className="chip text-[var(--brand)]">{t("soil.page.chip")}</p>
      <p className="calculator-intro-text">{t("soil.page.subtitle")}</p>
    </div>
  );
}
