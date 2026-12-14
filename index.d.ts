export declare const SO2_PKA: number;
export declare const KMS_SO2_FRACTION: number;
export declare const SO2_BOUND_ON_ADDITION: number;
export declare function so2Molecular(freeSO2: number, pH: number, pKa?: number): number;
export declare function freeSO2Needed(targetMolecular: number, pH: number, pKa?: number): number;
export declare function so2Status(molecular: number): 'critical' | 'risk' | 'ok' | 'high';
export declare function metabisulfiteDose(p: { freeSO2: number; pH: number; targetMolecular: number; liters: number; bound?: number }): {
  freeNeeded: number;
  missing: number;
  toAdd: number;
  gramsPerHl: number;
  grams: number;
};
export declare function brixToSg(brix: number): number;
export declare function sgToBrix(sg: number): number;
export declare function abvStandard(og: number, fg: number): number;
export declare function abvAlternate(og: number, fg: number): number;
export declare function potentialAlcoholFromBrix(brix: number): { low: number; high: number };
