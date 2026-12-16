import assert from 'node:assert/strict';
import { test } from 'node:test';
import { convertGrossSalary, parseWon, reconcilePayslip } from '../src/lib/salaryAmounts.ts';

test('converts in both directions and only rounds at the won', () => {
  assert.deepEqual(convertGrossSalary('5,000', 'annual'), { annual: 50_000_000, monthly: 4_166_667 });
  assert.deepEqual(convertGrossSalary('400.0001', 'monthly'), { annual: 48_000_012, monthly: 4_000_001 });
  for (const input of ['', '-1', '1a', '1,2', '1e5', '100000000', '0.00001']) {
    assert.equal(convertGrossSalary(input, 'annual'), null, input);
  }
});

test('parses whole-won inputs with separators and signed refunds', () => {
  assert.equal(parseWon('3,500,000'), 3_500_000);
  assert.equal(parseWon('-3,000', true), -3_000);
  assert.equal(parseWon('-3,000'), null);
  assert.equal(parseWon('0'), 0);
  for (const input of ['', '1.2', '1e3', '12,34', '1원', '1000000000000']) {
    assert.equal(parseWon(input, true), null, input);
  }
});

test('reconciles exact, different, and omitted net amounts without a rate model', () => {
  const gross = 3_500_000;
  const amounts = [160_000, 120_000, 16_000, 30_000, 85_000, 8_500, 9_500];
  assert.deepEqual(reconcilePayslip(gross, amounts, 3_068_000), { totalDeductions: 429_000, calculatedNet: 3_071_000, difference: -3_000 });
  assert.equal(reconcilePayslip(gross, amounts, 3_071_000).difference, 0);
  assert.equal(reconcilePayslip(gross, amounts, 3_075_000).difference, 4_000);
  assert.equal(reconcilePayslip(gross, amounts, null).difference, null);
  assert.equal(reconcilePayslip(gross, [-20_000], null).calculatedNet, 3_520_000);
});
