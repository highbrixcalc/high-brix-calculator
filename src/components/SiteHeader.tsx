"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { useLanguage, type Lang } from "@/lib/i18n/LanguageContext";
import {
  isExternalHref,
  menuItemIsActive,
  siteMenu,
  type SiteMenuItem,
} from "@/lib/nav/siteMenu";

const LANGS: Lang[] = ["en", "es"];

function MenuLink({
  item,
  active,
  className,
  onNavigate,
}: {
  item: SiteMenuItem;
  active: boolean;
  className: string;
  onNavigate?: () => void;
}) {
  const { t } = useLanguage();
  const label = t(item.labelKey);

  if (isExternalHref(item.href)) {
    return (
      <a href={item.href} className={className} onClick={onNavigate}>
        {label}
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      className={className}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
    >
      {label}
    </Link>
  );
}

function DesktopItem({ item, pathname }: { item: SiteMenuItem; pathname: string }) {
  const { t } = useLanguage();
  const active = menuItemIsActive(item, pathname);
  const [open, setOpen] = useState(false);
  const menuId = useId();

  if (!item.children?.length) {
    return (
      <li>
        <MenuLink
          item={item}
          active={active}
          className={`site-nav-link${active ? " is-active" : ""}`}
        />
      </li>
    );
  }

  return (
    <li
      className={`site-nav-parent${active ? " is-active" : ""}${open ? " is-open" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <MenuLink
        item={item}
        active={active}
        className={`site-nav-link${active ? " is-active" : ""}`}
      />
      <button
        type="button"
        className="site-nav-caret"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={t("nav.submenu")}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="site-nav-caret-icon" aria-hidden />
      </button>
      <ul id={menuId} className="site-nav-submenu">
        {item.children.map((child) => {
          const childActive = menuItemIsActive(child, pathname);
          return (
            <li key={`${child.labelKey}-${child.href}`}>
              <MenuLink
                item={child}
                active={childActive}
                className={`site-nav-sublink${childActive ? " is-active" : ""}`}
              />
            </li>
          );
        })}
      </ul>
    </li>
  );
}

function MobileItem({
  item,
  pathname,
  onNavigate,
}: {
  item: SiteMenuItem;
  pathname: string;
  onNavigate: () => void;
}) {
  const active = menuItemIsActive(item, pathname);

  return (
    <li>
      <MenuLink
        item={item}
        active={active && !item.children?.length}
        className={`site-nav-mobile-link${active ? " is-active" : ""}`}
        onNavigate={onNavigate}
      />
      {item.children?.length ? (
        <ul className="site-nav-mobile-sub">
          {item.children.map((child) => {
            const childActive = menuItemIsActive(child, pathname);
            return (
              <li key={`${child.labelKey}-${child.href}`}>
                <MenuLink
                  item={child}
                  active={childActive}
                  className={`site-nav-mobile-link is-child${childActive ? " is-active" : ""}`}
                  onNavigate={onNavigate}
                />
              </li>
            );
          })}
        </ul>
      ) : null}
    </li>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="site-container site-header-bar">
        <Link href="/" className="site-logo">
          <Image
            src="/high-brix-logo.png"
            alt={t("nav.logo")}
            width={3170}
            height={426}
            priority
          />
        </Link>

        <nav className="site-nav-desktop" aria-label={t("nav.primary")}>
          <ul className="site-nav-list">
            {siteMenu.map((item) => (
              <DesktopItem
                key={`${item.labelKey}-${item.href}`}
                item={item}
                pathname={pathname}
              />
            ))}
          </ul>
        </nav>

        <div className="site-header-tools">
          <div className="site-lang" role="group" aria-label={t("nav.language")}>
            {LANGS.map((code, index) => (
              <span key={code} className="site-lang-item">
                {index > 0 ? (
                  <span className="site-lang-sep" aria-hidden>
                    |
                  </span>
                ) : null}
                <button
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={lang === code ? "is-active" : undefined}
                >
                  {code}
                </button>
              </span>
            ))}
          </div>
          <button
            type="button"
            className="site-menu-toggle"
            aria-expanded={mobileOpen}
            aria-controls="site-mobile-nav"
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? t("nav.closeMenu") : t("nav.openMenu")}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="site-mobile-nav"
          className="site-nav-mobile"
          aria-label={t("nav.primary")}
        >
          <ul>
            {siteMenu.map((item) => (
              <MobileItem
                key={`${item.labelKey}-${item.href}`}
                item={item}
                pathname={pathname}
                onNavigate={() => setMobileOpen(false)}
              />
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
