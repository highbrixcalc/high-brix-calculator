"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function FoliarPageIntro() {
  const { t } = useLanguage();

  return (
    <div className="calculator-intro calculator-intro-spaced foliar-print-hide">
      <p className="chip text-[var(--brand)]">{t("foliar.page.chip")}</p>
      <p className="calculator-intro-text">{t("foliar.page.subtitle")}</p>
    </div>
  );
}
