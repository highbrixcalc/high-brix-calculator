"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { useLanguage, type Lang } from "@/lib/i18n/LanguageContext";
import {
  isExternalHref,
  menuItemIsActive,
  siteMenu,
  type SiteMenuItem,
} from "@/lib/nav/siteMenu";

const LANGS: Lang[] = ["en", "es"];
const DESKTOP_MENU_QUERY = "(min-width: 1240px)";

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

function LanguageSwitch({ className }: { className: string }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className={className} role="group" aria-label={t("nav.language")}>
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={lang === code ? "is-active" : undefined}
        >
          {code}
        </button>
      ))}
    </div>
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
  const { t } = useLanguage();
  const active = menuItemIsActive(item, pathname);
  const submenuId = useId();
  const [submenuOpen, setSubmenuOpen] = useState(true);

  return (
    <li className={item.children?.length ? "has-submenu" : undefined}>
      <div className="site-side-row">
        <MenuLink
          item={item}
          active={active && !item.children?.length}
          className={`site-side-link${active ? " is-active" : ""}`}
          onNavigate={onNavigate}
        />
        {item.children?.length ? (
          <button
            type="button"
            className="site-side-submenu-toggle"
            aria-expanded={submenuOpen}
            aria-controls={submenuId}
            aria-label={submenuOpen ? t("nav.hideSubmenu") : t("nav.submenu")}
            onClick={() => setSubmenuOpen((value) => !value)}
          >
            <span aria-hidden>{submenuOpen ? "−" : "+"}</span>
          </button>
        ) : null}
      </div>
      {item.children?.length && submenuOpen ? (
        <ul id={submenuId} className="site-side-sub">
          {item.children.map((child) => {
            const childActive = menuItemIsActive(child, pathname);
            return (
              <li key={`${child.labelKey}-${child.href}`}>
                <MenuLink
                  item={child}
                  active={childActive}
                  className={`site-side-link is-child${childActive ? " is-active" : ""}`}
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
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_MENU_QUERY);
    const onChange = () => {
      if (media.matches) {
        setMenuOpen(false);
      }
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="site-container site-header-bar">
        <Link href="/" className="site-logo">
          <Image
            src="/logo-highbrixcalc-720.png"
            alt={t("nav.logo")}
            width={270}
            height={30}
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
          <LanguageSwitch className="site-lang" />
          <button
            ref={toggleRef}
            type="button"
            className="site-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-side-nav"
            aria-label={t("nav.openMenu")}
            onClick={() => setMenuOpen(true)}
          >
            <span className="site-menu-toggle-icon" aria-hidden>
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`site-side-overlay${menuOpen ? " is-open" : ""}`}
        hidden={!menuOpen}
        onClick={() => {
          setMenuOpen(false);
          toggleRef.current?.focus();
        }}
      />

      <nav
        id="site-side-nav"
        className={`site-side-nav${menuOpen ? " is-open" : ""}`}
        aria-label={t("nav.primary")}
        aria-hidden={!menuOpen}
        inert={!menuOpen ? true : undefined}
      >
        <div className="site-side-top">
          <button
            ref={closeButtonRef}
            type="button"
            className="site-side-close"
            aria-label={t("nav.closeMenu")}
            onClick={() => {
              setMenuOpen(false);
              toggleRef.current?.focus();
            }}
          >
            <span aria-hidden>×</span>
          </button>
        </div>
        <LanguageSwitch className="site-side-lang" />
        <ul className="site-side-list">
          {siteMenu.map((item) => (
            <MobileItem
              key={`${item.labelKey}-${item.href}`}
              item={item}
              pathname={pathname}
              onNavigate={() => setMenuOpen(false)}
            />
          ))}
        </ul>
      </nav>
    </header>
  );
}
