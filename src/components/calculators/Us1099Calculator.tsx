'use client';

import React, { useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  US_STATES_2026,
  calc1099Tax,
  formatPercent,
  formatUsd,
  type FilingStatus,
} from '@/data/us1099Tax';

export interface Us1099Defaults {
  gross1099?: number;
  expenses?: number;
  wages?: number;
  filing?: FilingStatus;
  state?: string;
  sstb?: boolean;
}

const FILING_OPTIONS: { value: FilingStatus; label: string }[] = [
  { value: 'single', label: 'Single' },
  { value: 'joint', label: 'Married filing jointly' },
  { value: 'head', label: 'Head of household' },
];

function toNumber(value: string): number {
  const cleaned = value.replace(/[^0-9.]/g, '');
  if (cleaned === '') return 0;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function MoneyInput({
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
          inputMode="numeric"
          className="pl-7 tabular-nums"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={hint ? `${id}-hint` : undefined}
        />
      </div>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-xs text-muted-foreground leading-snug">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function ResultRow({
  label,
  value,
  strong,
  muted,
  negative,
}: {
  label: string;
  value: string;
  strong?: boolean;
  muted?: boolean;
  negative?: boolean;
}) {
  return (
    <div
      className={`flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-b-0 ${
        muted ? 'text-muted-foreground' : ''
      }`}
    >
      <span className={`text-sm ${strong ? 'font-semibold text-foreground' : ''}`}>{label}</span>
      <span
        className={`shrink-0 text-sm tabular-nums ${strong ? 'font-semibold text-foreground' : ''} ${
          negative ? 'text-emerald-600 dark:text-emerald-400' : ''
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export default function Us1099Calculator({
  defaults,
  presets = true,
}: {
  defaults?: Us1099Defaults;
  presets?: boolean;
}) {
  const initial = {
    gross: defaults?.gross1099 ?? 80_000,
    expenses: defaults?.expenses ?? 0,
    wages: defaults?.wages ?? 0,
    retirement: 0,
    filing: defaults?.filing ?? ('single' as FilingStatus),
    state: defaults?.state ?? 'california',
    sstb: defaults?.sstb ?? false,
  };

  const [gross, setGross] = useState(String(initial.gross));
  const [expenses, setExpenses] = useState(String(initial.expenses));
  const [wages, setWages] = useState(String(initial.wages));
  const [retirement, setRetirement] = useState(String(initial.retirement));
  const [filing, setFiling] = useState<FilingStatus>(initial.filing);
  const [stateSlug, setStateSlug] = useState(initial.state);
  const [sstb, setSstb] = useState(initial.sstb);

  const result = useMemo(
    () =>
      calc1099Tax({
        gross1099: toNumber(gross),
        expenses: toNumber(expenses),
        wages: toNumber(wages),
        retirementHealth: toNumber(retirement),
        filing,
        state: stateSlug,
        sstb,
      }),
    [gross, expenses, wages, retirement, filing, stateSlug, sstb],
  );

  const totalIncome = result.netProfit + result.wages;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
        <h2 className="text-base font-semibold mb-4">Your income</h2>

        <div className="space-y-4">
          <MoneyInput
            id="gross1099"
            label="1099 income (gross)"
            hint="Everything you were paid before expenses: 1099-NEC, 1099-K, platform payouts, tips and bonuses."
            value={gross}
            onChange={setGross}
          />

          {presets ? (
            <div className="flex flex-wrap gap-2 -mt-1">
              {[40_000, 60_000, 80_000, 120_000, 200_000].map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => setGross(String(amount))}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  {formatUsd(amount)}
                </button>
              ))}
            </div>
          ) : null}

          <MoneyInput
            id="expenses"
            label="Business expenses"
            hint="Mileage, platform fees, supplies, software, subcontractors, home office. Leave at 0 if you want the worst case."
            value={expenses}
            onChange={setExpenses}
          />

          <MoneyInput
            id="wages"
            label="W-2 wages (optional)"
            hint="A day job, or a spouse’s income on a joint return. Wages use up part of the Social Security wage base and the Medicare threshold."
            value={wages}
            onChange={setWages}
          />

          <MoneyInput
            id="retirement"
            label="Retirement and health insurance (optional)"
            hint="SEP-IRA, Solo 401(k) or self-employed health insurance premiums. Lowers income tax, not self-employment tax."
            value={retirement}
            onChange={setRetirement}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="min-w-0">
              <Label htmlFor="filing" className="text-sm font-medium">
                Filing status
              </Label>
              <select
                id="filing"
                value={filing}
                onChange={(e) => setFiling(e.target.value as FilingStatus)}
                className="mt-1 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                {FILING_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <Label htmlFor="state" className="text-sm font-medium">
                State of residence
              </Label>
              <select
                id="state"
                value={stateSlug}
                onChange={(e) => setStateSlug(e.target.value)}
                className="mt-1 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                {US_STATES_2026.map((s) => (
                  <option key={s.code} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label
            htmlFor="sstb"
            className="flex items-start gap-3 rounded-lg border border-border/70 bg-muted/40 p-3 text-sm"
          >
            <input
              id="sstb"
              type="checkbox"
              checked={sstb}
              onChange={(e) => setSstb(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--primary)]"
            />
            <span className="min-w-0 text-muted-foreground leading-snug">
              <span className="font-medium text-foreground">Consulting, law, health or financial services</span>{' '}
              — a specified service business. The 20% QBI deduction phases out above $201,750 (single) /
              $403,500 (joint) of taxable income.
            </span>
          </label>
        </div>
      </section>

      <section className="space-y-4 min-w-0">
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 sm:p-5">
          <p className="text-sm text-muted-foreground">Estimated 2026 tax on {formatUsd(totalIncome)} of income</p>
          <p className="mt-1 text-3xl sm:text-4xl font-bold tabular-nums text-foreground break-all">
            {formatUsd(result.totalTax)}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-muted-foreground">Effective rate</p>
              <p className="font-semibold tabular-nums">{formatPercent(result.effectiveRate)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Marginal rate</p>
              <p className="font-semibold tabular-nums">{`${result.marginalRate.toFixed(1)}%`}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Quarterly estimate</p>
              <p className="font-semibold tabular-nums">{formatUsd(result.quarterlyPayment)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">After-tax income</p>
              <p className="font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                {formatUsd(result.takeHome)}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
          <h2 className="text-base font-semibold mb-2">How the bill is built</h2>
          <div>
            <ResultRow label="Net business profit" value={formatUsd(result.netProfit)} strong />
            <ResultRow
              label="Self-employment tax (15.3%)"
              value={formatUsd(result.seTax)}
            />
            <ResultRow
              label="— Social Security 12.4%"
              value={formatUsd(result.socialSecurityTax)}
              muted
            />
            <ResultRow label="— Medicare 2.9%" value={formatUsd(result.medicareTax)} muted />
            {result.additionalMedicareTax > 0 ? (
              <ResultRow
                label="Additional Medicare 0.9%"
                value={formatUsd(result.additionalMedicareTax)}
              />
            ) : null}
            <ResultRow
              label="Less: half of SE tax (deduction)"
              value={`- ${formatUsd(result.halfSeDeduction)}`}
              muted
            />
            <ResultRow label="Adjusted gross income" value={formatUsd(result.agi)} strong />
            <ResultRow
              label="Standard deduction"
              value={`- ${formatUsd(result.standardDeduction)}`}
              muted
            />
            <ResultRow label="QBI deduction (20%)" value={`- ${formatUsd(result.qbiDeduction)}`} muted />
            <ResultRow
              label="Federal taxable income"
              value={formatUsd(result.federalTaxableIncome)}
            />
            <ResultRow label="Federal income tax" value={formatUsd(result.federalTax)} />
            <ResultRow label={`${result.stateName} income tax`} value={formatUsd(result.stateTax)} />
            <ResultRow label="Total tax" value={formatUsd(result.totalTax)} strong />
          </div>

          <div className="mt-3 space-y-2 text-xs text-muted-foreground leading-relaxed">
            {result.wages > 0 ? (
              <p>
                Because you also have {formatUsd(result.wages)} of W-2 wages, the Social Security part of
                self-employment tax stops once your combined earnings reach $184,500.
              </p>
            ) : null}
            {result.qbiSstbPhaseOut > 0 ? (
              <p>
                The QBI deduction is reduced by {formatPercent(result.qbiSstbPhaseOut, 0)} because a service
                business loses part of it inside the phase-in range.
              </p>
            ) : null}
            <p>
              Estimate only: it covers federal income tax, self-employment tax and state income tax. It does
              not include local city or county taxes, sales tax, penalties, credits you may claim, or
              itemized deductions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
