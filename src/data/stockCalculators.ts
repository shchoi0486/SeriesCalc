// Engines and reference presets for the US dividend / FIRE / average-down calculators.
// Everything runs in the browser; nothing here fetches live market data.

export type DividendAssetType =
  | 'broad-etf'
  | 'dividend-etf'
  | 'covered-call'
  | 'reit'
  | 'bdc'
  | 'bond-etf'
  | 'dividend-stock';

export type SectorKey =
  | 'tech'
  | 'healthcare'
  | 'consumer'
  | 'energy'
  | 'financials'
  | 'industrials'
  | 'telecom'
  | 'reit'
  | 'bond'
  | 'broad';

export interface DividendAsset {
  ticker: string;
  name: string;
  type: DividendAssetType;
  /** Reference dividend yield (%) — approximate snapshot, not a live quote. */
  yieldPct: number;
  /** Reference annual dividend growth (%) — approximate snapshot, not a live quote. */
  growthPct: number;
  sector: SectorKey;
}

/**
 * 50 popular US dividend stocks and ETFs used for preset projections and pSEO pages.
 * Yields and growth rates are approximate reference snapshots for illustration —
 * they are NOT real-time quotes. Every value can be edited in the calculator.
 */
export const DIVIDEND_ASSETS: DividendAsset[] = [
  { ticker: 'SCHD', name: 'Schwab U.S. Dividend Equity ETF', type: 'dividend-etf', yieldPct: 3.7, growthPct: 11.0, sector: 'broad' },
  { ticker: 'JEPI', name: 'JPMorgan Equity Premium Income ETF', type: 'covered-call', yieldPct: 7.3, growthPct: 3.0, sector: 'broad' },
  { ticker: 'JEPQ', name: 'JPMorgan Nasdaq Equity Premium Income ETF', type: 'covered-call', yieldPct: 9.5, growthPct: 4.0, sector: 'tech' },
  { ticker: 'O', name: 'Realty Income Corp.', type: 'reit', yieldPct: 5.6, growthPct: 4.5, sector: 'reit' },
  { ticker: 'SPY', name: 'SPDR S&P 500 ETF Trust', type: 'broad-etf', yieldPct: 1.2, growthPct: 6.0, sector: 'broad' },
  { ticker: 'VOO', name: 'Vanguard S&P 500 ETF', type: 'broad-etf', yieldPct: 1.2, growthPct: 6.0, sector: 'broad' },
  { ticker: 'VTI', name: 'Vanguard Total Stock Market ETF', type: 'broad-etf', yieldPct: 1.2, growthPct: 6.0, sector: 'broad' },
  { ticker: 'QQQ', name: 'Invesco QQQ Trust', type: 'broad-etf', yieldPct: 0.6, growthPct: 10.0, sector: 'tech' },
  { ticker: 'VIG', name: 'Vanguard Dividend Appreciation ETF', type: 'dividend-etf', yieldPct: 1.7, growthPct: 9.0, sector: 'broad' },
  { ticker: 'VYM', name: 'Vanguard High Dividend Yield ETF', type: 'dividend-etf', yieldPct: 2.7, growthPct: 6.0, sector: 'broad' },
  { ticker: 'DGRO', name: 'iShares Core Dividend Growth ETF', type: 'dividend-etf', yieldPct: 2.1, growthPct: 8.0, sector: 'broad' },
  { ticker: 'HDV', name: 'iShares Core High Dividend ETF', type: 'dividend-etf', yieldPct: 3.2, growthPct: 5.0, sector: 'broad' },
  { ticker: 'SPYD', name: 'SPDR Portfolio S&P 500 High Dividend ETF', type: 'dividend-etf', yieldPct: 4.4, growthPct: 4.0, sector: 'broad' },
  { ticker: 'DIVO', name: 'Amplify CWP Enhanced Dividend Income ETF', type: 'dividend-etf', yieldPct: 4.5, growthPct: 6.0, sector: 'broad' },
  { ticker: 'AAPL', name: 'Apple Inc.', type: 'dividend-stock', yieldPct: 0.5, growthPct: 5.0, sector: 'tech' },
  { ticker: 'MSFT', name: 'Microsoft Corp.', type: 'dividend-stock', yieldPct: 0.7, growthPct: 10.0, sector: 'tech' },
  { ticker: 'NVDA', name: 'NVIDIA Corp.', type: 'dividend-stock', yieldPct: 0.1, growthPct: 20.0, sector: 'tech' },
  { ticker: 'AVGO', name: 'Broadcom Inc.', type: 'dividend-stock', yieldPct: 1.1, growthPct: 14.0, sector: 'tech' },
  { ticker: 'KO', name: 'The Coca-Cola Company', type: 'dividend-stock', yieldPct: 2.9, growthPct: 4.5, sector: 'consumer' },
  { ticker: 'PEP', name: 'PepsiCo Inc.', type: 'dividend-stock', yieldPct: 3.4, growthPct: 5.5, sector: 'consumer' },
  { ticker: 'JNJ', name: 'Johnson & Johnson', type: 'dividend-stock', yieldPct: 2.8, growthPct: 5.5, sector: 'healthcare' },
  { ticker: 'PG', name: 'Procter & Gamble Co.', type: 'dividend-stock', yieldPct: 2.4, growthPct: 5.5, sector: 'consumer' },
  { ticker: 'MCD', name: "McDonald's Corp.", type: 'dividend-stock', yieldPct: 2.2, growthPct: 7.0, sector: 'consumer' },
  { ticker: 'COST', name: 'Costco Wholesale Corp.', type: 'dividend-stock', yieldPct: 0.5, growthPct: 12.0, sector: 'consumer' },
  { ticker: 'WMT', name: 'Walmart Inc.', type: 'dividend-stock', yieldPct: 0.8, growthPct: 4.0, sector: 'consumer' },
  { ticker: 'T', name: 'AT&T Inc.', type: 'dividend-stock', yieldPct: 3.8, growthPct: 2.0, sector: 'telecom' },
  { ticker: 'VZ', name: 'Verizon Communications Inc.', type: 'dividend-stock', yieldPct: 6.2, growthPct: 2.0, sector: 'telecom' },
  { ticker: 'MO', name: 'Altria Group Inc.', type: 'dividend-stock', yieldPct: 6.8, growthPct: 4.0, sector: 'consumer' },
  { ticker: 'ABBV', name: 'AbbVie Inc.', type: 'dividend-stock', yieldPct: 3.1, growthPct: 8.0, sector: 'healthcare' },
  { ticker: 'CVX', name: 'Chevron Corp.', type: 'dividend-stock', yieldPct: 4.4, growthPct: 5.0, sector: 'energy' },
  { ticker: 'XOM', name: 'Exxon Mobil Corp.', type: 'dividend-stock', yieldPct: 3.3, growthPct: 4.5, sector: 'energy' },
  { ticker: 'MAIN', name: 'Main Street Capital Corp.', type: 'bdc', yieldPct: 5.5, growthPct: 6.0, sector: 'financials' },
  { ticker: 'ARCC', name: 'Ares Capital Corp.', type: 'bdc', yieldPct: 8.8, growthPct: 3.0, sector: 'financials' },
  { ticker: 'STAG', name: 'STAG Industrial Inc.', type: 'reit', yieldPct: 3.8, growthPct: 3.0, sector: 'reit' },
  { ticker: 'ADC', name: 'Agree Realty Corp.', type: 'reit', yieldPct: 4.2, growthPct: 4.5, sector: 'reit' },
  { ticker: 'TLT', name: 'iShares 20+ Year Treasury Bond ETF', type: 'bond-etf', yieldPct: 4.2, growthPct: 0.0, sector: 'bond' },
  { ticker: 'SGOV', name: 'iShares 0-3 Month Treasury Bond ETF', type: 'bond-etf', yieldPct: 4.0, growthPct: 0.0, sector: 'bond' },
  { ticker: 'BND', name: 'Vanguard Total Bond Market ETF', type: 'bond-etf', yieldPct: 3.8, growthPct: 0.0, sector: 'bond' },
  { ticker: 'VXUS', name: 'Vanguard Total International Stock ETF', type: 'broad-etf', yieldPct: 3.0, growthPct: 5.0, sector: 'broad' },
  { ticker: 'VNQ', name: 'Vanguard Real Estate ETF', type: 'reit', yieldPct: 3.9, growthPct: 4.0, sector: 'reit' },
  { ticker: 'PFE', name: 'Pfizer Inc.', type: 'dividend-stock', yieldPct: 6.6, growthPct: 2.5, sector: 'healthcare' },
  { ticker: 'MRK', name: 'Merck & Co. Inc.', type: 'dividend-stock', yieldPct: 3.2, growthPct: 6.0, sector: 'healthcare' },
  { ticker: 'BAC', name: 'Bank of America Corp.', type: 'dividend-stock', yieldPct: 2.3, growthPct: 8.0, sector: 'financials' },
  { ticker: 'JPM', name: 'JPMorgan Chase & Co.', type: 'dividend-stock', yieldPct: 2.0, growthPct: 8.0, sector: 'financials' },
  { ticker: 'HD', name: 'The Home Depot Inc.', type: 'dividend-stock', yieldPct: 2.2, growthPct: 10.0, sector: 'consumer' },
  { ticker: 'LOW', name: "Lowe's Companies Inc.", type: 'dividend-stock', yieldPct: 1.8, growthPct: 12.0, sector: 'consumer' },
  { ticker: 'TXN', name: 'Texas Instruments Inc.', type: 'dividend-stock', yieldPct: 2.8, growthPct: 8.0, sector: 'tech' },
  { ticker: 'CSCO', name: 'Cisco Systems Inc.', type: 'dividend-stock', yieldPct: 2.5, growthPct: 4.0, sector: 'tech' },
  { ticker: 'IBM', name: 'International Business Machines Corp.', type: 'dividend-stock', yieldPct: 2.6, growthPct: 1.0, sector: 'tech' },
  { ticker: 'INTC', name: 'Intel Corp.', type: 'dividend-stock', yieldPct: 2.2, growthPct: 0.0, sector: 'tech' },
];

