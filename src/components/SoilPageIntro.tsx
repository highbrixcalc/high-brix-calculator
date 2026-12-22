"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function SoilPageIntro() {
  const { t } = useLanguage();

  return (
    <>
      <p className="chip w-fit text-[var(--brand)] soil-print-hide">
        {t("soil.page.chip")}
      </p>
      <p className="mt-3 max-w-3xl text-[var(--ink-muted)] soil-print-hide">
        {t("soil.page.subtitle")}
      </p>
    </>
  );
}
