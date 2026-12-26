import { describe, expect, it } from "vitest";
import { lookupTranslation, translations } from "@/lib/i18n/translations";
import {
  collectMenuLabelKeys,
  isExternalHref,
  menuItemIsActive,
  siteMenu,
} from "./siteMenu";

describe("siteMenu", () => {
  it("matches the WordPress top menu and nests calculator tabs", () => {
    const keys = collectMenuLabelKeys();
    expect(keys).toEqual([
      "nav.home",
      "nav.about",
      "nav.calculators",
      "nav.soil",
      "nav.brix",
      "nav.foliar",
      "nav.faq",
      "nav.contact",
    ]);

    expect(siteMenu.find((item) => item.labelKey === "nav.home")?.href).toBe(
      "https://highbrixcalc.com/",
    );

    const calculators = siteMenu.find((item) => item.labelKey === "nav.calculators");
    expect(calculators?.href).toBe("/");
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

  it("marks calculator parents active on the home route and nested routes", () => {
    const calculators = siteMenu.find((item) => item.labelKey === "nav.calculators");
    expect(calculators).toBeTruthy();
    expect(menuItemIsActive(calculators!, "/")).toBe(true);
    expect(menuItemIsActive(calculators!, "/soil")).toBe(true);
    expect(menuItemIsActive(calculators!, "/about")).toBe(false);
    expect(isExternalHref("https://highbrixcalc.com")).toBe(true);
    expect(isExternalHref("/soil")).toBe(false);
  });
});