const assetBySlug = new Map(DIVIDEND_ASSETS.map((a) => [a.ticker.toLowerCase(), a]));

export function getDividendAsset(slug: string): DividendAsset | undefined {
  return assetBySlug.get(decodeURIComponent(slug).trim().toLowerCase());
}

export function dividendAssetSlug(ticker: string): string {
  return ticker.toLowerCase();
}

/** Compact form used by the client calculator's preset selector. */
export interface DividendAssetSummary {
  ticker: string;
  yieldPct: number;
  growthPct: number;
}

export const DIVIDEND_ASSET_SUMMARIES: DividendAssetSummary[] = DIVIDEND_ASSETS.map((a) => ({
  ticker: a.ticker,
  yieldPct: a.yieldPct,
  growthPct: a.growthPct,
}));

const clampNum = (n: number, min: number, max: number) =>
  Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;

/* ------------------------------------------------------------------ */
/* Dividend & DRIP projection                                          */
/* ------------------------------------------------------------------ */

export interface DividendDripInput {
  initial: number;
  monthly: number;
  yieldPct: number;
  growthPct: number;
  /** Optional annual share-price growth (%). */
  priceGrowthPct: number;
  years: number;
  /** Dividend tax rate applied to every payout (%). */
  taxRatePct: number;
  drip: boolean;
}

