'use client';

import React, { useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  calcDividendDrip,
  fmtCompactMoney,
  fmtMoney,
  fmtNum,
  type DividendAssetSummary,
} from '@/data/stockCalculators';
import type { DividendCopy } from '@/data/investmentCopy';

export interface DividendDefaults {
  ticker?: string;
  initial?: number;
  monthly?: number;
  yieldPct?: number;
  growthPct?: number;
  priceGrowthPct?: number;
  years?: number;
  taxRatePct?: number;
  drip?: boolean;
}

function toNumber(value: string): number {
  const cleaned = value.replace(/[^0-9.\-]/g, '');
  if (cleaned === '' || cleaned === '-' || cleaned === '.') return 0;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function applyDefaults(defaults?: DividendDefaults) {
  return {
    initial: String(defaults?.initial ?? 10000),
    monthly: String(defaults?.monthly ?? 500),
    yieldPct: String(defaults?.yieldPct ?? 3.7),
    growthPct: String(defaults?.growthPct ?? 6),
    priceGrowthPct: String(defaults?.priceGrowthPct ?? 0),
    years: String(defaults?.years ?? 20),
    taxRatePct: String(defaults?.taxRatePct ?? 15),
    drip: defaults?.drip ?? true,
    presetSlug: defaults?.ticker ?? '',
  };
}

export function niceCeilMax(v: number): number {
  if (!Number.isFinite(v) || v <= 0) return 1;
  const exp = Math.floor(Math.log10(v));
  const base = Math.pow(10, exp);
  const f = v / base;
  const nf = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
  return nf * base;
}

export function YearBarChart({
  years,
  series,
  ariaLabel,
}: {
  years: number[];
  series: { label: string; color: string; values: number[] }[];
  ariaLabel: string;
}) {
  const W = 640;
  const H = 220;
  const padL = 52;
  const padR = 8;
  const padT = 12;
  const padB = 24;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const maxValue = Math.max(...series.flatMap((s) => s.values), 1);
  const max = niceCeilMax(maxValue);
  const n = Math.max(1, years.length);
  const groupW = innerW / n;
  const gap = groupW * 0.28;
  const barW = Math.max(1.5, Math.min(12, (groupW - gap) / series.length));
  const step = Math.max(1, Math.ceil(n / 8));
  const y = (v: number) => padT + innerH - (Math.max(0, v) / max) * innerH;
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} className="h-auto w-full">
      {ticks.map((t) => (
        <g key={t}>
          <line
            x1={padL}
            x2={W - padR}
            y1={y(max * t)}
            y2={y(max * t)}
            stroke="currentColor"
            strokeOpacity={0.12}
          />
          <text
            x={padL - 6}
            y={y(max * t) + 3}
            textAnchor="end"
            fontSize="10"
            fill="currentColor"
            fillOpacity={0.55}
          >
            {fmtCompactMoney(max * t)}
          </text>
        </g>
      ))}
      {years.map((yr, i) => {
        const gx = padL + i * groupW + gap / 2;
        return (
          <g key={yr}>
            <title>
              {`${yr}: ${series.map((s) => `${s.label} ${fmtMoney(s.values[i])}`).join(' · ')}`}
            </title>
            {series.map((s, k) => {
              const h = (Math.max(0, s.values[i]) / max) * innerH;
              return (
                <rect
                  key={s.label}
                  x={gx + k * barW}
                  y={padT + innerH - h}
                  width={Math.max(1, barW - 1)}
                  height={Math.max(0, h)}
                  fill={s.color}
                  rx={1.5}
                />
              );
            })}
            {i % step === 0 || i === n - 1 ? (
              <text
                x={gx + (barW * series.length) / 2}
                y={H - 8}
                textAnchor="middle"
                fontSize="10"
                fill="currentColor"
                fillOpacity={0.55}
              >
                {yr}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

function Field({
  id,
  label,
  hint,
  value,
  onChange,
  prefix,
  suffix,
  inputMode = 'decimal',
}: {
  id: string;
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
  suffix?: string;
  inputMode?: 'decimal' | 'numeric';
}) {
  return (
    <div className="min-w-0">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
      </Label>
      <div className="relative mt-1">
        {prefix ? (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            {prefix}
          </span>
        ) : null}
        <Input
          id={id}
          inputMode={inputMode}
          className={`${prefix ? 'pl-7' : ''} ${suffix ? 'pr-8' : ''} tabular-nums`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={hint ? `${id}-hint` : undefined}
        />
        {suffix ? (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            {suffix}
          </span>
        ) : null}
      </div>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-xs leading-snug text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function ResultRow({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/60 py-2 text-sm last:border-b-0">
      <span className={strong ? 'font-semibold text-foreground' : 'text-muted-foreground'}>{label}</span>
      <span className={`shrink-0 tabular-nums ${strong ? 'font-semibold text-foreground' : ''}`}>{value}</span>
    </div>
  );
}

export default function DividendCalculator({
  copy,
  tickers,
  defaults,
}: {
  copy: DividendCopy;
  tickers: DividendAssetSummary[];
  defaults?: DividendDefaults;
}) {
  const init = applyDefaults(defaults);
  const [initial, setInitial] = useState(init.initial);
  const [monthly, setMonthly] = useState(init.monthly);
  const [yieldPct, setYieldPct] = useState(init.yieldPct);
  const [growthPct, setGrowthPct] = useState(init.growthPct);
  const [priceGrowthPct, setPriceGrowthPct] = useState(init.priceGrowthPct);
  const [years, setYears] = useState(init.years);
  const [taxRatePct, setTaxRatePct] = useState(init.taxRatePct);
  const [drip, setDrip] = useState(init.drip);
  const [presetSlug, setPresetSlug] = useState(init.presetSlug);

  const result = useMemo(
    () =>
      calcDividendDrip({
        initial: toNumber(initial),
        monthly: toNumber(monthly),
        yieldPct: toNumber(yieldPct),
        growthPct: toNumber(growthPct),
        priceGrowthPct: toNumber(priceGrowthPct),
        years: toNumber(years),
        taxRatePct: toNumber(taxRatePct),
        drip,
      }),
    [initial, monthly, yieldPct, growthPct, priceGrowthPct, years, taxRatePct, drip],
  );

  const loadPreset = (slug: string) => {
    setPresetSlug(slug);
    const hit = tickers.find((t) => t.ticker.toLowerCase() === slug);
    if (hit) {
      setYieldPct(String(hit.yieldPct));
      setGrowthPct(String(hit.growthPct));
    }
  };

  const chartYears = result.rows.map((r) => r.year);
  const headline = copy.headlineLabel.replace('{years}', String(result.years));

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
        <h2 className="mb-4 text-base font-semibold">{copy.inputsTitle}</h2>

        <div className="space-y-4">
          <div className="min-w-0">
            <Label htmlFor="preset" className="text-sm font-medium">
              {copy.presetLabel}
            </Label>
            <select
              id="preset"
              value={presetSlug}
              onChange={(e) => loadPreset(e.target.value)}
              className="mt-1 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <option value="">{copy.presetCustom}</option>
              {tickers.map((t) => (
                <option key={t.ticker} value={t.ticker.toLowerCase()}>
                  {t.ticker} — {t.yieldPct}% / +{t.growthPct}%
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-snug text-muted-foreground">{copy.presetNote}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              id="initial"
              label={copy.initialLabel}
              hint={copy.initialHint}
              value={initial}
              onChange={setInitial}
              prefix="$"
            />
            <Field
              id="monthly"
              label={copy.monthlyLabel}
              hint={copy.monthlyHint}
              value={monthly}
              onChange={setMonthly}
              prefix="$"
            />
            <Field
              id="yield"
              label={copy.yieldLabel}
              hint={copy.yieldHint}
              value={yieldPct}
              onChange={setYieldPct}
              suffix="%"
            />
            <Field
              id="growth"
              label={copy.growthLabel}
              hint={copy.growthHint}
              value={growthPct}
              onChange={setGrowthPct}
              suffix="%"
            />
            <Field
              id="priceGrowth"
              label={copy.priceGrowthLabel}
              hint={copy.priceGrowthHint}
              value={priceGrowthPct}
              onChange={setPriceGrowthPct}
              suffix="%"
            />
            <Field
              id="years"
              label={copy.yearsLabel}
              hint={copy.yearsHint}
              value={years}
              onChange={setYears}
              inputMode="numeric"
            />
            <Field
              id="tax"
              label={copy.taxLabel}
              hint={copy.taxHint}
              value={taxRatePct}
              onChange={setTaxRatePct}
              suffix="%"
            />
          </div>

          <div className="min-w-0">
            <Label className="text-sm font-medium">{copy.dripLabel}</Label>
            <div className="mt-1 grid grid-cols-2 gap-2" role="group" aria-label={copy.dripLabel}>
              <button
                type="button"
                aria-pressed={drip}
                onClick={() => setDrip(true)}
                className={`rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
                  drip
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground'
                }`}
              >
                {copy.dripOn}
              </button>
              <button
                type="button"
                aria-pressed={!drip}
                onClick={() => setDrip(false)}
                className={`rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
                  !drip
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground'
                }`}
              >
                {copy.dripOff}
              </button>
            </div>
            <p className="mt-1 text-xs leading-snug text-muted-foreground">{copy.dripHint}</p>
          </div>
        </div>
      </section>

      <section className="min-w-0 space-y-4">
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 sm:p-5">
          <p className="text-sm text-muted-foreground">{headline}</p>
          <p className="mt-1 break-all text-3xl font-bold tabular-nums text-foreground sm:text-4xl">
            {fmtMoney(result.finalValue)}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-muted-foreground">{copy.totalInvested}</p>
              <p className="font-semibold tabular-nums">{fmtMoney(result.totalInvested)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{copy.yieldOnCostLabel}</p>
              <p className="font-semibold tabular-nums">{fmtNum(result.finalYieldOnCost, 1)}%</p>
            </div>
            <div>
              <p className="text-muted-foreground">{copy.annualDividendNow}</p>
              <p className="font-semibold tabular-nums">{fmtMoney(result.finalGrossDividend)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{copy.monthlyDividendNow}</p>
              <p className="font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                {fmtMoney(result.finalMonthlyNetDividend)}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
          <ResultRow label={copy.totalGrossDividends} value={fmtMoney(result.totalGrossDividends)} />
          <ResultRow label={copy.totalNetDividends} value={fmtMoney(result.totalNetDividends)} />
          <ResultRow label={copy.noDripValue} value={fmtMoney(result.finalValueNoDrip)} />
          <ResultRow label={copy.dripBonusValue} value={fmtMoney(result.dripBonusValue)} strong />
          <ResultRow label={copy.dripBonusDividends} value={fmtMoney(result.dripBonusDividends)} strong />
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{copy.dripBonusNote}</p>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-4 sm:p-5 lg:col-span-1">
        <h2 className="mb-1 text-base font-semibold">{copy.chartValueTitle}</h2>
        <div className="mb-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: '#2563EB' }} />
            {copy.chartLegendDrip}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: '#94A3B8' }} />
            {copy.chartLegendNoDrip}
          </span>
        </div>
        <YearBarChart
          years={chartYears}
          ariaLabel={copy.chartAria}
          series={[
            { label: copy.chartLegendDrip, color: '#2563EB', values: result.rows.map((r) => r.value) },
            { label: copy.chartLegendNoDrip, color: '#94A3B8', values: result.rows.map((r) => r.valueNoDrip) },
          ]}
        />
      </section>

      <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
        <h2 className="mb-1 text-base font-semibold">{copy.chartDividendTitle}</h2>
        <div className="mb-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: '#059669' }} />
            {copy.chartLegendNetDividend}
          </span>
        </div>
        <YearBarChart
          years={chartYears}
          ariaLabel={copy.chartDividendTitle}
          series={[
            { label: copy.chartLegendNetDividend, color: '#059669', values: result.rows.map((r) => r.netDividend) },
          ]}
        />
      </section>

      <section className="lg:col-span-2">
        <h2 className="mb-2 text-xl font-bold">{copy.tableTitle}</h2>
        <div className="max-h-[420px] overflow-auto rounded-xl border border-border">
          <table className="w-full min-w-[640px] text-sm">
            <caption className="sr-only">{copy.tableCaption}</caption>
            <thead className="sticky top-0 bg-muted/90 backdrop-blur">
              <tr>
                <th scope="col" className="px-3 py-2 text-left font-medium">
                  {copy.colYear}
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium">
                  {copy.colInvested}
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium">
                  {copy.colValue}
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium">
                  {copy.colAnnualDividend}
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium">
                  {copy.colYieldOnCost}
                </th>
                {!drip ? (
                  <th scope="col" className="px-3 py-2 text-right font-medium">
                    {copy.colNoDripValue}
                  </th>
                ) : null}
              </tr>
            </thead>
            <tbody>
              {result.rows.map((r) => (
                <tr key={r.year} className="border-t border-border/60">
                  <th scope="row" className="px-3 py-1.5 text-left font-medium tabular-nums">
                    {r.year}
                  </th>
                  <td className="px-3 py-1.5 text-right tabular-nums text-muted-foreground">
                    {fmtMoney(r.invested)}
                  </td>
                  <td className="px-3 py-1.5 text-right font-semibold tabular-nums">{fmtMoney(r.value)}</td>
                  <td className="px-3 py-1.5 text-right tabular-nums text-muted-foreground">
                    {fmtMoney(r.netDividend)}
                  </td>
                  <td className="px-3 py-1.5 text-right tabular-nums">{fmtNum(r.yieldOnCost, 1)}%</td>
                  {!drip ? (
                    <td className="px-3 py-1.5 text-right tabular-nums text-muted-foreground">
                      {fmtMoney(r.valueNoDrip)}
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
