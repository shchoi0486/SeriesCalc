'use client';

import React, { useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { calcStockAverage, fmtMoney, fmtNum, fmtPctNumber, fmtShares } from '@/data/stockCalculators';
import { fillTemplate, type StockAverageCopy } from '@/data/investmentCopy';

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
}: {
  id: string;
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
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
          className={`${prefix ? 'pl-7' : ''} tabular-nums`}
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

function priceText(value: number): string {
  return fmtMoney(value, value > 0 && Math.abs(value) < 1000 ? 2 : 2);
}

export interface StockAverageDefaults {
  currentShares?: number;
  avgPrice?: number;
  addShares?: number;
  addAmount?: number;
  addPrice?: number;
  currentPrice?: number;
  mode?: 'shares' | 'amount';
}

export default function StockAverageCalculator({
  copy,
  defaults,
}: {
  copy: StockAverageCopy;
  defaults?: StockAverageDefaults;
}) {
  const [mode, setMode] = useState<'shares' | 'amount'>(defaults?.mode ?? 'shares');
  const [currentShares, setCurrentShares] = useState(String(defaults?.currentShares ?? 100));
  const [avgPrice, setAvgPrice] = useState(String(defaults?.avgPrice ?? 150));
  const [addShares, setAddShares] = useState(String(defaults?.addShares ?? 200));
  const [addAmount, setAddAmount] = useState(String(defaults?.addAmount ?? 20000));
  const [addPrice, setAddPrice] = useState(String(defaults?.addPrice ?? 100));
  const [currentPrice, setCurrentPrice] = useState(String(defaults?.currentPrice ?? 105));

  const addPriceNum = toNumber(addPrice);
  const addAmountNum = toNumber(addAmount);
  const effectiveAddShares =
    mode === 'amount' ? (addPriceNum > 0 ? addAmountNum / addPriceNum : 0) : toNumber(addShares);

  const result = useMemo(
    () =>
      calcStockAverage({
        currentShares: toNumber(currentShares),
        avgPrice: toNumber(avgPrice),
        addShares: effectiveAddShares,
        addPrice: addPriceNum,
        currentPrice: toNumber(currentPrice),
      }),
    [currentShares, avgPrice, effectiveAddShares, addPriceNum, currentPrice],
  );

  const absRise = Math.abs(result.breakEvenRisePct);
  const abovePct = result.newAvgPrice > 0 ? ((result.currentPrice - result.newAvgPrice) / result.newAvgPrice) * 100 : 0;
  const statusText = result.alreadyAboveAverage
    ? fillTemplate(copy.breakEvenStatusAbove, {
        price: priceText(result.currentPrice),
        pct: fmtNum(abovePct, 1),
        avg: priceText(result.newAvgPrice),
      })
    : absRise < 0.005
      ? fillTemplate(copy.breakEvenStatusFlat, {
          price: priceText(result.currentPrice),
          avg: priceText(result.newAvgPrice),
        })
      : fillTemplate(copy.breakEvenStatusUp, {
          price: priceText(result.currentPrice),
          pct: fmtNum(absRise, 1),
          avg: priceText(result.newAvgPrice),
        });

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
        <h2 className="mb-4 text-base font-semibold">{copy.inputsTitle}</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              id="cur-shares"
              label={copy.currentSharesLabel}
              hint={copy.currentSharesHint}
              value={currentShares}
              onChange={setCurrentShares}
            />
            <Field
              id="avg-price"
              label={copy.avgPriceLabel}
              hint={copy.avgPriceHint}
              value={avgPrice}
              onChange={setAvgPrice}
              prefix="$"
            />
          </div>

          <div className="min-w-0">
            <Label className="text-sm font-medium">{copy.modeLabel}</Label>
            <div className="mt-1 grid grid-cols-2 gap-2" role="group" aria-label={copy.modeLabel}>
              <button
                type="button"
                aria-pressed={mode === 'shares'}
                onClick={() => setMode('shares')}
                className={`rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
                  mode === 'shares'
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground'
                }`}
              >
                {copy.modeShares}
              </button>
              <button
                type="button"
                aria-pressed={mode === 'amount'}
                onClick={() => setMode('amount')}
                className={`rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
                  mode === 'amount'
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground'
                }`}
              >
                {copy.modeAmount}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {mode === 'shares' ? (
              <Field
                id="add-shares"
                label={copy.addSharesLabel}
                hint={copy.addSharesHint}
                value={addShares}
                onChange={setAddShares}
              />
            ) : (
              <Field
                id="add-amount"
                label={copy.addAmountLabel}
                hint={copy.addAmountHint}
                value={addAmount}
                onChange={setAddAmount}
                prefix="$"
              />
            )}
            <Field
              id="add-price"
              label={copy.addPriceLabel}
              hint={copy.addPriceHint}
              value={addPrice}
              onChange={setAddPrice}
              prefix="$"
            />
          </div>

          {mode === 'amount' ? (
            <p className="-mt-2 text-xs text-muted-foreground">
              {fillTemplate(copy.addComputedShares, {
                shares: fmtShares(effectiveAddShares, 2),
                price: priceText(addPriceNum),
              })}
            </p>
          ) : null}

          <Field
            id="current-price"
            label={copy.currentPriceLabel}
            hint={copy.currentPriceHint}
            value={currentPrice}
            onChange={setCurrentPrice}
            prefix="$"
          />
        </div>
      </section>

      <section className="min-w-0 space-y-4">
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 sm:p-5">
          <p className="text-sm text-muted-foreground">{copy.headlineLabel}</p>
          <p className="mt-1 break-all text-3xl font-bold tabular-nums text-foreground sm:text-4xl">
            {priceText(result.newAvgPrice)}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{statusText}</p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-muted-foreground">{copy.totalSharesLabel}</p>
              <p className="font-semibold tabular-nums">{fmtShares(result.totalShares, 2)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{copy.totalInvestedLabel}</p>
              <p className="font-semibold tabular-nums">{fmtMoney(result.totalCost)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{copy.addedCostLabel}</p>
              <p className="font-semibold tabular-nums">{fmtMoney(result.addedCost)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{copy.avgReductionLabel}</p>
              <p className="font-semibold tabular-nums">{fmtPctNumber(result.avgReductionPct, 1)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{copy.breakEvenRiseLabel}</p>
              <p className="font-semibold tabular-nums">{fmtPctNumber(result.breakEvenRisePct, 1)}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
          <h2 className="mb-2 text-base font-semibold">{copy.summaryTitle}</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[320px] text-sm">
              <thead>
                <tr className="text-xs text-muted-foreground">
                  <th scope="col" className="px-2 py-1.5 text-left font-medium">
                    {copy.colItem}
                  </th>
                  <th scope="col" className="px-2 py-1.5 text-right font-medium">
                    {copy.colShares}
                  </th>
                  <th scope="col" className="px-2 py-1.5 text-right font-medium">
                    {copy.colAvgPrice}
                  </th>
                  <th scope="col" className="px-2 py-1.5 text-right font-medium">
                    {copy.colCost}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-border/60">
                  <th scope="row" className="px-2 py-1.5 text-left font-normal text-muted-foreground">
                    {copy.rowCurrent}
                  </th>
                  <td className="px-2 py-1.5 text-right tabular-nums">{fmtShares(result.currentShares, 2)}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums">{priceText(result.avgPrice)}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums">{fmtMoney(result.currentCost)}</td>
                </tr>
                <tr className="border-t border-border/60">
                  <th scope="row" className="px-2 py-1.5 text-left font-normal text-muted-foreground">
                    {copy.rowAdded}
                  </th>
                  <td className="px-2 py-1.5 text-right tabular-nums">{fmtShares(result.addShares, 2)}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums">{priceText(result.addPrice)}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums">{fmtMoney(result.addedCost)}</td>
                </tr>
                <tr className="border-t border-border/60 font-semibold">
                  <th scope="row" className="px-2 py-1.5 text-left">
                    {copy.rowTotal}
                  </th>
                  <td className="px-2 py-1.5 text-right tabular-nums">{fmtShares(result.totalShares, 2)}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums">{priceText(result.newAvgPrice)}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums">{fmtMoney(result.totalCost)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
