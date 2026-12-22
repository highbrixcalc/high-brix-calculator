"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function BrixPageIntro() {
  const { t } = useLanguage();

  return (
    <>
      <p className="chip w-fit text-[var(--brand)]">{t("brix.page.chip")}</p>
      <p className="mt-3 max-w-3xl text-[var(--ink-muted)]">
        {t("brix.page.subtitle")}
      </p>
    </>
  );
}
