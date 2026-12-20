import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import StockPageShell from '@/components/calculators/StockPageShell';
import DividendFireCalculator from '@/components/calculators/DividendFireCalculator';
import { calcDividendFire, fmtMoney, fmtPercentValue } from '@/data/stockCalculators';
import {
  DIVIDEND_FIRE_COPY,
  SHELL_COPY,
  fillTemplate,
  toStockLocale,
} from '@/data/investmentCopy';
import { buildInvestmentMetadata, normalizeStockLocale } from '@/lib/investmentSeo';
import { isAvailable } from '@/data/pageAvailability';
import { isLocale } from '@/i18n/config';

const PATH = '/calculators/finance/dividend-fire';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const loc = normalizeStockLocale(params.locale);
  const copy = DIVIDEND_FIRE_COPY[toStockLocale(loc)];
  return buildInvestmentMetadata(loc, PATH, copy.metaTitle, copy.metaDescription);
}

const EXAMPLE = calcDividendFire(
  {
    targetMonthly: 3_000,
    yieldPct: 4,
    taxRatePct: 15,
    currentValue: 50_000,
    monthlyContribution: 1_000,
    growthPct: 0,
  },
  2026,
);

export default function DividendFirePage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  if (!isAvailable(PATH, params.locale)) notFound();

  const loc = params.locale;
  const key = toStockLocale(loc);
  const copy = DIVIDEND_FIRE_COPY[key];
  const shell = SHELL_COPY[key];
  const L = (path: string) => `/${loc}${path}`;
  const headline = fillTemplate(copy.headlineLabel, { amount: fmtMoney(3_000) });
  const timeText = EXAMPLE.alreadyReached
    ? copy.alreadyReachedLabel
    : `${EXAMPLE.years}${copy.yearsUnit}${EXAMPLE.months > 0 ? ` ${EXAMPLE.months}${copy.monthsUnit}` : ''}`;

  return (
    <StockPageShell
      locale={loc}
      path={PATH}
      name={copy.h1}
      description={copy.metaDescription}
      h1={copy.h1}
      lede={
        <>
          <p>{copy.lede}</p>
          <p className="mt-2">{copy.lede2}</p>
        </>
      }
      breadcrumb={[
        { name: shell.home, href: `/${loc}` },
        { name: shell.calculators, href: L('/calculators') },
        { name: shell.finance, href: L('/calculators/finance') },
        { name: copy.h1, href: L(PATH) },
      ]}
      faqs={copy.faq}
      noteTitle={copy.noteTitle}
      noteBody={copy.noteBody}
      related={
        <section aria-labelledby="related-calcs">
          <h2 id="related-calcs" className="mb-3 text-xl font-bold">
            {shell.relatedTitle}
          </h2>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {copy.relatedLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={L(item.href)}
                  className="flex items-center justify-between rounded-lg border border-border px-4 py-3 text-sm hover:bg-accent"
                >
                  <span className="min-w-0 truncate">{item.label}</span>
                  <span aria-hidden className="ml-2 shrink-0 text-muted-foreground">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      }
    >
      <DividendFireCalculator copy={copy} currentYear={2026} />

      <section className="mt-10" aria-labelledby="how-fire">
        <h2 id="how-fire" className="mb-3 text-xl font-bold">
          {copy.howTitle}
        </h2>
        <div className="space-y-2 text-sm leading-relaxed text-muted-foreground">
          {copy.howBody.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-border bg-muted/40 p-4 text-sm">
          <h3 className="mb-2 font-semibold text-foreground">{copy.formulaTitle}</h3>
          <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-muted-foreground">
            {copy.formulaBody}
          </pre>
        </div>
        <div className="mt-6">
          <h3 className="mb-2 text-base font-semibold">{copy.tipsTitle}</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
            {copy.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="fire-example">
        <h2 id="fire-example" className="mb-2 text-xl font-bold">
          {copy.exampleTitle}
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">{copy.exampleLede}</p>
        <dl className="grid grid-cols-2 gap-3 rounded-xl border border-border p-4 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-xs text-muted-foreground">{headline}</dt>
            <dd className="mt-0.5 text-base font-bold tabular-nums">{fmtMoney(EXAMPLE.requiredAssets)}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">{copy.yearsLabelResult}</dt>
            <dd className="mt-0.5 text-base font-bold tabular-nums">{timeText}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">{copy.targetYearLabel}</dt>
            <dd className="mt-0.5 text-base font-bold tabular-nums">{EXAMPLE.targetYear}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">{copy.currentMonthlyLabel}</dt>
            <dd className="mt-0.5 text-base font-bold tabular-nums">{fmtMoney(EXAMPLE.currentMonthlyNet)}</dd>
          </div>
        </dl>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[460px] text-sm">
            <caption className="sr-only">{copy.tableCaption}</caption>
            <thead className="bg-muted/50">
              <tr>
                <th scope="col" className="px-4 py-2 text-left font-medium">
                  {copy.colYear}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colValue}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colMonthlyDividend}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colProgress}
                </th>
              </tr>
            </thead>
            <tbody>
              {EXAMPLE.milestones.map((m, i) => (
                <tr key={`${m.year}-${i}`} className="border-t border-border/60">
                  <th scope="row" className="px-4 py-2 text-left font-medium tabular-nums">
                    {m.year}
                  </th>
                  <td className="px-4 py-2 text-right tabular-nums">{fmtMoney(m.value)}</td>
                  <td className="px-4 py-2 text-right tabular-nums text-muted-foreground">
                    {fmtMoney(m.monthlyNetDividend)}
                  </td>
                  <td className="px-4 py-2 text-right tabular-nums text-muted-foreground">
                    {fmtPercentValue(Math.min(1.5, m.monthlyNetDividend / 3_000), 0)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </StockPageShell>
  );
}
