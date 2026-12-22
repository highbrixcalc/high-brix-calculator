import { describe, expect, it } from "vitest";
import { lookupTranslation, translations } from "@/lib/i18n/translations";
import {
  collectMenuLabelKeys,
  isExternalHref,
  menuItemIsActive,
  siteMenu,
} from "./siteMenu";

describe("siteMenu", () => {
  it("keeps app Home, links to the WordPress site, and nests calculator tabs", () => {
    const keys = collectMenuLabelKeys();
    expect(keys).toContain("nav.home");
    expect(keys).toContain("nav.website");
    expect(keys).toContain("nav.calculators");
    expect(keys).toContain("nav.soil");
    expect(keys).toContain("nav.brix");
    expect(keys).toContain("nav.foliar");

    const calculators = siteMenu.find((item) => item.labelKey === "nav.calculators");
    expect(calculators?.children?.map((child) => child.href)).toEqual([
      "/soil",
      "/brix",
      "/foliar",
    ]);
  });

  it("has English and Spanish labels for every menu key", () => {
    for (const key of collectMenuLabelKeys()) {
      expect(lookupTranslation(translations.en, key), key).toBeTruthy();
      expect(lookupTranslation(translations.es, key), key).toBeTruthy();
    }
  });

  it("marks calculator parents active on nested routes", () => {
    const calculators = siteMenu.find((item) => item.labelKey === "nav.calculators");
    expect(calculators).toBeTruthy();
    expect(menuItemIsActive(calculators!, "/soil")).toBe(true);
    expect(menuItemIsActive(calculators!, "/")).toBe(false);
    expect(isExternalHref("https://highbrixcalc.com")).toBe(true);
    expect(isExternalHref("/soil")).toBe(false);
  });
});
