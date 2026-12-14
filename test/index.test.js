import assert from 'node:assert/strict';
import { test } from 'node:test';
import { abvAlternate, abvStandard, brixToSg, freeSO2Needed, metabisulfiteDose, potentialAlcoholFromBrix, sgToBrix, so2Molecular, so2Status } from '../index.js';

const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} not within ${tol} of ${b}`);

test('molecular SO2 follows the pKa 1.81 equilibrium', () => {
  near(so2Molecular(10, 3.45), 0.224, 0.001); // lab sheet example: 10 ppm free at pH 3.45
  near(so2Molecular(18, 3.4), 0.451, 0.001);
  near(freeSO2Needed(0.5, 3.5), 24.98, 0.05);
  near(freeSO2Needed(0.8, 3.45), 35.7, 0.1);
});

test('SO2 status bands', () => {
  assert.equal(so2Status(0.2), 'critical');
  assert.equal(so2Status(0.4), 'risk');
  assert.equal(so2Status(0.6), 'ok');
  assert.equal(so2Status(0.9), 'high');
});

test('metabisulfite dose: 1 g/hL raises about 5.8 mg/L', () => {
  const d = metabisulfiteDose({ freeSO2: 20, pH: 3.5, targetMolecular: 0.5, liters: 100, bound: 0 });
  near(d.missing, 4.98, 0.05);
  near(d.gramsPerHl, d.missing / 5.76, 1e-9);
  assert.equal(metabisulfiteDose({ freeSO2: 40, pH: 3.5, targetMolecular: 0.5, liters: 100 }).grams, 0);
});

test('Brix and specific gravity convert both ways', () => {
  near(brixToSg(24), 1.101, 0.001);
  near(sgToBrix(1.1), 23.8, 0.05);
  near(sgToBrix(brixToSg(24)), 24, 0.05);
});

test('ABV formulas match common homebrew references', () => {
  near(abvStandard(1.11, 0.996), 14.96, 0.01);
  near(abvAlternate(1.11, 0.996), 16.36, 0.01);
  const r = potentialAlcoholFromBrix(24);
  near(r.low, 13.2, 1e-9);
  near(r.high, 14.4, 1e-9);
});
