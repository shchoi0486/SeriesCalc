'use client';

import React, { useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { niceCeilMax } from '@/components/calculators/DividendCalculator';
import { calcDividendFire, fmtCompactMoney, fmtMoney, fmtPercentValue } from '@/data/stockCalculators';
import { fillTemplate, type DividendFireCopy } from '@/data/investmentCopy';

function toNumber(value: string): number {
  const cleaned = value.replace(/[^0-9.\-]/g, '');
  if (cleaned === '' || cleaned === '-' || cleaned === '.') return 0;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function Field({
  id,
  label,
  hint,
  value,
  onChange,
  prefix,
  suffix,
}: {
  id: string;
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
  suffix?: string;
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
          inputMode="decimal"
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

function FireLineChart({
  data,
  required,
  ariaLabel,
}: {
  data: { year: number; value: number }[];
  required: number;
  ariaLabel: string;
}) {
  const W = 640;
  const H = 220;
  const padL = 52;
  const padR = 10;
  const padT = 12;
  const padB = 24;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const maxYear = Math.max(1, data[data.length - 1]?.year ?? 1);
  const finiteRequired = Number.isFinite(required) ? required : 0;
  const maxValue = Math.max(...data.map((d) => d.value), finiteRequired, 1);
  const yMax = niceCeilMax(maxValue);
  const x = (year: number) => padL + (year / maxYear) * innerW;
  const y = (v: number) => padT + innerH - (Math.max(0, v) / yMax) * innerH;
  const points = data.map((d) => `${x(d.year).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  const area = `${padL},${padT + innerH} ${points} ${x(maxYear).toFixed(1)},${padT + innerH}`;
  const step = Math.max(1, Math.ceil(maxYear / 8));
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} className="h-auto w-full">
      {ticks.map((t) => (
        <g key={t}>
          <line
            x1={padL}
            x2={W - padR}
            y1={y(yMax * t)}
            y2={y(yMax * t)}
            stroke="currentColor"
            strokeOpacity={0.12}
          />
          <text
            x={padL - 6}
            y={y(yMax * t) + 3}
            textAnchor="end"
            fontSize="10"
            fill="currentColor"
            fillOpacity={0.55}
          >
            {fmtCompactMoney(yMax * t)}
          </text>
        </g>
      ))}
      <polygon points={area} fill="#2563EB" fillOpacity={0.1} />
      <polyline points={points} fill="none" stroke="#2563EB" strokeWidth={2.2} strokeLinejoin="round" />
      {finiteRequired > 0 ? (
        <line
          x1={padL}
          x2={W - padR}
          y1={y(finiteRequired)}
          y2={y(finiteRequired)}
          stroke="#059669"
          strokeWidth={1.8}
          strokeDasharray="6 4"
        />
      ) : null}
      {data.map((d, i) =>
        i % step === 0 || i === data.length - 1 ? (
          <text
            key={d.year}
            x={x(d.year)}
            y={H - 8}
            textAnchor="middle"
            fontSize="10"
            fill="currentColor"
            fillOpacity={0.55}
          >
            {d.year}
          </text>
        ) : null,
      )}
    </svg>
  );
}

export interface DividendFireDefaults {
  targetMonthly?: number;
  yieldPct?: number;
  taxRatePct?: number;
  currentValue?: number;
  monthlyContribution?: number;
  growthPct?: number;
}

export default function DividendFireCalculator({
  copy,
  defaults,
  currentYear = 2026,
}: {
  copy: DividendFireCopy;
  defaults?: DividendFireDefaults;
  currentYear?: number;
}) {
  const [target, setTarget] = useState(String(defaults?.targetMonthly ?? 3000));
  const [yieldPct, setYieldPct] = useState(String(defaults?.yieldPct ?? 4));
  const [taxRatePct, setTaxRatePct] = useState(String(defaults?.taxRatePct ?? 15));
  const [current, setCurrent] = useState(String(defaults?.currentValue ?? 50000));
  const [monthly, setMonthly] = useState(String(defaults?.monthlyContribution ?? 1000));
  const [growth, setGrowth] = useState(String(defaults?.growthPct ?? 0));

  const targetMonthlyNum = toNumber(target);

  const result = useMemo(
    () =>
      calcDividendFire(
        {
          targetMonthly: toNumber(target),
          yieldPct: toNumber(yieldPct),
          taxRatePct: toNumber(taxRatePct),
          currentValue: toNumber(current),
          monthlyContribution: toNumber(monthly),
          growthPct: toNumber(growth),
        },
        currentYear,
      ),
    [target, yieldPct, taxRatePct, current, monthly, growth, currentYear],
  );

  const headline = fillTemplate(copy.headlineLabel, { amount: fmtMoney(targetMonthlyNum) });
  const timeText = result.alreadyReached
    ? copy.alreadyReachedLabel
    : `${result.years}${copy.yearsUnit}${result.months > 0 ? ` ${result.months}${copy.monthsUnit}` : ''}`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
        <h2 className="mb-4 text-base font-semibold">{copy.inputsTitle}</h2>
        <div className="space-y-4">
          <Field id="target" label={copy.targetLabel} hint={copy.targetHint} value={target} onChange={setTarget} prefix="$" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field id="fire-yield" label={copy.yieldLabel} hint={copy.yieldHint} value={yieldPct} onChange={setYieldPct} suffix="%" />
            <Field id="fire-tax" label={copy.taxLabel} hint={copy.taxHint} value={taxRatePct} onChange={setTaxRatePct} suffix="%" />
            <Field id="fire-current" label={copy.currentLabel} hint={copy.currentHint} value={current} onChange={setCurrent} prefix="$" />
            <Field id="fire-monthly" label={copy.monthlyLabel} hint={copy.monthlyHint} value={monthly} onChange={setMonthly} prefix="$" />
            <Field id="fire-growth" label={copy.growthLabel} hint={copy.growthHint} value={growth} onChange={setGrowth} suffix="%" />
          </div>
        </div>
      </section>

      <section className="min-w-0 space-y-4">
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 sm:p-5">
          <p className="text-sm text-muted-foreground">{headline}</p>
          <p className="mt-1 break-all text-3xl font-bold tabular-nums text-foreground sm:text-4xl">
            {result.validYield ? fmtMoney(result.requiredAssets) : '—'}
          </p>
          {!result.validYield ? (
            <p className="mt-2 text-sm text-destructive">{copy.invalidYieldLabel}</p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">{copy.requiredAssetsNote}</p>
          )}
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-muted-foreground">{copy.yearsLabelResult}</p>
              <p className="font-semibold tabular-nums">{timeText}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{copy.targetYearLabel}</p>
              <p className="font-semibold tabular-nums">{result.alreadyReached ? '—' : result.targetYear}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{copy.progressLabel}</p>
              <p className="font-semibold tabular-nums">{fmtPercentValue(result.progress, 1)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{copy.gapLabel}</p>
              <p className="font-semibold tabular-nums">{Number.isFinite(result.gap) ? fmtMoney(result.gap) : '—'}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{copy.currentMonthlyLabel}</p>
              <p className="font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                {fmtMoney(result.currentMonthlyNet)}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">{copy.requiredAssetsLabel}</p>
              <p className="font-semibold tabular-nums">{fmtMoney(result.requiredAssets)}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
          <h2 className="mb-1 text-base font-semibold">{copy.chartTitle}</h2>
          <div className="mb-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-4" style={{ background: '#2563EB' }} />
              {copy.chartValueLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-4 border-t-2 border-dashed" style={{ borderColor: '#059669' }} />
              {copy.chartRequiredLabel}
            </span>
          </div>
          <FireLineChart data={result.chart} required={result.requiredAssets} ariaLabel={copy.chartAria} />
        </div>
      </section>

      <section className="lg:col-span-2">
        <h2 className="mb-2 text-xl font-bold">{copy.tableTitle}</h2>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[520px] text-sm">
            <caption className="sr-only">{copy.tableCaption}</caption>
            <thead className="bg-muted/50">
              <tr>
                <th scope="col" className="px-3 py-2 text-left font-medium">
                  {copy.colYear}
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium">
                  {copy.colValue}
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium">
                  {copy.colMonthlyDividend}
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium">
                  {copy.colProgress}
                </th>
              </tr>
            </thead>
            <tbody>
              {result.milestones.map((m, i) => (
                <tr key={`${m.year}-${i}`} className="border-t border-border/60">
                  <th scope="row" className="px-3 py-2 text-left font-medium tabular-nums">
                    {m.year}
                  </th>
                  <td className="px-3 py-2 text-right tabular-nums">{fmtMoney(m.value)}</td>
                  <td className="px-3 py-2 text-right tabular-nums text-muted-foreground">
                    {fmtMoney(m.monthlyNetDividend)}
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums text-muted-foreground">
                    {targetMonthlyNum > 0 ? fmtPercentValue(Math.min(1.5, m.monthlyNetDividend / targetMonthlyNum), 0) : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
