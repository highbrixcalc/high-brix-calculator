"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { interpolate } from "@/lib/i18n/translations";
import { isExternalHref, siteMenu, type SiteMenuItem } from "@/lib/nav/siteMenu";

function FooterLink({ item }: { item: SiteMenuItem }) {
  const { t } = useLanguage();
  const label = t(item.labelKey);
  if (isExternalHref(item.href)) {
    return <a href={item.href}>{label}</a>;
  }
  return <Link href={item.href}>{label}</Link>;
}

function flattenMenu(items: SiteMenuItem[]): SiteMenuItem[] {
  const flat: SiteMenuItem[] = [];
  for (const item of items) {
    if (item.children?.length) {
      flat.push(...item.children);
    } else {
      flat.push(item);
    }
  }
  return flat;
}

export function SiteFooter() {
  const { t } = useLanguage();
  const year = String(new Date().getFullYear());
  const links = flattenMenu(siteMenu);

  return (
    <footer className="site-footer">
      <div className="site-footer-widgets">
        <div className="site-container site-footer-grid">
          <div>
            <p className="site-footer-brand">High Brix Calc</p>
            <p className="site-footer-tagline">{t("footer.tagline")}</p>
          </div>
          <nav aria-label={t("nav.primary")}>
            <ul className="site-footer-links">
              {links.map((item) => (
                <li key={`${item.labelKey}-${item.href}`}>
                  <FooterLink item={item} />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div className="site-footer-copy">
        <div className="site-container">
          <p>{interpolate(t("footer.copyright"), { year })}</p>
        </div>
      </div>
    </footer>
  );
}
