// 2026 US capital gains tax engine.
// Sources:
//  - IRS Rev. Proc. 2025-32 (§4.03): 2026 maximum 0% / 15% long-term capital gains rate thresholds
//  - IRC §1(h) / §1(j)(5): long-term gains stack on top of ordinary taxable income
//  - IRC §1411: 3.8% net investment income tax (thresholds not indexed: $200k / $250k / $200k)
//  - Ordinary brackets and standard deduction from usFederalTax2026.ts (same Rev. Proc.)
//  - State brackets come from the caller as a CapitalGainsState record (usStates2026.ts).
//    State data is passed in rather than imported so client components stay lightweight.
import {
  FEDERAL_BRACKETS_2026,
  FEDERAL_STANDARD_DEDUCTION_2026,
  taxFromBrackets,
  marginalRate,
  type FilingStatus,
} from './usFederalTax2026';
import type { UsState } from './usStates2026';

export type { FilingStatus };

export type CapitalGainsState = Pick<
  UsState,
  | 'code'
  | 'name'
  | 'slug'
  | 'structure'
  | 'brackets'
  | 'standardDeduction'
  | 'personalExemption'
  | 'exemptionCredit'
>;

export function toCapitalGainsState(state: UsState): CapitalGainsState {
  return {
    code: state.code,
    name: state.name,
    slug: state.slug,
    structure: state.structure,
    brackets: state.brackets,
    standardDeduction: state.standardDeduction,
    personalExemption: state.personalExemption,
    exemptionCredit: state.exemptionCredit,
  };
}

export const CAPITAL_GAINS_TAX_YEAR = 2026;

/** 2026 long-term capital gains brackets: 0% up to zeroUpTo, 15% up to fifteenUpTo, 20% above. */
export const LTCG_BRACKETS_2026: Record<FilingStatus, { zeroUpTo: number; fifteenUpTo: number }> = {
  single: { zeroUpTo: 49_450, fifteenUpTo: 545_500 },
  joint: { zeroUpTo: 98_900, fifteenUpTo: 613_700 },
  head: { zeroUpTo: 66_200, fifteenUpTo: 579_600 },
};

/** §1411 net investment income tax: 3.8% above these MAGI thresholds (not inflation-indexed). */
export const NIIT_RATE = 0.038;
export const NIIT_THRESHOLD_2026: Record<FilingStatus, number> = {
  single: 200_000,
  joint: 250_000,
  head: 200_000,
};

/** Up to $3,000 of net capital loss can offset ordinary income per year (rest carries forward). */
export const CAPITAL_LOSS_DEDUCTION_LIMIT = 3_000;

export type HoldingPeriod = 'short' | 'long';

export interface CapitalGainsInput {
  /** Total sale proceeds (shares × sale price). */
  salePrice: number;
  /** Total cost basis (shares × purchase price, plus reinvested dividends if tracked). */
  costBasis: number;
  /** short = held 1 year or less (ordinary rates); long = held more than 1 year. */
  holding: HoldingPeriod;
  /** Other taxable income after deductions, excluding this sale. Sets the bracket the gain stacks on. */
  ordinaryTaxableIncome: number;
  filing: FilingStatus;
  state: CapitalGainsState;
}

export interface CapitalGainsResult {
  salePrice: number;
  costBasis: number;
  /** Gain (positive) or loss (negative). */
  gain: number;
  isLoss: boolean;
  holding: HoldingPeriod;
  filing: FilingStatus;
  ordinaryTaxableIncome: number;
  standardDeduction: number;
  /** Estimated adjusted gross income including this sale (other taxable income + standard deduction + gain). */
  magiEstimate: number;
  niitThreshold: number;
  /** Long-term portion taxed at each rate. All zero for short-term sales. */
  ltcgAt0: number;
  ltcgAt15: number;
  ltcgAt20: number;
  federalTax: number;
  /** Marginal federal rate applied to the last dollar of the gain (ordinary rate or 0/15/20). */
  federalMarginalRate: number;
  niit: number;
  stateName: string;
  stateStructure: UsState['structure'];
  stateTax: number;
  totalTax: number;
  /** Total tax as a share of the gain (0 when there is a loss). */
  effectiveRate: number;
  /** Gain minus every tax in this estimate. Negative on a loss. */
  afterTaxProfit: number;
  /** What the same sale would cost under the other holding period. */
  alternateHolding: HoldingPeriod;
  alternateFederalTax: number;
  alternateNiit: number;
  alternateStateTax: number;
  alternateTotalTax: number;
  /** Positive when the chosen holding period is cheaper than the alternative. */
  holdingAdvantage: number;
}

const clamp0 = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

