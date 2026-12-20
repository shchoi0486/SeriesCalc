'use client';

import React, { useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  calcCapitalGains,
  fmtPct,
  fmtUsd,
  type CapitalGainsState,
  type FilingStatus,
  type HoldingPeriod,
} from '@/data/usCapitalGainsTax';
import { fillTemplate, type CapitalGainsCopy } from '@/data/investmentCopy';

function toNumber(value: string): number {
  const cleaned = value.replace(/[^0-9.\-]/g, '');
  if (cleaned === '' || cleaned === '-' || cleaned === '.') return 0;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function MoneyField({
  id,
  label,
  hint,
  value,
  onChange,
}: {
  id: string;
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="min-w-0">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
      </Label>
      <div className="relative mt-1">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
          $
        </span>
        <Input
          id={id}
          inputMode="decimal"
          className="pl-7 tabular-nums"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={hint ? `${id}-hint` : undefined}
        />
      </div>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-xs leading-snug text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function ResultRow({ label, value, strong, muted }: { label: string; value: string; strong?: boolean; muted?: boolean }) {
  return (
    <div
      className={`flex items-baseline justify-between gap-3 border-b border-border/60 py-2 text-sm last:border-b-0 ${
        muted ? 'text-muted-foreground' : ''
      }`}
    >
      <span className={strong ? 'font-semibold text-foreground' : ''}>{label}</span>
      <span className={`shrink-0 tabular-nums ${strong ? 'font-semibold text-foreground' : ''}`}>{value}</span>
    </div>
  );
}

export default function CapitalGainsCalculator({
  copy,
  states,
  defaultState = 'california',
}: {
  copy: CapitalGainsCopy;
  states: CapitalGainsState[];
  defaultState?: string;
}) {
  const [sale, setSale] = useState('25000');
  const [basis, setBasis] = useState('10000');
  const [holding, setHolding] = useState<HoldingPeriod>('long');
  const [filing, setFiling] = useState<FilingStatus>('single');
  const [income, setIncome] = useState('110000');
  const [stateSlug, setStateSlug] = useState(
    states.some((s) => s.slug === defaultState) ? defaultState : states[0]?.slug ?? 'california',
  );

  const stateRecord = states.find((s) => s.slug === stateSlug) ?? states[0];

  const result = useMemo(
    () =>
      calcCapitalGains({
        salePrice: toNumber(sale),
        costBasis: toNumber(basis),
        holding,
        ordinaryTaxableIncome: toNumber(income),
        filing,
        state: stateRecord,
      }),
    [sale, basis, holding, income, filing, stateRecord],
  );

  const filingLabels: Record<FilingStatus, string> = {
    single: copy.filingSingle,
    joint: copy.filingJoint,
    head: copy.filingHead,
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
        <h2 className="mb-4 text-base font-semibold">{copy.inputsTitle}</h2>
        <div className="space-y-4">
          <MoneyField id="sale" label={copy.saleLabel} hint={copy.saleHint} value={sale} onChange={setSale} />
          <MoneyField id="basis" label={copy.basisLabel} hint={copy.basisHint} value={basis} onChange={setBasis} />

          <div className="min-w-0">
            <Label className="text-sm font-medium">{copy.holdingLabel}</Label>
            <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2" role="group" aria-label={copy.holdingLabel}>
              <button
                type="button"
                aria-pressed={holding === 'short'}
                onClick={() => setHolding('short')}
                className={`rounded-md border px-3 py-2 text-left text-sm font-medium transition-colors ${
                  holding === 'short'
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground'
                }`}
              >
                {copy.shortLabel}
              </button>
              <button
                type="button"
                aria-pressed={holding === 'long'}
                onClick={() => setHolding('long')}
                className={`rounded-md border px-3 py-2 text-left text-sm font-medium transition-colors ${
                  holding === 'long'
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground'
                }`}
              >
                {copy.longLabel}
              </button>
            </div>
            <p className="mt-1 text-xs leading-snug text-muted-foreground">
              {holding === 'short' ? copy.shortHint : copy.longHint}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="min-w-0">
              <Label htmlFor="filing" className="text-sm font-medium">
                {copy.filingLabel}
              </Label>
              <select
                id="filing"
                value={filing}
                onChange={(e) => setFiling(e.target.value as FilingStatus)}
                className="mt-1 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                {(['single', 'joint', 'head'] as FilingStatus[]).map((f) => (
                  <option key={f} value={f}>
                    {filingLabels[f]}
                  </option>
                ))}
              </select>
            </div>
            <div className="min-w-0">
              <Label htmlFor="state" className="text-sm font-medium">
                {copy.stateLabel}
              </Label>
              <select
                id="state"
                value={stateSlug}
                onChange={(e) => setStateSlug(e.target.value)}
                className="mt-1 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                {states.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <p className="-mt-2 text-xs leading-snug text-muted-foreground">{copy.stateHint}</p>

          <MoneyField id="income" label={copy.incomeLabel} hint={copy.incomeHint} value={income} onChange={setIncome} />
        </div>
      </section>

      <section className="min-w-0 space-y-4">
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 sm:p-5">
          <p className="text-sm text-muted-foreground">
            {result.isLoss ? copy.lossHeadline : copy.headlineLabel}
          </p>
          <p className="mt-1 break-all text-3xl font-bold tabular-nums text-foreground sm:text-4xl">
            {fmtUsd(result.totalTax)}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-muted-foreground">{copy.effectiveRateLabel}</p>
              <p className="font-semibold tabular-nums">{fmtPct(result.effectiveRate)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{copy.netProfitLabel}</p>
              <p
                className={`font-semibold tabular-nums ${
                  result.afterTaxProfit >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-destructive'
                }`}
              >
                {fmtUsd(result.afterTaxProfit)}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">{copy.federalTaxLabel}</p>
              <p className="font-semibold tabular-nums">{fmtUsd(result.federalTax)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{copy.stateTaxLabel}</p>
              <p className="font-semibold tabular-nums">{fmtUsd(result.stateTax)}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
          <div>
            <ResultRow label={copy.netProceedsLabel} value={fmtUsd(result.salePrice)} />
            <ResultRow label={copy.costBasisLabel} value={fmtUsd(result.costBasis)} />
            <ResultRow label={copy.gainLabel} value={fmtUsd(result.gain)} strong />
            <ResultRow label={copy.federalTaxLabel} value={fmtUsd(result.federalTax)} strong />
            {result.holding === 'long' && result.gain > 0 ? (
              <>
                <ResultRow label={copy.ltcgAt0Label} value={fmtUsd(result.ltcgAt0)} muted />
                <ResultRow label={copy.ltcgAt15Label} value={fmtUsd(result.ltcgAt15)} muted />
                <ResultRow label={copy.ltcgAt20Label} value={fmtUsd(result.ltcgAt20)} muted />
              </>
            ) : null}
            {result.holding === 'short' && result.gain > 0 ? (
              <p className="py-2 text-xs leading-relaxed text-muted-foreground">
                {fillTemplate(copy.shortRateNote, { rate: String(result.federalMarginalRate) })}
              </p>
            ) : null}
            <ResultRow label={copy.niitLabel} value={fmtUsd(result.niit)} />
            <ResultRow label={`${copy.stateTaxLabel} · ${result.stateName}`} value={fmtUsd(result.stateTax)} />
            <ResultRow label={copy.totalTaxLabel} value={fmtUsd(result.totalTax)} strong />
            <ResultRow label={copy.netProfitLabel} value={fmtUsd(result.afterTaxProfit)} strong />
          </div>

          <div className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
            {result.niit === 0 && result.gain > 0 ? <p>{copy.niitZeroNote}</p> : null}
            {result.stateStructure === 'none' ? (
              <p>{fillTemplate(copy.stateNoTaxNote, { state: result.stateName })}</p>
            ) : null}
            {result.isLoss ? <p>{copy.lossNote}</p> : null}
          </div>
        </div>

        {!result.isLoss ? (
          <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
            <h2 className="mb-2 text-base font-semibold">{copy.compareTitle}</h2>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div
                className={`rounded-lg border p-3 ${
                  result.holding === 'short' ? 'border-primary bg-primary/5' : 'border-border'
                }`}
              >
                <p className="text-xs text-muted-foreground">{copy.compareShortLabel}</p>
                <p className="mt-1 text-lg font-bold tabular-nums">
                  {result.holding === 'short' ? fmtUsd(result.totalTax) : fmtUsd(result.alternateTotalTax)}
                </p>
              </div>
              <div
                className={`rounded-lg border p-3 ${
                  result.holding === 'long' ? 'border-primary bg-primary/5' : 'border-border'
                }`}
              >
                <p className="text-xs text-muted-foreground">{copy.compareLongLabel}</p>
                <p className="mt-1 text-lg font-bold tabular-nums">
                  {result.holding === 'long' ? fmtUsd(result.totalTax) : fmtUsd(result.alternateTotalTax)}
                </p>
              </div>
            </div>
            {result.holdingAdvantage > 0 ? (
              <p className="mt-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                {fillTemplate(copy.compareSaveShort, { amount: fmtUsd(result.holdingAdvantage) })}
              </p>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">{copy.compareSaveLong}</p>
            )}
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{copy.compareHint}</p>
          </div>
        ) : null}
      </section>
    </div>
  );
}
