# lagarlab-wine-calculators

Winemaking formulas in plain JavaScript, with zero dependencies: **molecular SO₂ and metabisulfite dose from pH**, **Brix ↔ specific gravity**, and **wine alcohol (ABV)**.

They are the same formulas behind the free online calculators at [LagarLab](https://lagarlab.com), a virtual enology lab:

- [Molecular SO₂ calculator](https://lagarlab.com/calculadora-so2/en/): is your wine protected, how much free SO₂ it needs, how many grams of potassium metabisulfite to add.
- [Wine alcohol (ABV) calculator](https://lagarlab.com/calculadora-alcohol/en/): alcohol from original and final gravity, or potential alcohol from Brix.

Also in [Spanish](https://lagarlab.com/calculadora-so2/), [French](https://lagarlab.com/calculadora-so2/fr/) and [Portuguese](https://lagarlab.com/calculadora-so2/pt/).

## Install

```bash
npm install lagarlab-wine-calculators
```

Or copy `index.js`: it is a single ES module.

## Usage

```js
import { so2Molecular, freeSO2Needed, metabisulfiteDose, brixToSg, abvStandard, abvAlternate } from 'lagarlab-wine-calculators';

so2Molecular(10, 3.45);        // 0.22 mg/L: 10 ppm free SO₂ barely protects a wine at pH 3.45
freeSO2Needed(0.8, 3.45);      // 35.7 mg/L free SO₂ for 0.8 mg/L molecular

metabisulfiteDose({ freeSO2: 20, pH: 3.5, targetMolecular: 0.5, liters: 23 });
// { freeNeeded: 24.99, missing: 4.99, toAdd: 5.87, gramsPerHl: 1.02, grams: 0.23 }

brixToSg(24);                  // 1.101
abvStandard(1.110, 0.996);     // 14.96 %
abvAlternate(1.110, 0.996);    // 16.36 %
```

## Formulas

| Function | Formula |
|---|---|
| `so2Molecular(free, pH)` | free ÷ (1 + 10^(pH − 1.81)) |
| `freeSO2Needed(target, pH)` | target × (1 + 10^(pH − 1.81)) |
| `so2Status(molecular)` | `critical` < 0.3 ≤ `risk` < 0.5 ≤ `ok` ≤ 0.8 < `high` (mg/L) |
| `metabisulfiteDose(...)` | missing free SO₂ ÷ (1 − 0.15 bound on addition); K₂S₂O₅ is 57.6 % SO₂, so 1 g/hL ≈ 5.76 mg/L |
| `brixToSg(B)` | 1 + B ÷ (258.6 − (B ÷ 258.2) × 227.1) |
| `sgToBrix(SG)` | ((182.4601·SG − 775.6821)·SG + 1262.7794)·SG − 669.5622 |
| `abvStandard(OG, FG)` | (OG − FG) × 131.25 |
| `abvAlternate(OG, FG)` | 76.08 × (OG − FG) ÷ (1.775 − OG) × (FG ÷ 0.794) |
| `potentialAlcoholFromBrix(B)` | B × 0.55 to B × 0.60 (must that ferments dry) |

These are estimates for winemaking decisions. Free SO₂ binding varies from wine to wine, and the legal alcohol content of a wine is measured in a laboratory (distillation or ebulliometry). Measure again after each addition.

## Test

```bash
npm test
```

## En español

Fórmulas de enología en JavaScript, sin dependencias: SO₂ molecular y dosis de metabisulfito según el pH, °Brix ↔ densidad y alcohol del vino. Son las mismas que usan las calculadoras gratis de [LagarLab](https://lagarlab.com): [SO₂ molecular](https://lagarlab.com/calculadora-so2/) y [alcohol probable](https://lagarlab.com/calculadora-alcohol/).

## License

[MIT](LICENSE) © 2026 Sebastian Jasinsky ([LagarLab](https://lagarlab.com))