export interface DividendDripRow {
  year: number;
  /** Cumulative money put in (initial + all contributions so far). */
  invested: number;
  /** Portfolio market value at year end under the selected DRIP setting. */
  value: number;
  valueNoDrip: number;
  /** Gross dividends received in the year. */
  grossDividend: number;
  /** After-tax dividends received in the year. */
  netDividend: number;
  /** Gross dividends this year ÷ cumulative invested (%). */
  yieldOnCost: number;
}

export interface DividendDripResult {
  years: number;
  drip: boolean;
  rows: DividendDripRow[];
  totalInvested: number;
  finalValue: number;
  finalValueNoDrip: number;
  finalGrossDividend: number;
  finalNetDividend: number;
  finalMonthlyNetDividend: number;
  finalYieldOnCost: number;
  totalGrossDividends: number;
  totalNetDividends: number;
  totalGrossDividendsNoDrip: number;
  /** Extra portfolio value at the end from reinvesting dividends. */
  dripBonusValue: number;
  /** Extra lifetime gross dividends from reinvesting dividends. */
  dripBonusDividends: number;
}

interface ScenarioRow {
  year: number;
  invested: number;
  value: number;
  yearGross: number;
  yearNet: number;
}

interface ScenarioRun {
  rows: ScenarioRow[];
  totalGross: number;
  totalNet: number;
}

