/**
 * lagarlab-wine-calculators — winemaking formulas used by the free calculators at https://lagarlab.com
 * Zero dependencies. MIT License. Same formulas as the LagarLab calculators:
 *   - Molecular SO₂:  https://lagarlab.com/calculadora-so2/en/
 *   - Alcohol (ABV): https://lagarlab.com/calculadora-alcohol/en/
 */

/** pKa of the HSO3⁻/SO2 equilibrium used for molecular SO₂ in wine (≈ 1.81 at 20 °C). */
export const SO2_PKA = 1.81;
/** Fraction of potassium metabisulfite (K2S2O5) weight that is SO₂. */
export const KMS_SO2_FRACTION = 0.576;
/** Share of added SO₂ assumed to bind immediately and not stay free. */
export const SO2_BOUND_ON_ADDITION = 0.15;

/**
 * Molecular SO₂ (mg/L) from free SO₂ (mg/L) and pH.
 * molecular = free / (1 + 10^(pH − pKa))
 * @param {number} freeSO2 free SO₂ in mg/L
 * @param {number} pH wine pH
 * @param {number} [pKa=SO2_PKA]
 */
export function so2Molecular(freeSO2, pH, pKa = SO2_PKA) {
  return freeSO2 / (1 + 10 ** (pH - pKa));
}

/**
 * Free SO₂ (mg/L) needed to reach a molecular SO₂ target (mg/L) at a given pH.
 * @param {number} targetMolecular usually 0.5 (reds) to 0.8 (whites) mg/L
 * @param {number} pH
 * @param {number} [pKa=SO2_PKA]
 */
export function freeSO2Needed(targetMolecular, pH, pKa = SO2_PKA) {
  return targetMolecular * (1 + 10 ** (pH - pKa));
}

/**
 * Protection band for a molecular SO₂ value: 'critical' (< 0.3), 'risk' (0.3–0.5), 'ok' (0.5–0.8), 'high' (> 0.8).
 * @param {number} molecular mg/L
 * @returns {'critical' | 'risk' | 'ok' | 'high'}
 */
export function so2Status(molecular) {
  if (molecular >= 0.5 && molecular <= 0.8) return 'ok';
  if (molecular > 0.8) return 'high';
  if (molecular >= 0.3) return 'risk';
  return 'critical';
}

/**
 * Potassium metabisulfite dose to reach a molecular SO₂ target.
 * @param {{ freeSO2: number, pH: number, targetMolecular: number, liters: number, bound?: number }} p
 * @returns {{ freeNeeded: number, missing: number, toAdd: number, gramsPerHl: number, grams: number }}
 *   freeNeeded: free SO₂ target (mg/L); missing: free SO₂ still missing (mg/L); toAdd: SO₂ to add allowing for binding (mg/L);
 *   gramsPerHl: metabisulfite in g/hL; grams: metabisulfite for the given volume (g)
 */
export function metabisulfiteDose({ freeSO2, pH, targetMolecular, liters, bound = SO2_BOUND_ON_ADDITION }) {
  const freeNeeded = freeSO2Needed(targetMolecular, pH);
  const missing = Math.max(0, freeNeeded - freeSO2);
  const toAdd = missing / (1 - bound);
  const gramsPerHl = toAdd / (KMS_SO2_FRACTION * 10);
  return { freeNeeded, missing, toAdd, gramsPerHl, grams: (gramsPerHl * liters) / 100 };
}

/**
 * Specific gravity from degrees Brix: SG = 1 + B / (258.6 − (B / 258.2) × 227.1)
 * @param {number} brix
 */
export function brixToSg(brix) {
  return 1 + brix / (258.6 - (brix / 258.2) * 227.1);
}

/**
 * Degrees Brix from specific gravity (cubic fit): B = ((182.4601·SG − 775.6821)·SG + 1262.7794)·SG − 669.5622
 * @param {number} sg
 */
export function sgToBrix(sg) {
  return ((182.4601 * sg - 775.6821) * sg + 1262.7794) * sg - 669.5622;
}

/**
 * Alcohol by volume (%) with the standard formula: (OG − FG) × 131.25
 * @param {number} og original gravity
 * @param {number} fg final (or current) gravity
 */
export function abvStandard(og, fg) {
  return (og - fg) * 131.25;
}

/**
 * Alcohol by volume (%) with the alternate formula, often used for high-gravity musts:
 * 76.08 × (OG − FG) / (1.775 − OG) × (FG / 0.794)
 * @param {number} og
 * @param {number} fg
 */
export function abvAlternate(og, fg) {
  return ((76.08 * (og - fg)) / (1.775 - og)) * (fg / 0.794);
}

/**
 * Winery rule of thumb for potential alcohol of a must that ferments dry: Brix × 0.55 to 0.60.
 * @param {number} brix
 * @returns {{ low: number, high: number }}
 */
export function potentialAlcoholFromBrix(brix) {
  return { low: brix * 0.55, high: brix * 0.6 };
}
