"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function FoliarPageIntro() {
  const { t } = useLanguage();

  return (
    <>
      <p className="chip w-fit text-[var(--brand)] foliar-print-hide">
        {t("foliar.page.chip")}
      </p>
      <p className="mt-3 max-w-3xl text-[var(--ink-muted)] foliar-print-hide">
        {t("foliar.page.subtitle")}
      </p>
    </>
  );
}