function simulateDividend(
  initial: number,
  monthly: number,
  yieldPct: number,
  growthPct: number,
  priceGrowthPct: number,
  years: number,
  taxRatePct: number,
  drip: boolean,
): ScenarioRun {
  const priceMonthlyGrowth = Math.pow(1 + priceGrowthPct / 100, 1 / 12) - 1;
  let price = 1;
  let shares = initial;
  let invested = initial;
  let totalGross = 0;
  let totalNet = 0;
  const rows: ScenarioRow[] = [];

  for (let y = 1; y <= years; y += 1) {
    for (let m = 0; m < 12; m += 1) {
      if (monthly > 0) {
        shares += monthly / price;
        invested += monthly;
      }
      price *= 1 + priceMonthlyGrowth;
    }
    const dividendPerShare = (yieldPct / 100) * Math.pow(1 + growthPct / 100, y - 1);
    const gross = shares * dividendPerShare;
    const net = gross * Math.max(0, 1 - taxRatePct / 100);
    totalGross += gross;
    totalNet += net;
    if (drip) shares += net / price;
    rows.push({ year: y, invested, value: shares * price, yearGross: gross, yearNet: net });
  }
  return { rows, totalGross, totalNet };
}

export function calcDividendDrip(input: DividendDripInput): DividendDripResult {
  const initial = Math.max(0, Number.isFinite(input.initial) ? input.initial : 0);
  const monthly = Math.max(0, Number.isFinite(input.monthly) ? input.monthly : 0);
  const yieldPct = clampNum(input.yieldPct, 0, 30);
  const growthPct = clampNum(input.growthPct, -10, 40);
  const priceGrowthPct = clampNum(input.priceGrowthPct, -10, 30);
  const years = Math.round(clampNum(input.years, 1, 50));
  const taxRatePct = clampNum(input.taxRatePct, 0, 60);
  const drip = input.drip;

  const withDrip = simulateDividend(initial, monthly, yieldPct, growthPct, priceGrowthPct, years, taxRatePct, true);
  const withoutDrip = simulateDividend(initial, monthly, yieldPct, growthPct, priceGrowthPct, years, taxRatePct, false);
  const chosen = drip ? withDrip : withoutDrip;

  const rows: DividendDripRow[] = chosen.rows.map((r, i) => ({
    year: r.year,
    invested: r.invested,
    value: r.value,
    valueNoDrip: withoutDrip.rows[i].value,
    grossDividend: r.yearGross,
    netDividend: r.yearNet,
    yieldOnCost: r.invested > 0 ? (r.yearGross / r.invested) * 100 : 0,
  }));

  const last = rows[rows.length - 1];
  return {
    years,
    drip,
    rows,
    totalInvested: last?.invested ?? initial,
    finalValue: last?.value ?? initial,
    finalValueNoDrip: last?.valueNoDrip ?? initial,
    finalGrossDividend: last?.grossDividend ?? 0,
    finalNetDividend: last?.netDividend ?? 0,
    finalMonthlyNetDividend: (last?.netDividend ?? 0) / 12,
    finalYieldOnCost: last?.yieldOnCost ?? 0,
    totalGrossDividends: chosen.totalGross,
    totalNetDividends: chosen.totalNet,
    totalGrossDividendsNoDrip: withoutDrip.totalGross,
    dripBonusValue: withDrip.rows[withDrip.rows.length - 1]?.value - withoutDrip.rows[withoutDrip.rows.length - 1]?.value || 0,
    dripBonusDividends: withDrip.totalGross - withoutDrip.totalGross,
  };
}

