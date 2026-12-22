/**
 * Site menu — edit this file while the WordPress site is being built.
 *
 * How to add or nest items
 * 1. Add an object to `siteMenu` below.
 * 2. `labelKey` must already exist in `src/lib/i18n/translations.ts` under
 *    BOTH `en.nav` and `es.nav` (example: "nav.soil"). Never put display
 *    text in this file.
 * 3. `href` can be an app path ("/soil") or a full URL
 *    ("https://highbrixcalc.com/faq/"). Full URLs open as normal links.
 * 4. Nest items by adding a `children` array. Nested items appear under
 *    that primary item (desktop dropdown, indented on mobile).
 *
 * Example — primary item with nested calculators:
 *
 *   {
 *     labelKey: "nav.calculators",
 *     href: "https://calculator.highbrixcalc.com/",
 *     children: [
 *       { labelKey: "nav.soil", href: "/soil" },
 *       { labelKey: "nav.brix", href: "/brix" },
 *       { labelKey: "nav.foliar", href: "/foliar" },
 *     ],
 *   }
 *
 * App Home stays in this menu until the WordPress home page replaces it.
 * Remove the Home item later; do not delete the `/` route until Diane asks.
 */

export type SiteMenuItem = {
  /** Translation key, e.g. "nav.soil". Must exist in en and es. */
  labelKey: string;
  /** App path or absolute URL. */
  href: string;
  /** Optional nested items shown under this primary item. */
  children?: SiteMenuItem[];
};

export const siteMenu: SiteMenuItem[] = [
  { labelKey: "nav.home", href: "/" },
  { labelKey: "nav.website", href: "https://highbrixcalc.com" },
  {
    labelKey: "nav.calculators",
    href: "/soil",
    children: [
      { labelKey: "nav.soil", href: "/soil" },
      { labelKey: "nav.brix", href: "/brix" },
      { labelKey: "nav.foliar", href: "/foliar" },
    ],
  },
];

export function isExternalHref(href: string): boolean {
  return href.startsWith("https://") || href.startsWith("http://");
}

export function menuItemIsActive(item: SiteMenuItem, pathname: string): boolean {
  if (item.children?.some((child) => menuItemIsActive(child, pathname))) {
    return true;
  }
  if (isExternalHref(item.href)) {
    return false;
  }
  if (item.href === "/") {
    return pathname === "/";
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

/** Every labelKey used by the menu, including nested items. */
export function collectMenuLabelKeys(
  items: SiteMenuItem[] = siteMenu,
): string[] {
  const keys: string[] = [];
  for (const item of items) {
    keys.push(item.labelKey);
    if (item.children?.length) {
      keys.push(...collectMenuLabelKeys(item.children));
    }
  }
  return keys;
}
