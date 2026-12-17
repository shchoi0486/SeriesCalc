// 2026 US federal tax constants and the 1099 / self-employment tax engine.
// All figures are for tax year 2026 (returns filed in 2027).
// Sources:
//  - IRS Rev. Proc. 2025-32 / IR-2025-102: 2026 brackets and standard deduction
//  - 2026 Instructions for Schedule SE: 92.35% net-earnings factor, $184,500 Social Security wage base
//  - Form 8995 (2026): QBI thresholds $201,750 single / $403,500 joint, $75,000 / $150,000 phase-in
//  - IRC §1402(b), §3101(b)(2): additional 0.9% Medicare tax thresholds
import { US_STATES_2026, getUsState, type UsState } from './usStates2026';

export { US_STATES_2026, getUsState, type UsState };

export const TAX_YEAR = 2026;

export const SE_WAGE_BASE_2026 = 184_500;
export const SE_NET_FACTOR = 0.9235;
export const SE_SOCIAL_SECURITY_RATE = 0.124;
export const SE_MEDICARE_RATE = 0.029;
export const ADDL_MEDICARE_RATE = 0.009;

export type FilingStatus = 'single' | 'joint' | 'head';

type BracketRow = { rate: number; from: number };

export const FEDERAL_STANDARD_DEDUCTION_2026: Record<FilingStatus, number> = {
  single: 16_100,
  joint: 32_200,
  head: 24_150,
};

export const FEDERAL_BRACKETS_2026: Record<FilingStatus, BracketRow[]> = {
  single: [
    { rate: 10, from: 0 },
    { rate: 12, from: 12_400 },
    { rate: 22, from: 50_400 },
    { rate: 24, from: 105_700 },
    { rate: 32, from: 201_775 },
    { rate: 35, from: 256_225 },
    { rate: 37, from: 640_600 },
  ],
  joint: [
    { rate: 10, from: 0 },
    { rate: 12, from: 24_800 },
    { rate: 22, from: 100_800 },
    { rate: 24, from: 211_400 },
    { rate: 32, from: 403_550 },
    { rate: 35, from: 512_450 },
    { rate: 37, from: 768_700 },
  ],
  head: [
    { rate: 10, from: 0 },
    { rate: 12, from: 17_700 },
    { rate: 22, from: 67_450 },
    { rate: 24, from: 105_700 },
    { rate: 32, from: 201_750 },
    { rate: 35, from: 256_200 },
    { rate: 37, from: 640_600 },
  ],
};

export const ADDL_MEDICARE_THRESHOLD_2026: Record<FilingStatus, number> = {
  single: 200_000,
  joint: 250_000,
  head: 200_000,
};

export const QBI_THRESHOLD_2026: Record<FilingStatus, number> = {
  single: 201_750,
  joint: 403_500,
  head: 201_750,
};

export const QBI_PHASE_IN_2026: Record<FilingStatus, number> = {
  single: 75_000,
  joint: 150_000,
  head: 75_000,
};

/** A bracket table expressed as { rate in percent, from = lower bound }. */
export function taxFromBrackets(income: number, brackets: BracketRow[]): number {
  if (income <= 0 || brackets.length === 0) return 0;
  let tax = 0;
  for (let i = 0; i < brackets.length; i += 1) {
    const lower = brackets[i].from;
    if (income <= lower) break;
    const upper = i + 1 < brackets.length ? brackets[i + 1].from : Infinity;
    const slice = Math.min(income, upper) - lower;
    if (slice > 0) tax += (slice * brackets[i].rate) / 100;
  }
  return tax;
}

export function marginalRate(income: number, brackets: BracketRow[]): number {
  let rate = 0;
  for (const b of brackets) {
    if (income > b.from) rate = b.rate;
  }
  return rate;
}