function federalTaxFor(
  holding: HoldingPeriod,
  ordinary: number,
  gain: number,
  filing: FilingStatus,
): { tax: number; at0: number; at15: number; at20: number; marginal: number } {
  if (gain <= 0) return { tax: 0, at0: 0, at15: 0, at20: 0, marginal: 0 };
  if (holding === 'short') {
    const brackets = FEDERAL_BRACKETS_2026[filing];
    const base = taxFromBrackets(ordinary, brackets);
    const withGain = taxFromBrackets(ordinary + gain, brackets);
    return {
      tax: Math.max(0, withGain - base),
      at0: 0,
      at15: 0,
      at20: 0,
      marginal: marginalRate(ordinary + gain, brackets),
    };
  }
  const { zeroUpTo, fifteenUpTo } = LTCG_BRACKETS_2026[filing];
  const start = Math.max(0, ordinary);
  const room0 = Math.max(0, zeroUpTo - start);
  const at0 = Math.min(gain, room0);
  const after0 = start + at0;
  const room15 = Math.max(0, fifteenUpTo - after0);
  const at15 = Math.min(gain - at0, room15);
  const at20 = Math.max(0, gain - at0 - at15);
  const tax = at15 * 0.15 + at20 * 0.2;
  return { tax, at0, at15, at20, marginal: at20 > 0 ? 20 : at15 > 0 ? 15 : 0 };
}

function stateTaxOnGain(
  state: CapitalGainsState,
  filing: FilingStatus,
  agi: number,
  gain: number,
): number {
  if (state.structure === 'none' || gain <= 0) return 0;
  const bracketSet = filing === 'joint' ? state.brackets.joint : state.brackets.single;
  const ded = state.standardDeduction[filing === 'joint' ? 'joint' : 'single'];
  const exemption = state.personalExemption[filing === 'joint' ? 'joint' : 'single'];
  const credit = state.exemptionCredit[filing === 'joint' ? 'joint' : 'single'];
  // Same Connecticut exemption phase-out used by the 1099 calculator.
  const ctPhaseOut =
    state.code === 'CT' ? Math.max(0, agi - (filing === 'joint' ? 48_000 : 30_000)) : 0;
  const exemptionAfter = Math.max(0, exemption - ctPhaseOut);
  const base = Math.max(0, agi - ded - exemptionAfter);
  const taxWithout = Math.max(0, taxFromBrackets(base, bracketSet) - credit);
  const taxWith = Math.max(0, taxFromBrackets(base + gain, bracketSet) - credit);
  return Math.max(0, taxWith - taxWithout);
}

export function calcCapitalGains(input: CapitalGainsInput): CapitalGainsResult {
  const salePrice = clamp0(input.salePrice);
  const costBasis = clamp0(input.costBasis);
  const ordinary = clamp0(input.ordinaryTaxableIncome);
  const filing = input.filing;
  const holding = input.holding;
  const stateRecord = input.state;

  const gain = salePrice - costBasis;
  const isLoss = gain <= 0;
  const taxableGain = Math.max(0, gain);
  const standardDeduction = FEDERAL_STANDARD_DEDUCTION_2026[filing];
  // We are given taxable income after deductions; add the standard deduction back for a MAGI estimate.
  const magiEstimate = ordinary + standardDeduction + taxableGain;
  const niitThreshold = NIIT_THRESHOLD_2026[filing];
  const niit =
    taxableGain > 0
      ? NIIT_RATE * Math.max(0, Math.min(taxableGain, magiEstimate - niitThreshold))
      : 0;

  const fed = federalTaxFor(holding, ordinary, taxableGain, filing);
  const altHolding: HoldingPeriod = holding === 'short' ? 'long' : 'short';
  const altFed = federalTaxFor(altHolding, ordinary, taxableGain, filing);

  const agi = ordinary + standardDeduction;
  const stateTax = isLoss ? 0 : stateTaxOnGain(stateRecord, filing, agi, taxableGain);

  const totalTax = fed.tax + niit + stateTax;
  const alternateTotalTax = altFed.tax + niit + stateTax;
  const effectiveRate = taxableGain > 0 ? totalTax / taxableGain : 0;

  return {
    salePrice,
    costBasis,
    gain,
    isLoss,
    holding,
    filing,
    ordinaryTaxableIncome: ordinary,
    standardDeduction,
    magiEstimate,
    niitThreshold,
    ltcgAt0: fed.at0,
    ltcgAt15: fed.at15,
    ltcgAt20: fed.at20,
    federalTax: fed.tax,
    federalMarginalRate: fed.marginal,
    niit,
    stateName: stateRecord.name,
    stateStructure: stateRecord.structure,
    stateTax,
    totalTax,
    effectiveRate,
    afterTaxProfit: gain - totalTax,
    alternateHolding: altHolding,
    alternateFederalTax: altFed.tax,
    alternateNiit: niit,
    alternateStateTax: stateTax,
    alternateTotalTax,
    holdingAdvantage: alternateTotalTax - totalTax,
  };
}

export function fmtUsd(value: number, digits = 0): string {
  const sign = value < 0 ? '-' : '';
  return `${sign}$${Math.abs(value).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

export function fmtPct(value: number, digits = 1): string {
  return `${(value * 100).toFixed(digits)}%`;
}
