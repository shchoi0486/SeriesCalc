import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import StockPageShell from '@/components/calculators/StockPageShell';
import DividendCalculator from '@/components/calculators/DividendCalculator';
import {
  DIVIDEND_ASSETS,
  DIVIDEND_ASSET_SUMMARIES,
  calcDividendDrip,
  dividendAssetSlug,
  fmtMoney,
  fmtNum,
} from '@/data/stockCalculators';
import {
  ASSET_TYPE_COPY,
  DIVIDEND_COPY,
  SHELL_COPY,
  toStockLocale,
} from '@/data/investmentCopy';
import { buildInvestmentMetadata, normalizeStockLocale } from '@/lib/investmentSeo';
import { isAvailable } from '@/data/pageAvailability';
import { isLocale } from '@/i18n/config';

const PATH = '/calculators/finance/dividend-calculator';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const loc = normalizeStockLocale(params.locale);
  const copy = DIVIDEND_COPY[toStockLocale(loc)];
  return buildInvestmentMetadata(loc, PATH, copy.metaTitle, copy.metaDescription);
}

const EXAMPLE = calcDividendDrip({
  initial: 10_000,
  monthly: 500,
  yieldPct: 3.7,
  growthPct: 11,
  priceGrowthPct: 0,
  years: 20,
  taxRatePct: 15,
  drip: true,
});

const EXAMPLE_YEARS = [1, 5, 10, 15, 20];

export default function DividendCalculatorPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  if (!isAvailable(PATH, params.locale)) notFound();

  const loc = params.locale;
  const key = toStockLocale(loc);
  const copy = DIVIDEND_COPY[key];
  const shell = SHELL_COPY[key];
  const typeCopy = ASSET_TYPE_COPY[key];
  const L = (path: string) => `/${loc}${path}`;
  const exampleRows = EXAMPLE.rows.filter((r) => EXAMPLE_YEARS.includes(r.year));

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
      <DividendCalculator copy={copy} tickers={DIVIDEND_ASSET_SUMMARIES} />

      <section className="mt-10" aria-labelledby="how-drip">
        <h2 id="how-drip" className="mb-3 text-xl font-bold">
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

      <section className="mt-10" aria-labelledby="drip-example">
        <h2 id="drip-example" className="mb-2 text-xl font-bold">
          {copy.exampleTitle}
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">{copy.exampleLede}</p>
        <dl className="mb-3 grid grid-cols-2 gap-3 rounded-xl border border-border p-4 text-sm sm:grid-cols-4">
          {[
            [copy.finalValue, fmtMoney(EXAMPLE.finalValue)],
            [copy.totalInvested, fmtMoney(EXAMPLE.totalInvested)],
            [copy.totalGrossDividends, fmtMoney(EXAMPLE.totalGrossDividends)],
            [copy.yieldOnCostLabel, `${fmtNum(EXAMPLE.finalYieldOnCost, 1)}%`],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-0.5 text-base font-bold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[560px] text-sm">
            <caption className="sr-only">{copy.tableCaption}</caption>
            <thead className="bg-muted/50">
              <tr>
                <th scope="col" className="px-4 py-2 text-left font-medium">
                  {copy.colYear}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colInvested}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colValue}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colAnnualDividend}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colYieldOnCost}
                </th>
              </tr>
            </thead>
            <tbody>
              {exampleRows.map((r) => (
                <tr key={r.year} className="border-t border-border/60">
                  <th scope="row" className="px-4 py-2 text-left font-medium tabular-nums">
                    {r.year}
                  </th>
                  <td className="px-4 py-2 text-right tabular-nums text-muted-foreground">
                    {fmtMoney(r.invested)}
                  </td>
                  <td className="px-4 py-2 text-right font-semibold tabular-nums">{fmtMoney(r.value)}</td>
                  <td className="px-4 py-2 text-right tabular-nums text-muted-foreground">
                    {fmtMoney(r.netDividend)}
                  </td>
                  <td className="px-4 py-2 text-right tabular-nums">{fmtNum(r.yieldOnCost, 1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="dividend-assets">
        <h2 id="dividend-assets" className="mb-2 text-xl font-bold">
          {copy.assetsTitle}
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">{copy.assetsLede}</p>
        <ul className="grid grid-cols-1 gap-1.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {DIVIDEND_ASSETS.map((asset) => (
            <li key={asset.ticker}>
              <Link
                href={L(`${PATH}/${dividendAssetSlug(asset.ticker)}`)}
                className="flex items-center justify-between gap-2 rounded-md border border-border/70 px-3 py-2 hover:bg-accent"
              >
                <span className="min-w-0">
                  <span className="block font-semibold">{asset.ticker}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {typeCopy.labels[asset.type]}
                  </span>
                </span>
                <span className="shrink-0 text-right text-xs tabular-nums text-muted-foreground">
                  <span className="block font-medium text-foreground">
                    {copy.yieldShort} {fmtNum(asset.yieldPct, 1)}%
                  </span>
                  <span>{copy.growthShort} +{fmtNum(asset.growthPct, 1)}%</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">{copy.presetNote}</p>
      </section>
    </StockPageShell>
  );
}
