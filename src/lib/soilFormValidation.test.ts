import { describe, expect, it } from "vitest";
import { lookupTranslation, translations } from "@/lib/i18n/translations";
import { classifyErgs } from "@/lib/soilCalculator";
import {
  fromDiy,
  normalizeEcToRbtiConductivity,
  resolveDiyErgs,
} from "@/lib/diyAdapter";
import {
  DIY_EMPTY_FIELDS,
  LAB_EMPTY_FIELDS,
  validateDiyRequiredFields,
  validateLabRequiredFields,
} from "./soilFormValidation";

const labFilled = {
  pH: "6.4",
  calcium: "4000",
  magnesium: "570",
  phosphateP2o5: "400",
  potashK2o: "200",
  nitrateNo3: "40",
  ammoniumNh4: "40",
  ergs: "400",
};

const diyFilled = {
  diyPh: "6.4",
  diyEc: "400",
  diyMagnesium: "570",
  diyCalcium: "4000",
  diyPhosphate: "400",
  diyPotash: "200",
  diyNitrate: "40",
  diyAmmonia: "40",
};

describe("starting required fields", () => {
  it("starts every lab required field blank", () => {
    expect(LAB_EMPTY_FIELDS.pH).toBe("");
    expect(LAB_EMPTY_FIELDS.calcium).toBe("");
    expect(LAB_EMPTY_FIELDS.magnesium).toBe("");
    expect(LAB_EMPTY_FIELDS.phosphateP2o5).toBe("");
    expect(LAB_EMPTY_FIELDS.potashK2o).toBe("");
    expect(LAB_EMPTY_FIELDS.nitrateNo3).toBe("");
    expect(LAB_EMPTY_FIELDS.ammoniumNh4).toBe("");
    expect(LAB_EMPTY_FIELDS.ergs).toBe("");
    expect(validateLabRequiredFields(LAB_EMPTY_FIELDS)).toEqual({
      ok: false,
      errorKey: "soil.errors.requiredFields",
    });
  });

  it("starts every DIY required field blank", () => {
    expect(DIY_EMPTY_FIELDS.diyPh).toBe("");
    expect(DIY_EMPTY_FIELDS.diyCalcium).toBe("");
    expect(DIY_EMPTY_FIELDS.diyMagnesium).toBe("");
    expect(DIY_EMPTY_FIELDS.diyPhosphate).toBe("");
    expect(DIY_EMPTY_FIELDS.diyPotash).toBe("");
    expect(DIY_EMPTY_FIELDS.diyNitrate).toBe("");
    expect(DIY_EMPTY_FIELDS.diyAmmonia).toBe("");
    expect(DIY_EMPTY_FIELDS.diyEc).toBe("");
    expect(validateDiyRequiredFields(DIY_EMPTY_FIELDS, "ec_pen")).toEqual({
      ok: false,
      errorKey: "soil.errors.requiredFields",
    });
  });
});

describe("lab required fields", () => {
  it("accepts a complete lab report", () => {
    const result = validateLabRequiredFields(labFilled);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.values.calcium).toBe(4000);
      expect(result.values.ergs).toBe(400);
    }
  });

  it("accepts typed 0 on every required lab field", () => {
    const result = validateLabRequiredFields({
      ...labFilled,
      pH: "0",
      calcium: "0",
      magnesium: "0",
      phosphateP2o5: "0",
      potashK2o: "0",
      nitrateNo3: "0",
      ammoniumNh4: "0",
      ergs: "0",
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.values.pH).toBe(0);
      expect(result.values.calcium).toBe(0);
      expect(result.values.magnesium).toBe(0);
      expect(result.values.phosphate).toBe(0);
      expect(result.values.potash).toBe(0);
      expect(result.values.nitrateNo3).toBe(0);
      expect(result.values.ammoniumNh4).toBe(0);
      expect(result.values.ergs).toBe(0);
    }
  });

  it.each([
    "pH",
    "calcium",
    "magnesium",
    "phosphateP2o5",
    "potashK2o",
    "nitrateNo3",
    "ammoniumNh4",
    "ergs",
  ] as const)("blocks a blank lab %s", (key) => {
    const result = validateLabRequiredFields({ ...labFilled, [key]: "" });
    expect(result).toEqual({
      ok: false,
      errorKey: "soil.errors.requiredFields",
    });
  });

  it("does not treat a blank lab nitrogen field as zero", () => {
    expect(
      validateLabRequiredFields({ ...labFilled, nitrateNo3: "" }).ok,
    ).toBe(false);
    expect(
      validateLabRequiredFields({ ...labFilled, ammoniumNh4: "" }).ok,
    ).toBe(false);
  });
});

