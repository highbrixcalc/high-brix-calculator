import { describe, expect, it } from "vitest";
import { lookupTranslation, translations } from "@/lib/i18n/translations";

describe("lab trace blank placeholder copy", () => {
  it("shows English not-tested copy for a blank lab trace field", () => {
    expect(lookupTranslation(translations.en, "soil.form.traceNotTested")).toBe(
      "not tested",
    );
  });

  it("shows matching Spanish not-tested copy", () => {
    expect(lookupTranslation(translations.es, "soil.form.traceNotTested")).toBe(
      "no analizado",
    );
  });
});
