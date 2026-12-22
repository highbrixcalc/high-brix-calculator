"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";

type PageHeroProps = {
  titleKey: string;
  imageSrc: string;
  imageAltKey: string;
  /** Extra class so print CSS can hide this chrome. */
  className?: string;
};

/**
 * Inner-page header modeled on the BeTheme subheader:
 * light-green band, centered Caudex title, topic image overlapping the band.
 *
 * Hero photos are from Unsplash (Unsplash License: free to use).
 * soil.jpg  — seedlings in soil, photo-1523348837708-15d4a09cfac2
 * brix.jpg  — mixed fruit, photo-1619566636858-adf3ef46400b
 * foliar.jpg — plant leaves, photo-1501004318641-b39e6451bec6
 */
export function PageHero({
  titleKey,
  imageSrc,
  imageAltKey,
  className = "",
}: PageHeroProps) {
  const { t } = useLanguage();

  return (
    <section className={`page-hero soil-print-hide foliar-print-hide ${className}`.trim()}>
      <div className="page-hero-band">
        <div className="site-container">
          <h1 className="page-hero-title">{t(titleKey)}</h1>
        </div>
      </div>
      <div className="page-hero-media">
        {/* Decorative topic image; alt text is translated for screen readers. */}
        <Image src={imageSrc} alt={t(imageAltKey)} width={160} height={160} />
      </div>
    </section>
  );
}
