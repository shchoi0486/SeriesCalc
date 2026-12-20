import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import StockPageShell from '@/components/calculators/StockPageShell';
import CapitalGainsCalculator from '@/components/calculators/CapitalGainsCalculator';
import TaxToolPicks, { type TaxToolOverride } from '@/components/calculators/TaxToolPicks';
import { US_STATES_2026 } from '@/data/usStates2026';
import {
  LTCG_BRACKETS_2026,
  calcCapitalGains,
  fmtPct,
  fmtUsd,
  toCapitalGainsState,
} from '@/data/usCapitalGainsTax';
import type { FilingStatus } from '@/data/usFederalTax2026';
import {
  CAPITAL_GAINS_COPY,
  SHELL_COPY,
  fillTemplate,
  toStockLocale,
} from '@/data/investmentCopy';
import { buildInvestmentMetadata, normalizeStockLocale } from '@/lib/investmentSeo';
import { isAvailable } from '@/data/pageAvailability';
import { isLocale } from '@/i18n/config';

const PATH = '/calculators/finance/capital-gains-tax';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const loc = normalizeStockLocale(params.locale);
  const copy = CAPITAL_GAINS_COPY[toStockLocale(loc)];
  return buildInvestmentMetadata(loc, PATH, copy.metaTitle, copy.metaDescription);
}

const STATES = US_STATES_2026.map(toCapitalGainsState);
const CA = toCapitalGainsState(US_STATES_2026.find((s) => s.slug === 'california') ?? US_STATES_2026[0]);

const EXAMPLE_BASE = {
  salePrice: 25_000,
  costBasis: 10_000,
  ordinaryTaxableIncome: 110_000,
  filing: 'single' as FilingStatus,
  state: CA,
};
const EXAMPLE_LONG = calcCapitalGains({ ...EXAMPLE_BASE, holding: 'long' });
const EXAMPLE_SHORT = calcCapitalGains({ ...EXAMPLE_BASE, holding: 'short' });

const BRACKET_ROWS: { status: FilingStatus; zero: number; fifteen: number }[] = (
  ['single', 'joint', 'head'] as FilingStatus[]
).map((status) => ({
  status,
  zero: LTCG_BRACKETS_2026[status].zeroUpTo,
  fifteen: LTCG_BRACKETS_2026[status].fifteenUpTo,
}));

export default function CapitalGainsTaxPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  if (!isAvailable(PATH, params.locale)) notFound();

  const loc = params.locale;
  const key = toStockLocale(loc);
  const copy = CAPITAL_GAINS_COPY[key];
  const shell = SHELL_COPY[key];
  const L = (path: string) => `/${loc}${path}`;

  const filingNames: Record<FilingStatus, string> = {
    single: copy.filingSingle,
    joint: copy.filingJoint,
    head: copy.filingHead,
  };

  const toolOverrides: Record<string, TaxToolOverride> = Object.fromEntries(
    copy.tools.map((tool) => [
      tool.slug,
      { name: tool.name, badge: tool.badge, bestFor: tool.bestFor, features: tool.features },
    ]),
  );

  const savingShortVsLong = EXAMPLE_SHORT.totalTax - EXAMPLE_LONG.totalTax;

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
      <CapitalGainsCalculator copy={copy} states={STATES} defaultState="california" />

      <section className="mt-10" aria-labelledby="how-capgains">
        <h2 id="how-capgains" className="mb-3 text-xl font-bold">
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

      <section className="mt-10" aria-labelledby="ltcg-brackets">
        <h2 id="ltcg-brackets" className="mb-2 text-xl font-bold">
          {copy.bracketsTitle}
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">{copy.bracketsCaption}</p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[460px] text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th scope="col" className="px-4 py-2 text-left font-medium">
                  {copy.colStatus}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colZero}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colFifteen}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colTwenty}
                </th>
              </tr>
            </thead>
            <tbody>
              {BRACKET_ROWS.map((row) => (
                <tr key={row.status} className="border-t border-border/60">
                  <th scope="row" className="px-4 py-2 text-left font-medium">
                    {filingNames[row.status]}
                  </th>
                  <td className="px-4 py-2 text-right tabular-nums">{fmtUsd(row.zero)}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{fmtUsd(row.fifteen)}</td>
                  <td className="px-4 py-2 text-right tabular-nums text-muted-foreground">
                    &gt; {fmtUsd(row.fifteen)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 rounded-xl border border-border bg-card p-4">
          <h3 className="mb-1 text-base font-semibold">{copy.niitTitle}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{copy.niitBody}</p>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="capgains-example">
        <h2 id="capgains-example" className="mb-2 text-xl font-bold">
          {copy.exampleTitle}
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">{copy.exampleLede}</p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[420px] text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th scope="col" className="px-4 py-2 text-left font-medium" />
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.compareLongLabel}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.compareShortLabel}
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                [copy.gainLabel, fmtUsd(EXAMPLE_LONG.gain), fmtUsd(EXAMPLE_SHORT.gain)],
                [copy.federalTaxLabel, fmtUsd(EXAMPLE_LONG.federalTax), fmtUsd(EXAMPLE_SHORT.federalTax)],
                [copy.niitLabel, fmtUsd(EXAMPLE_LONG.niit), fmtUsd(EXAMPLE_SHORT.niit)],
                [`${copy.stateTaxLabel} · ${EXAMPLE_LONG.stateName}`, fmtUsd(EXAMPLE_LONG.stateTax), fmtUsd(EXAMPLE_SHORT.stateTax)],
                [copy.totalTaxLabel, fmtUsd(EXAMPLE_LONG.totalTax), fmtUsd(EXAMPLE_SHORT.totalTax)],
                [copy.netProfitLabel, fmtUsd(EXAMPLE_LONG.afterTaxProfit), fmtUsd(EXAMPLE_SHORT.afterTaxProfit)],
                [copy.effectiveRateLabel, fmtPct(EXAMPLE_LONG.effectiveRate), fmtPct(EXAMPLE_SHORT.effectiveRate)],
              ].map(([label, long, short], i) => (
                <tr key={label} className="border-t border-border/60">
                  <th scope="row" className={`px-4 py-2 text-left font-normal ${i >= 4 ? 'font-semibold' : ''}`}>
                    {label}
                  </th>
                  <td className={`px-4 py-2 text-right tabular-nums ${i >= 4 ? 'font-semibold' : ''}`}>{long}</td>
                  <td className="px-4 py-2 text-right tabular-nums text-muted-foreground">{short}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {savingShortVsLong > 0 ? (
          <p className="mt-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
            {fillTemplate(copy.compareSaveShort, { amount: fmtUsd(savingShortVsLong) })}
          </p>
        ) : null}
      </section>

      <TaxToolPicks
        heading={copy.toolsHeading}
        intro={copy.toolsIntro}
        sponsoredLabel={copy.toolsSponsored}
        ctaLabel={copy.toolsCta}
        note={copy.toolsNote}
        overrides={toolOverrides}
      />
    </StockPageShell>
  );
}
