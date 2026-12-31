/**
 * Display helpers for Soil Energy & ratios badges.
 * Pure formatting only — does not change engine math or targets.
 */

import {
  ELEMENTAL_K_TO_K2O,
  ELEMENTAL_P_TO_P2O5,
  displayTargetPToK,
  type PkReportingForm,
} from "@/lib/labAdapter";
import { interpolate } from "@/lib/i18n/translations";
import type { CropType } from "@/lib/soilCalculator";

/**
 * Format NO₃:NH₄ as "X.X:1" from lbs/acre (or ppm-converted) nutrient values.
 * Returns "—" when NH₄ is missing, non-finite, or zero.
 */
export function formatNo3ToNh4Ratio(
  nitrateNo3: number,
  ammoniumNh4: number,
): string {
  if (!Number.isFinite(ammoniumNh4) || ammoniumNh4 === 0) {
    return "—";
  }
  if (!Number.isFinite(nitrateNo3)) {
    return "—";
  }
  return `${(nitrateNo3 / ammoniumNh4).toFixed(1)}:1`;
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

/**
 * Convert an engine oxide P:K ratio into the grower-facing basis.
 * Oxide keeps the engine number. Elemental rescales with the same
 * P↔P₂O₅ and K↔K₂O factors the lab adapter already uses.
 */
export function toDisplayPToK(
  oxidePToK: number | null,
  pkReportingForm: PkReportingForm = "oxide",
): number | null {
  if (oxidePToK === null || !Number.isFinite(oxidePToK)) {
    return null;
  }
  if (pkReportingForm !== "elemental") {
    return oxidePToK;
  }
  return round1(oxidePToK * (ELEMENTAL_K_TO_K2O / ELEMENTAL_P_TO_P2O5));
}

export function pkRatioLabelKey(
  pkReportingForm: PkReportingForm = "oxide",
): string {
  return pkReportingForm === "elemental"
    ? "soil.result.pkRatioElemental"
    : "soil.result.pkRatioOxide";
}

export function pkTargetLabelKey(
  pkReportingForm: PkReportingForm = "oxide",
): string {
  return pkReportingForm === "elemental"
    ? "soil.result.targetPkElemental"
    : "soil.result.targetPkOxide";
}

export function labPhosphateLabelKey(
  pkReportingForm: PkReportingForm = "oxide",
): string {
  return pkReportingForm === "elemental"
    ? "soil.form.phosphorusElemental"
    : "soil.form.phosphate";
}

export function labPotashLabelKey(
  pkReportingForm: PkReportingForm = "oxide",
): string {
  return pkReportingForm === "elemental"
    ? "soil.form.potassiumElemental"
    : "soil.form.potash";
}

type Translate = (key: string) => string;

/**
 * Rewrite the P/K ratio alert for the selected reporting form.
 * Oxide keeps the engine wording. Elemental restates the same alert
 * with a P:K ratio and the elemental crop target. Math is unchanged.
 */
export function displayPkRatioAlert(args: {
  code: string;
  oxideMessage: string;
  pkReportingForm: PkReportingForm;
  oxidePToK: number | null;
  phosphateDeficit: number;
  cropType: CropType;
  t: Translate;
}): string {
  if (args.code !== "pk_ratio_low" || args.pkReportingForm !== "elemental") {
    return args.oxideMessage;
  }

  const displayRatio = toDisplayPToK(args.oxidePToK, "elemental");
  if (displayRatio === null) {
    return args.oxideMessage;
  }

  const ratio = String(displayRatio);
  if (args.phosphateDeficit > 0) {
    return interpolate(args.t("soil.engine.warn.pkRatioLowFavorPElemental"), {
      ratio,
      target: String(displayTargetPToK(args.cropType, "elemental")),
      crop: args.t(
        args.cropType === "forage"
          ? "soil.engine.crop.forage"
          : "soil.engine.crop.rowCrop",
      ),
    });
  }

  return interpolate(args.t("soil.engine.warn.pkRatioLowExcessKElemental"), {
    ratio,
  });
}

function cropPkPhraseKeys(cropType: CropType): {
  oxidePk: string;
  oxideFramework: string;
  elementalPk: string;
  elementalFramework: string;
} {
  if (cropType === "forage") {
    return {
      oxidePk: "soil.engine.crop.foragePk",
      oxideFramework: "soil.engine.crop.forageFramework",
      elementalPk: "soil.engine.crop.foragePkElemental",
      elementalFramework: "soil.engine.crop.forageFrameworkElemental",
    };
  }
  return {
    oxidePk: "soil.engine.crop.rowCropPk",
    oxideFramework: "soil.engine.crop.rowCropFramework",
    elementalPk: "soil.engine.crop.rowCropPkElemental",
    elementalFramework: "soil.engine.crop.rowCropFrameworkElemental",
  };
}

/**
 * Rewrite remaining engine P/K target phrases for the selected basis.
 * Oxide keeps 2:1 / 4:1. Elemental uses 1:1 / 2:1. Math is unchanged.
 */
export function displayPkBasisCopy(
  text: string,
  pkReportingForm: PkReportingForm,
  cropType: CropType,
  t: Translate,
): string {
  if (pkReportingForm !== "elemental") {
    return text;
  }
  const keys = cropPkPhraseKeys(cropType);
  return text
    .replaceAll(t(keys.oxidePk), t(keys.elementalPk))
    .replaceAll(t(keys.oxideFramework), t(keys.elementalFramework));
}