export interface Tax1099Input {
  /** Total 1099-NEC / 1099-K income for the year. */
  gross1099: number;
  /** Ordinary and necessary business expenses (Schedule C line 28 area). */
  expenses: number;
  /** W-2 wages from a job, if you also work for an employer. */
  wages: number;
  filing: FilingStatus;
  /** State slug or two letter code, e.g. "california" or "CA". */
  state: string;
  /** Deductible retirement contributions plus self-employed health insurance. */
  retirementHealth: number;
  /** True when the business is a specified service trade or business (SSTB). */
  sstb: boolean;
}

export interface Tax1099Result {
  gross1099: number;
  expenses: number;
  wages: number;
  netProfit: number;
  seEarnings: number;
  socialSecurityTax: number;
  medicareTax: number;
  seTax: number;
  additionalMedicareTax: number;
  halfSeDeduction: number;
  qbiDeduction: number;
  qbiCappedByIncome: boolean;
  qbiSstbPhaseOut: number;
  agi: number;
  standardDeduction: number;
  federalTaxableIncome: number;
  federalTax: number;
  federalMarginalRate: number;
  stateTax: number;
  stateTaxableIncome: number;
  stateMarginalRate: number;
  stateName: string;
  stateStructure: UsState['structure'];
  totalTax: number;
  /** Net profit plus W-2 wages, minus every tax in this estimate (withholding is not tracked). */
  takeHome: number;
  effectiveRate: number;
  marginalRate: number;
  quarterlyPayment: number;
}

const clamp0 = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

