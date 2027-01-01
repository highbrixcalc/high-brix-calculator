# RBTI / Reams Soil Balancing Engine Specification

## 1. Core Extraction & Unit Rules
- **Supported Test Types:** Morgan Extraction (Lab) and LaMotte Soil Kit (DIY).
- **Extraction Guardrail:** Display a prominent warning if a user tries to enter Mehlich-3, Bray, or Olsen test results, as Reams' target thresholds are strictly calibrated for Morgan/LaMotte extraction.
- This soil calculator supports Morgan (Lab) only; the LaMotte DIY kit has a separate calculator.
- **Standard Unit Conversion:** 
  - Default internal calculation unit is **lbs/acre** (based on a standard 6-inch furrow slice = 2,000,000 lbs of soil).
  - If user enters **ppm**, convert using: `lbs_per_acre = ppm * 2`.
  - Output Toggle: Support displaying final amendment recommendations in **lbs/acre** OR **lbs/1,000 sq ft** (`lbs_per_1000_sqft = lbs_per_acre / 43.56`).

## 2. RBTI Ideal Soil Targets (lbs/acre)
- **Soil pH:** Ideal = `6.4` (Acceptable range: `6.2 - 6.8`).
- **Calcium (Ca):**
  - Minimum acceptable: `2,000 lbs/acre`
  - Ideal high-production target: `4,000 lbs/acre`
- **Magnesium (Mg):**
  - Target range: `285 - 570 lbs/acre`
  - **Strict Ratio Rule:** Maintain an approximate **7:1 Calcium-to-Magnesium ratio** (`Ca / Mg ≈ 7.0`).
  - **Dolomitic Lime Warning:** If `Mg >= 285 lbs/acre` OR `Ca:Mg ratio < 6.5`, strictly forbid Dolomitic Lime and warn the user that excess magnesium tightens soil and blocks calcium uptake.
- **Phosphate (P₂O₅):**
  - Ideal target: `400 lbs/acre` (Minimum: `200 lbs/acre`).
  - Preferred source: **Soft Rock Phosphate (Colloidal Phosphate)** (~20% total P₂O₅, ~3% available, ~20% Calcium) rather than acid-treated triple superphosphate.
- **Potash (K₂O):**
  - Row Crops / Vegetables / Fruits: `200 lbs/acre` max (Strict **2:1 Phosphate-to-Potash ratio** `P2O5 : K2O`).
  - Forages / Pastures / Hay: `100 lbs/acre` max (Strict **4:1 Phosphate-to-Potash ratio** `P2O5 : K2O`).
  - **Muriate of Potash Warning:** Never recommend Potassium Chloride (0-0-60). Recommend Potassium Sulfate (0-0-50) or composted manure/kelp only when Potash is below target.
  - Rationale: see docs/critical-mineral-ratios.md — vegetables/row crops need P₂O₅ ≥ 2× K₂O; forage/pasture need P₂O₅ ≥ 4× K₂O (≈1:1 and 2:1 as elemental P:K).
- **Nitrogen (Nitrate NO₃ & Ammonium NH₄):**
  - Ideal target: `40 lbs/acre` Nitrate (`NO3`) and `40 lbs/acre` Ammonium (`NH4`) in a **1:1 ratio**.
- **ERGS (Energy Released per Gram of Soil - Electrical Conductivity in micromhos):**
  - `< 200`: **Low Energy / Mineral Starvation** (Soil lacks soluble ions to drive plant growth; prioritize mineral inputs + carbon/humates).
  - `200 - 600`: **Optimal RBTI Zone** (Ideal electromagnetic energy release).
  - `601 - 999`: **Elevated Conductivity** (Reduce soluble salt fertilizers; favor slow-release minerals).
  - `>= 1,000`: **Salt / Fertilizer Toxicity Alert** (Stop all soluble mineral/fertilizer applications immediately; flush with irrigation, humates, and microbial/carbon cover).

## 3. Amendment Calculation Rules (Pro Feature Logic)
When calculating deficits (`Target - Current`, floored at `0`), convert deficits into product weights using editable default purity percentages:
1. **Calcium Deficit (`Ca_deficit`):**
   - **If pH < 6.4:** Use **High-Calcium Limestone (Calcitic Lime)** assuming ~36% elemental Ca (`Lime_lbs = Ca_deficit / 0.36`).
   - **If pH >= 6.4:** Use **Gypsum (Calcium Sulfate)** assuming ~22% elemental Ca (`Gypsum_lbs = Ca_deficit / 0.22`) so Calcium increases without raising pH further.
   - **Max Single Application Cap:** Cap single lime/gypsum applications at `2,000 lbs/acre` per season and split remaining balance into follow-up applications.
