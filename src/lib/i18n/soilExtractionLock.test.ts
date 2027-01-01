import { describe, expect, it } from "vitest";
import { lookupTranslation, translations } from "@/lib/i18n/translations";

describe("soil extraction lock copy", () => {
  it("keeps the exact English lock message and caveat", () => {
    expect(
      lookupTranslation(translations.en, "soil.form.extractionUnsupported"),
    ).toBe(
      "Not supported — this calculator is calibrated for Morgan extraction only. Mehlich-3, Bray, and Olsen reports use different baselines and cannot be used here.",
    );
    expect(lookupTranslation(translations.en, "soil.form.morganTargetsNote")).toBe(
      "Morgan extraction only. Mehlich-3, Bray, and Olsen reports use different baselines and are not supported.",
    );
  });

  it("provides matching Spanish lock copy", () => {
    expect(
      lookupTranslation(translations.es, "soil.form.extractionUnsupported"),
    ).toBe(
      "No compatible — esta calculadora está calibrada solo para extracción Morgan. Los informes Mehlich-3, Bray y Olsen usan bases distintas y no se pueden usar aquí.",
    );
    expect(lookupTranslation(translations.es, "soil.form.morganTargetsNote")).toBe(
      "Solo extracción Morgan. Los informes Mehlich-3, Bray y Olsen usan bases distintas y no son compatibles.",
    );
  });
});