export function calc1099Tax(input: Tax1099Input): Tax1099Result {
  const gross1099 = clamp0(input.gross1099);
  const expenses = Math.min(clamp0(input.expenses), gross1099);
  const wages = clamp0(input.wages);
  const filing = input.filing;
  const retirementHealth = clamp0(input.retirementHealth);
  const stateRecord = getUsState(input.state) ?? US_STATES_2026[0];

  const netProfit = gross1099 - expenses;
  const seEarnings = netProfit * SE_NET_FACTOR;

  // Social Security part stops at the wage base, counting W-2 wages first (Schedule SE lines 7-10).
  const ssBaseLeft = Math.max(0, SE_WAGE_BASE_2026 - wages);
  const socialSecurityTax = SE_SOCIAL_SECURITY_RATE * Math.min(seEarnings, ssBaseLeft);
  const medicareTax = SE_MEDICARE_RATE * seEarnings;
  const seTax = socialSecurityTax + medicareTax;

  const addlMedicareThreshold = ADDL_MEDICARE_THRESHOLD_2026[filing];
  const additionalMedicareTax =
    ADDL_MEDICARE_RATE * Math.max(0, wages + seEarnings - addlMedicareThreshold);

  const halfSeDeduction = seTax * 0.5;
  const agi = Math.max(0, wages + netProfit - halfSeDeduction - retirementHealth);
  const standardDeduction = FEDERAL_STANDARD_DEDUCTION_2026[filing];
  const taxableBeforeQbi = Math.max(0, agi - standardDeduction);

  // QBI (IRC §199A) — 20% of qualified business income, limited to 20% of taxable income.
  const qbiBase = Math.max(0, netProfit - halfSeDeduction - retirementHealth);
  let qbiDeduction = 0;
  let qbiSstbPhaseOut = 0;
  const qbiThreshold = QBI_THRESHOLD_2026[filing];
  const phaseIn = QBI_PHASE_IN_2026[filing];
  const tentativeQbi = qbiBase * 0.2;
  if (qbiBase >= 1_000) {
    if (taxableBeforeQbi <= qbiThreshold) {
      qbiDeduction = tentativeQbi;
    } else if (input.sstb) {
      const over = taxableBeforeQbi - qbiThreshold;
      qbiSstbPhaseOut = Math.min(1, over / phaseIn);
      qbiDeduction = tentativeQbi * (1 - qbiSstbPhaseOut);
    } else {
      // Without W-2 wage and property data the wage limitation cannot be pinned down;
      // the full 20% is shown and flagged in the UI.
      qbiDeduction = tentativeQbi;
    }
    qbiDeduction = Math.min(qbiDeduction, taxableBeforeQbi * 0.2);
    qbiDeduction = Math.max(0, qbiDeduction);
  }

  const federalTaxableIncome = Math.max(0, taxableBeforeQbi - qbiDeduction);
  const federalTax = taxFromBrackets(federalTaxableIncome, FEDERAL_BRACKETS_2026[filing]);

  // State income tax: starts from federal AGI, minus the state deduction and exemption.
  const bracketSet = filing === 'joint' ? stateRecord.brackets.joint : stateRecord.brackets.single;
  const stateDeduction = stateRecord.standardDeduction[filing === 'joint' ? 'joint' : 'single'];
  const stateExemption = stateRecord.personalExemption[filing === 'joint' ? 'joint' : 'single'];
  const stateCredit = stateRecord.exemptionCredit[filing === 'joint' ? 'joint' : 'single'];
  // Connecticut's personal exemption phases out above $30,000 (single) / $48,000 (joint).
  const ctPhaseOut =
    stateRecord.code === 'CT'
      ? Math.max(0, agi - (filing === 'joint' ? 48_000 : 30_000))
      : 0;
  const stateExemptionAfterPhaseOut = Math.max(0, stateExemption - ctPhaseOut);
  const stateTaxableIncome = Math.max(0, agi - stateDeduction - stateExemptionAfterPhaseOut);
  const stateTaxBeforeCredit =
    stateRecord.structure === 'none' ? 0 : taxFromBrackets(stateTaxableIncome, bracketSet);
  const stateTax = Math.max(0, stateTaxBeforeCredit - stateCredit);

  const totalTax = federalTax + seTax + additionalMedicareTax + stateTax;
  const incomeBase = netProfit + wages;
  const effectiveRate = incomeBase > 0 ? totalTax / incomeBase : 0;
  const marginal =
    marginalRate(federalTaxableIncome, FEDERAL_BRACKETS_2026[filing]) +
    (stateRecord.structure === 'none' ? 0 : marginalRate(stateTaxableIncome, bracketSet));

  return {
    gross1099,
    expenses,
    wages,
    netProfit,
    seEarnings,
    socialSecurityTax,
    medicareTax,
    seTax,
    additionalMedicareTax,
    halfSeDeduction,
    qbiDeduction,
    qbiCappedByIncome: qbiDeduction < tentativeQbi - 0.01,
    qbiSstbPhaseOut,
    agi,
    standardDeduction,
    federalTaxableIncome,
    federalTax,
    federalMarginalRate: marginalRate(federalTaxableIncome, FEDERAL_BRACKETS_2026[filing]),
    stateTax,
    stateTaxableIncome,
    stateMarginalRate: stateRecord.structure === 'none' ? 0 : marginalRate(stateTaxableIncome, bracketSet),
    stateName: stateRecord.name,
    stateStructure: stateRecord.structure,
    totalTax,
    takeHome: Math.max(0, incomeBase - totalTax),
    effectiveRate,
    marginalRate: marginal,
    quarterlyPayment: totalTax / 4,
  };
}

/** 2026 estimated tax payment dates for a calendar-year filer. */
export const ESTIMATED_TAX_DATES_2026 = [
  { due: 'April 15, 2026', period: 'January 1 – March 31, 2026' },
  { due: 'June 15, 2026', period: 'April 1 – May 31, 2026' },
  { due: 'September 15, 2026', period: 'June 1 – August 31, 2026' },
  { due: 'January 15, 2027', period: 'September 1 – December 31, 2026' },
];

export const MILEAGE_RATE_2026 = {
  firstHalf: 0.725,
  secondHalf: 0.76,
  note: '72.5¢ per mile for January 1 – June 30, 2026 and 76¢ per mile for July 1 – December 31, 2026 (IRS Notice 2026-10 and Announcement 2026-11).',
};

export function formatUsd(value: number, digits = 0): string {
  return `$${value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
}

export function formatPercent(value: number, digits = 1): string {
  return `${(value * 100).toFixed(digits)}%`;
}