2. **Phosphate Deficit (`P_deficit`):**
   - Use **Soft Rock Phosphate** assuming 20% total P₂O₅ (`SRP_lbs = P_deficit / 0.20`). Note: Add the secondary calcium contribution (`SRP_lbs * 0.20`) into the Calcium credit so the user does not over-apply lime.
3. **Potash Deficit (`K_deficit`):**
   - Only calculate if `Current K2O < Target K2O` AND `P2O5:K2O` ratio allows it.
   - Use **Potassium Sulfate (0-0-50)** (`K_sulfate_lbs = K_deficit / 0.50`).

## 4. Reference Crop Brix Targets (Free Reference Tab)
- Include a searchable database of Carey Reams' 58-crop refractometer °Brix benchmarks (Poor / Average / Good / Excellent) organized by Fruits, Vegetables, and Grasses.
- Flag any reading of 12 °Brix or higher as the "Insect Immunity Threshold" where plant sap resists chewing and sucking pests.
- Representative baseline thresholds (Poor / Avg / Good / Exc):
  - Fruits: Apples (6/10/14/18), Blueberries (10/14/16/20), Strawberries (6/10/14/16), Tomatoes (4/6/8/12)
  - Vegetables: Carrots (4/6/12/18), Lettuce (4/6/8/10), Potatoes (3/5/7/8), Sweet Corn (6/10/18/24)
  - Grasses: Alfalfa (4/8/16/22), Pasture Grains (6/10/14/18), Sorghum (6/10/22/30)

## 5. RBTI Foliar Spray Decision Logic ("Feed the Leaf")
Build an interactive **Foliar & Brix Advisor** where growers enter their current **Crop Growth Stage**, **Current Sap Brix Reading**, and **Leaf/Soil pH Condition** to get RBTI-aligned foliar recommendations:

### A. Growth Stage Energy Shifting
- **Vegetative Stage (Building leaves, roots, and frame):**
  - *Goal:* Drive anionic/growth energy.
  - *RBTI Input Focus:* Mild nitrogen (ammonium/nitrate balanced), calcium nitrate or fish hydrolysate, kelp/seaweed extract, and humic/fulvic acid.
  - *Avoid:* Heavy potassium or high-phosphate sprays too early, which can trigger premature flowering/stunting.
- **Transition / Pre-Bloom Stage (Shifting from leaf growth to fruiting):**
  - *Goal:* Slow vegetative sprawl and trigger strong bud/flower set.
  - *RBTI Input Focus:* **Calcium + Phosphate** foliar spray (e.g., liquid calcium + soft rock phosphate extract or orthophosphoric/fish bone-derived phosphorus) paired with trace minerals (boron, manganese, zinc).
- **Fruiting / Grain-Fill / Ripening Stage:**
  - *Goal:* Maximize sugar transport, fruit density, flavor, and shelf life.
  - *RBTI Input Focus:* **Calcium + Potassium Sulfate** (potassium drives sugar translocation) + trace minerals + blackstrap molasses (microbial leaf food).

### B. Brix Diagnostic Rules (Refractometer Check)
When a user enters their measured sap Brix alongside their selected crop:
- **Compare against Section 4 Crop Brix Table:** Classify reading as **Poor**, **Average**, **Good**, or **Excellent**.
- **If Brix is in Poor or Average zone (< Good):**
  - Flag **Calcium and Phosphate deficiency** as the primary bottleneck (Reams rule: sugar production requires adequate phosphate and calcium to transport carbohydrates).
  - Recommend testing foliar compatibility first and applying a low-salt Calcium + Phosphate + Molasses foliar spray in early morning or late evening (never in midday heat > 85°F / 29°C).
- **Refractometer Line Sharpness Note:** Remind growers that a **fuzzy/blurry line** on the refractometer indicates high calcium and mineral density, whereas a **razor-sharp line** indicates excess water/nitrate and low mineral density.

### C. RBTI Foliar Safety Rules (Strict Guardrails)
- **Water Quality:** Recommend rainwater, reverse-osmosis, or low-TDS soft water (high-bicarbonate hard water ties up foliar minerals).
- **Salt Index Warning:** Never recommend potassium chloride (muriate of potash) or harsh synthetic salt sprays on foliage due to leaf burn and ERGS disruption.
- **Timing Rule:** Spray only when stomata are open (early morning or late afternoon) and foliage can dry before nightfall.
