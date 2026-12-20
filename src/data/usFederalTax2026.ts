// 2026 US federal income tax constants shared by the 1099 and capital gains calculators.
// Kept free of state data so client components can import it without bundling all 51 states.
// Sources: IRS Rev. Proc. 2025-32 / IR-2025-102 (2026 brackets and standard deduction).
export type FilingStatus = 'single' | 'joint' | 'head';
export type BracketRow = { rate: number; from: number };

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