/* ------------------------------------------------------------------ */
/* Dividend FIRE calculator                                            */
/* ------------------------------------------------------------------ */

export interface DividendFireInput {
  /** Monthly after-tax dividend income you want to live on. */
  targetMonthly: number;
  /** Expected dividend yield (%). */
  yieldPct: number;
  /** Dividend tax rate (%). */
  taxRatePct: number;
  /** Portfolio value today. */
  currentValue: number;
  /** Monthly amount added to the portfolio. */
  monthlyContribution: number;
  /** Optional annual dividend growth (%), reinvested. */
  growthPct: number;
}

export interface DividendFireMilestone {
  year: number;
  value: number;
  monthlyNetDividend: number;
}

export interface DividendFireResult {
  requiredAssets: number;
  /** Monthly after-tax dividend the current portfolio already produces. */
  currentMonthlyNet: number;
  alreadyReached: boolean;
  totalMonths: number;
  years: number;
  months: number;
  targetYear: number;
  progress: number;
  gap: number;
  milestones: DividendFireMilestone[];
  chart: { year: number; value: number }[];
  validYield: boolean;
}

export function calcDividendFire(input: DividendFireInput, currentYear = 2026): DividendFireResult {
  const targetMonthly = Math.max(0, Number.isFinite(input.targetMonthly) ? input.targetMonthly : 0);
  const yieldPct = clampNum(input.yieldPct, 0, 30);
  const taxRatePct = clampNum(input.taxRatePct, 0, 60);
  const currentValue = Math.max(0, Number.isFinite(input.currentValue) ? input.currentValue : 0);
  const monthlyContribution = Math.max(
    0,
    Number.isFinite(input.monthlyContribution) ? input.monthlyContribution : 0,
  );
  const growthPct = clampNum(input.growthPct, 0, 20);
  const validYield = yieldPct > 0;
  const afterTaxYield = (yieldPct / 100) * Math.max(0, 1 - taxRatePct / 100);
  const requiredAssets = validYield && afterTaxYield > 0 ? (targetMonthly * 12) / afterTaxYield : Infinity;
  const currentMonthlyNet = currentValue * afterTaxYield / 12;

  const totalAnnualReturn = (yieldPct + growthPct) / 100;
  const monthlyRate = Math.pow(1 + totalAnnualReturn, 1 / 12) - 1;
  const MAX_MONTHS = 1200;

  let value = currentValue;
  const yearly: number[] = [value];
  let totalMonths: number | null = requiredAssets <= currentValue ? 0 : null;

  for (let m = 1; m <= MAX_MONTHS; m += 1) {
    value = value * (1 + monthlyRate) + monthlyContribution;
    if (m % 12 === 0) yearly.push(value);
    if (totalMonths === null && value >= requiredAssets) totalMonths = m;
  }

  const reached = totalMonths ?? MAX_MONTHS;
  const alreadyReached = reached === 0;
  const years = Math.floor(reached / 12);
  const months = reached % 12;

  const maxChartYear = alreadyReached
    ? 10
    : Math.min(40, Math.max(10, Math.ceil(reached / 12) + 3));
  const chart: { year: number; value: number }[] = [];
  for (let y = 0; y <= maxChartYear; y += 1) {
    chart.push({ year: y, value: yearly[y] ?? yearly[yearly.length - 1] });
  }

  const milestoneStep = years > 40 ? 10 : 5;
  const milestones: DividendFireMilestone[] = [];
  for (let y = milestoneStep; y <= Math.max(milestoneStep, Math.ceil(Math.min(reached, 600) / 12 / milestoneStep) * milestoneStep); y += milestoneStep) {
    const v = yearly[y] ?? yearly[yearly.length - 1];
    milestones.push({ year: y, value: v, monthlyNetDividend: (v * afterTaxYield) / 12 });
  }
  milestones.push({
    year: Math.max(1, Math.ceil(reached / 12)),
    value: yearly[Math.ceil(reached / 12)] ?? value,
    monthlyNetDividend: ((yearly[Math.ceil(reached / 12)] ?? value) * afterTaxYield) / 12,
  });

  return {
    requiredAssets,
    currentMonthlyNet,
    alreadyReached,
    totalMonths: reached,
    years,
    months,
    targetYear: currentYear + Math.floor(reached / 12),
    progress: Number.isFinite(requiredAssets) && requiredAssets > 0 ? currentValue / requiredAssets : 0,
    gap: Number.isFinite(requiredAssets) ? Math.max(0, requiredAssets - currentValue) : Infinity,
    milestones,
    chart,
    validYield,
  };
}

