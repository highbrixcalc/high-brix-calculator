"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

type PageHeroProps = {
  titleKey: string;
  /** Extra class so print CSS can hide this chrome. */
  className?: string;
};

/**
 * Inner-page header modeled on the BeTheme subheader:
 * light-green band with a centered Caudex title.
 */
export function PageHero({ titleKey, className = "" }: PageHeroProps) {
  const { t } = useLanguage();

  return (
    <section className={`page-hero soil-print-hide foliar-print-hide ${className}`.trim()}>
      <div className="page-hero-band">
        <div className="site-container">
          <h1 className="page-hero-title">{t(titleKey)}</h1>
        </div>
      </div>
    </section>
  );
}
