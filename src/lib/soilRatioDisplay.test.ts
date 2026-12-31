import { describe, expect, it } from "vitest";
import { lookupTranslation, translations } from "@/lib/i18n/translations";
import {
  displayPkRatioAlert,
  formatNo3ToNh4Ratio,
  labPhosphateLabelKey,
  labPotashLabelKey,
  pkRatioLabelKey,
  toDisplayPToK,
} from "@/lib/soilRatioDisplay";

describe("formatNo3ToNh4Ratio", () => {
  it("formats a 1:1 ratio to one decimal", () => {
    expect(formatNo3ToNh4Ratio(40, 40)).toBe("1.0:1");
  });

  it("formats non-1 ratios to one decimal", () => {
    expect(formatNo3ToNh4Ratio(80, 40)).toBe("2.0:1");
    expect(formatNo3ToNh4Ratio(30, 40)).toBe("0.8:1");
  });

  it("returns an em dash when NH₄ is zero or missing", () => {
    expect(formatNo3ToNh4Ratio(40, 0)).toBe("—");
    expect(formatNo3ToNh4Ratio(40, Number.NaN)).toBe("—");
    expect(formatNo3ToNh4Ratio(40, Number.POSITIVE_INFINITY)).toBe("—");
  });

  it("returns an em dash when NO₃ is non-finite", () => {
    expect(formatNo3ToNh4Ratio(Number.NaN, 40)).toBe("—");
  });
});

describe("P/K basis display", () => {
  it("keeps oxide field labels and switches them for elemental", () => {
    expect(labPhosphateLabelKey("oxide")).toBe("soil.form.phosphate");
    expect(labPotashLabelKey("oxide")).toBe("soil.form.potash");
    expect(labPhosphateLabelKey("elemental")).toBe(
      "soil.form.phosphorusElemental",
    );
    expect(labPotashLabelKey("elemental")).toBe("soil.form.potassiumElemental");
    expect(lookupTranslation(translations.en, "soil.form.phosphate")).toBe(
      "Phosphate P₂O₅",
    );
    expect(lookupTranslation(translations.en, "soil.form.potash")).toBe(
      "Potash K₂O",
    );
    expect(
      lookupTranslation(translations.en, "soil.form.phosphorusElemental"),
    ).toBe("Phosphorus (P, elemental)");
    expect(
      lookupTranslation(translations.en, "soil.form.potassiumElemental"),
    ).toBe("Potassium (K, elemental)");
    expect(
      lookupTranslation(translations.es, "soil.form.phosphorusElemental"),
    ).toBe("Fósforo (P, elemental)");
    expect(
      lookupTranslation(translations.es, "soil.form.potassiumElemental"),
    ).toBe("Potasio (K, elemental)");
  });

  it("labels the ratio line with the selected basis", () => {
    expect(pkRatioLabelKey("oxide")).toBe("soil.result.pkRatioOxide");
    expect(pkRatioLabelKey("elemental")).toBe("soil.result.pkRatioElemental");
    expect(lookupTranslation(translations.en, "soil.result.pkRatioOxide")).toBe(
      "P₂O₅:K₂O (oxide)",
    );
    expect(
      lookupTranslation(translations.en, "soil.result.pkRatioElemental"),
    ).toBe("P:K (elemental)");
    expect(lookupTranslation(translations.es, "soil.result.pkRatioOxide")).toBe(
      "P₂O₅:K₂O (óxido)",
    );
    expect(
      lookupTranslation(translations.es, "soil.result.pkRatioElemental"),
    ).toBe("P:K (elemental)");
  });

  it("keeps the oxide P:K number and rescales it for elemental display", () => {
    expect(toDisplayPToK(2.3, "oxide")).toBe(2.3);
    expect(toDisplayPToK(2.3, "elemental")).toBe(1.2);
    expect(toDisplayPToK(null, "elemental")).toBeNull();
  });

  it("rewrites only the elemental alert wording", () => {
    const tEn = (key: string) =>
      lookupTranslation(translations.en, key) ?? key;
    const tEs = (key: string) =>
      lookupTranslation(translations.es, key) ?? key;
    const oxideMessage =
      "P₂O₅:K₂O ratio is 1.2:1 — below the 2:1 row crop target. Favor phosphate before potash.";

    expect(
      displayPkRatioAlert({
        code: "pk_ratio_low",
        oxideMessage,
        pkReportingForm: "oxide",
        oxidePToK: 1.2,
        phosphateDeficit: 100,
        cropType: "row_crop",
        t: tEn,
      }),
    ).toBe(oxideMessage);

    expect(
      displayPkRatioAlert({
        code: "pk_ratio_low",
        oxideMessage,
        pkReportingForm: "elemental",
        oxidePToK: 1.2,
        phosphateDeficit: 100,
        cropType: "row_crop",
        t: tEn,
      }),
    ).toBe(
      "P:K ratio is 0.6:1 — below the 1:1 row crop target. Favor phosphate before potash.",
    );

    expect(
      displayPkRatioAlert({
        code: "pk_ratio_low",
        oxideMessage,
        pkReportingForm: "elemental",
        oxidePToK: 1.2,
        phosphateDeficit: 0,
        cropType: "row_crop",
        t: tEs,
      }),
    ).toBe(
      "La proporción P:K es 0.6:1 — bajo el objetivo. El fósforo es adecuado pero el potasio es excesivo. No agregues fosfato; reduce los aportes de potasio.",
    );
  });
});