/* ------------------------------------------------------------------ */
/* Stock average down & break-even                                     */
/* ------------------------------------------------------------------ */

export interface StockAverageInput {
  currentShares: number;
  avgPrice: number;
  addShares: number;
  addPrice: number;
  /** Current market price, used for the break-even rise. */
  currentPrice: number;
}

export interface StockAverageResult {
  currentShares: number;
  avgPrice: number;
  currentCost: number;
  addShares: number;
  addPrice: number;
  addedCost: number;
  totalShares: number;
  totalCost: number;
  newAvgPrice: number;
  /** % the average price falls (negative if the purchase raises it). */
  avgReductionPct: number;
  currentPrice: number;
  /** % the price must rise from the current price to reach the new average. */
  breakEvenRisePct: number;
  breakEvenPrice: number;
  /** True when the current price is already at or above the new average. */
  alreadyAboveAverage: boolean;
}

export function calcStockAverage(input: StockAverageInput): StockAverageResult {
  const currentShares = Math.max(0, Number.isFinite(input.currentShares) ? input.currentShares : 0);
  const avgPrice = Math.max(0, Number.isFinite(input.avgPrice) ? input.avgPrice : 0);
  const addShares = Math.max(0, Number.isFinite(input.addShares) ? input.addShares : 0);
  const addPrice = Math.max(0, Number.isFinite(input.addPrice) ? input.addPrice : 0);
  const rawCurrent = Number.isFinite(input.currentPrice) ? input.currentPrice : 0;

  const currentCost = currentShares * avgPrice;
  const addedCost = addShares * addPrice;
  const totalShares = currentShares + addShares;
  const totalCost = currentCost + addedCost;
  const newAvgPrice = totalShares > 0 ? totalCost / totalShares : 0;
  const currentPrice = rawCurrent > 0 ? rawCurrent : newAvgPrice;
  const breakEvenRisePct = currentPrice > 0 ? ((newAvgPrice - currentPrice) / currentPrice) * 100 : 0;

  return {
    currentShares,
    avgPrice,
    currentCost,
    addShares,
    addPrice,
    addedCost,
    totalShares,
    totalCost,
    newAvgPrice,
    avgReductionPct: avgPrice > 0 ? ((avgPrice - newAvgPrice) / avgPrice) * 100 : 0,
    currentPrice,
    breakEvenRisePct,
    breakEvenPrice: newAvgPrice,
    alreadyAboveAverage: currentPrice >= newAvgPrice && newAvgPrice > 0,
  };
}

/* ------------------------------------------------------------------ */
/* Formatting                                                          */
/* ------------------------------------------------------------------ */

export function fmtMoney(value: number, digits = 0): string {
  if (!Number.isFinite(value)) return '—';
  const sign = value < 0 ? '-' : '';
  return `${sign}$${Math.abs(value).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

export function fmtCompactMoney(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  if (abs >= 1_000_000) return `$${(value / 1_000_000).toFixed(abs >= 10_000_000 ? 0 : 1)}M`;
  if (abs >= 1_000) return `$${(value / 1_000).toFixed(abs >= 100_000 ? 0 : 1)}K`;
  return `$${Math.round(value)}`;
}

export function fmtPctNumber(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return '—';
  return `${value.toFixed(digits)}%`;
}

export function fmtPercentValue(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return '—';
  return `${(value * 100).toFixed(digits)}%`;
}

export function fmtShares(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return '—';
  return value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: digits });
}

/** Alias used for plain numbers (yields, counts). */
export const fmtNum = fmtShares;