describe("DIY required fields", () => {
  it("accepts a complete DIY reading with a chosen EC source", () => {
    const result = validateDiyRequiredFields(diyFilled, "ec_pen");
    expect(result.ok).toBe(true);
  });

  it("accepts typed 0 on DIY required nutrients and EC", () => {
    const result = validateDiyRequiredFields(
      {
        ...diyFilled,
        diyPh: "0",
        diyCalcium: "0",
        diyMagnesium: "0",
        diyPhosphate: "0",
        diyPotash: "0",
        diyNitrate: "0",
        diyAmmonia: "0",
        diyEc: "0",
      },
      "ec_pen",
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.values.diyPh).toBe(0);
      expect(result.values.diyCalcium).toBe(0);
      expect(result.values.diyEc).toBe(0);
    }
  });

  it.each([
    "diyPh",
    "diyEc",
    "diyMagnesium",
    "diyCalcium",
    "diyPhosphate",
    "diyPotash",
    "diyNitrate",
    "diyAmmonia",
  ] as const)("blocks a blank DIY %s", (key) => {
    const result = validateDiyRequiredFields(
      { ...diyFilled, [key]: "" },
      "ec_pen",
    );
    expect(result).toEqual({
      ok: false,
      errorKey: "soil.errors.requiredFields",
    });
  });

  it("blocks a missing or skipped ERGS source even when EC has a value", () => {
    expect(validateDiyRequiredFields(diyFilled, "").ok).toBe(false);
    expect(validateDiyRequiredFields(diyFilled, "not_measured")).toEqual({
      ok: false,
      errorKey: "soil.errors.requiredFields",
    });
  });
});

describe("required-field copy", () => {
  it("has matching English and Spanish validation messages", () => {
    expect(
      lookupTranslation(translations.en, "soil.errors.requiredFields"),
    ).toBe(
      "pH, calcium, magnesium, phosphate, potash, nitrate, ammonium, and ERGS are required. Enter 0 only when that is the measured reading.",
    );
    expect(
      lookupTranslation(translations.es, "soil.errors.requiredFields"),
    ).toBe(
      "pH, calcio, magnesio, fosfato, potasio, nitrato, amonio y ERGS son obligatorios. Ingresa 0 solo cuando esa sea la lectura medida.",
    );
  });
});

describe("DIY EC conversion uses the Lab ERGS bands", () => {
  it("classifies converted µS/cm on the same bands as lab ERGS", () => {
    const cases: Array<[number, ReturnType<typeof classifyErgs>["zone"]]> = [
      [0, "low_energy"],
      [199, "low_energy"],
      [200, "optimal"],
      [600, "optimal"],
      [601, "elevated"],
      [999, "elevated"],
      [1000, "salt_toxicity"],
    ];
    for (const [ec, zone] of cases) {
      const ergs = resolveDiyErgs("ec_pen", ec, "uS/cm");
      expect(ergs).toBe(normalizeEcToRbtiConductivity(ec, "uS/cm"));
      expect(classifyErgs(ec).zone).toBe(zone);
      expect(classifyErgs(ergs!).zone).toBe(zone);
      const input = fromDiy({
        diyPh: 6.4,
        diyErgsSource: "ec_pen",
        diyEc: ec,
        diyEcUnit: "uS/cm",
        diyMagnesium: 570,
        diyCalcium: 4000,
        diyPhosphate: 400,
        diyPotash: 200,
        diyNitrate: 40,
        diyAmmonia: 40,
        cropType: "row_crop",
      });
      expect(input.ergs).toBe(ec);
    }
  });
});
