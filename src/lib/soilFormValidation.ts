/**
 * Soil form required-field checks for Lab and LaMotte DIY.
 * Blank required readings block calculation. Typed 0 is a real reading.
 * Trace minerals stay optional and are not validated here.
 */

import type { DiyErgsSource } from "@/lib/diyAdapter";

/** Accept comma decimals ("5,2") used by some locales/keyboards. */
export function normalizeSoilDecimal(v: string): string {
  const t = v.trim();
  if (/^-?\d+,\d+$/.test(t)) return t.replace(",", ".");
  return t;
}

/** Parse a non-empty numeric field. Empty → null. Invalid → null. */
export function parseSoilNumber(v: string): number | null {
  const t = v.trim();
  if (t === "") return null;
  const n = Number(normalizeSoilDecimal(t));
  return Number.isFinite(n) ? n : null;
}

export type SoilFormErrorKey =
  | "soil.errors.phRange"
  | "soil.errors.requiredFields"
  | "soil.errors.ergsReading"
  | "soil.errors.conductivityReading"
  | "soil.errors.nutrientsNonNegative";

export interface LabRequiredFields {
  pH: string;
  calcium: string;
  magnesium: string;
  phosphateP2o5: string;
  potashK2o: string;
  nitrateNo3: string;
  ammoniumNh4: string;
  ergs: string;
}

/** Lab required readings start blank. Traces stay empty and optional. */
export const LAB_EMPTY_FIELDS: LabRequiredFields & {
  boron: string;
  copper: string;
  iron: string;
  manganese: string;
  zinc: string;
} = {
  pH: "",
  calcium: "",
  magnesium: "",
  phosphateP2o5: "",
  potashK2o: "",
  nitrateNo3: "",
  ammoniumNh4: "",
  ergs: "",
  boron: "",
  copper: "",
  iron: "",
  manganese: "",
  zinc: "",
};

export interface LabRequiredValues {
  pH: number;
  calcium: number;
  magnesium: number;
  phosphate: number;
  potash: number;
  nitrateNo3: number;
  ammoniumNh4: number;
  ergs: number;
}

export interface DiyRequiredFields {
  diyPh: string;
  diyEc: string;
  diyMagnesium: string;
  diyCalcium: string;
  diyPhosphate: string;
  diyPotash: string;
  diyNitrate: string;
  diyAmmonia: string;
}

/** DIY required readings start blank, including pH, nitrogen, and EC/ERGS. */
export const DIY_EMPTY_FIELDS: DiyRequiredFields & {
  diyCopper: string;
  diyIron: string;
  diyManganese: string;
} = {
  diyPh: "",
  diyEc: "",
  diyMagnesium: "",
  diyCalcium: "",
  diyPhosphate: "",
  diyPotash: "",
  diyNitrate: "",
  diyAmmonia: "",
  diyCopper: "",
  diyIron: "",
  diyManganese: "",
};

export interface DiyRequiredValues {
  diyPh: number;
  diyEc: number;
  diyMagnesium: number;
  diyCalcium: number;
  diyPhosphate: number;
  diyPotash: number;
  diyNitrate: number;
  diyAmmonia: number;
}

export type SoilFormValidation<T> =
  | { ok: true; values: T }
  | { ok: false; errorKey: SoilFormErrorKey };

function inPhRange(n: number): boolean {
  return Number.isFinite(n) && n >= 0 && n <= 14;
}

function requiredNumbers(
  raw: Record<string, string>,
): Record<string, number> | null {
  const parsed: Record<string, number> = {};
  for (const [key, value] of Object.entries(raw)) {
    const n = parseSoilNumber(value);
    if (n === null) return null;
    parsed[key] = n;
  }
  return parsed;
}

export function validateLabRequiredFields(
  fields: LabRequiredFields,
): SoilFormValidation<LabRequiredValues> {
  const parsed = requiredNumbers({
    pH: fields.pH,
    calcium: fields.calcium,
    magnesium: fields.magnesium,
    phosphate: fields.phosphateP2o5,
    potash: fields.potashK2o,
    nitrateNo3: fields.nitrateNo3,
    ammoniumNh4: fields.ammoniumNh4,
    ergs: fields.ergs,
  });
  if (!parsed) {
    return { ok: false, errorKey: "soil.errors.requiredFields" };
  }
  if (!inPhRange(parsed.pH)) {
    return { ok: false, errorKey: "soil.errors.phRange" };
  }
  return {
    ok: true,
    values: {
      pH: parsed.pH,
      calcium: parsed.calcium,
      magnesium: parsed.magnesium,
      phosphate: parsed.phosphate,
      potash: parsed.potash,
      nitrateNo3: parsed.nitrateNo3,
      ammoniumNh4: parsed.ammoniumNh4,
      ergs: parsed.ergs,
    },
  };
}

export function isDiyErgsSourceChosen(
  source: string,
): source is Exclude<DiyErgsSource, "not_measured"> {
  return source === "ec_pen" || source === "direct_ergs";
}

export function validateDiyRequiredFields(
  fields: DiyRequiredFields,
  source: string,
): SoilFormValidation<DiyRequiredValues> {
  if (!isDiyErgsSourceChosen(source)) {
    return { ok: false, errorKey: "soil.errors.requiredFields" };
  }

  const parsed = requiredNumbers({
    diyPh: fields.diyPh,
    diyEc: fields.diyEc,
    diyMagnesium: fields.diyMagnesium,
    diyCalcium: fields.diyCalcium,
    diyPhosphate: fields.diyPhosphate,
    diyPotash: fields.diyPotash,
    diyNitrate: fields.diyNitrate,
    diyAmmonia: fields.diyAmmonia,
  });
  if (!parsed) {
    return { ok: false, errorKey: "soil.errors.requiredFields" };
  }
  if (!inPhRange(parsed.diyPh)) {
    return { ok: false, errorKey: "soil.errors.phRange" };
  }
  if (!(parsed.diyEc >= 0)) {
    return {
      ok: false,
      errorKey:
        source === "direct_ergs"
          ? "soil.errors.ergsReading"
          : "soil.errors.conductivityReading",
    };
  }
  if (
    !(parsed.diyMagnesium >= 0) ||
    !(parsed.diyCalcium >= 0) ||
    !(parsed.diyPhosphate >= 0) ||
    !(parsed.diyPotash >= 0) ||
    !(parsed.diyNitrate >= 0) ||
    !(parsed.diyAmmonia >= 0)
  ) {
    return { ok: false, errorKey: "soil.errors.nutrientsNonNegative" };
  }

  return {
    ok: true,
    values: {
      diyPh: parsed.diyPh,
      diyEc: parsed.diyEc,
      diyMagnesium: parsed.diyMagnesium,
      diyCalcium: parsed.diyCalcium,
      diyPhosphate: parsed.diyPhosphate,
      diyPotash: parsed.diyPotash,
      diyNitrate: parsed.diyNitrate,
      diyAmmonia: parsed.diyAmmonia,
    },
  };
}
