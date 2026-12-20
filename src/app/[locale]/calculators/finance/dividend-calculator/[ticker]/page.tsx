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
  getDividendAsset,
} from '@/data/stockCalculators';
import {
  ASSET_TYPE_COPY,
  DIVIDEND_COPY,
  SHELL_COPY,
  fillTemplate,
  toStockLocale,
} from '@/data/investmentCopy';
import { buildInvestmentMetadata, normalizeStockLocale } from '@/lib/investmentSeo';
import { isAvailable } from '@/data/pageAvailability';
import { isLocale } from '@/i18n/config';

const PATH = '/calculators/finance/dividend-calculator';
const INCOME_AMOUNTS = [10_000, 25_000, 50_000, 100_000, 250_000];

export const dynamicParams = false;

export function generateStaticParams() {
  return DIVIDEND_ASSETS.map((asset) => ({ ticker: dividendAssetSlug(asset.ticker) }));
}

function baseVars(ticker: string, localeKey: ReturnType<typeof toStockLocale>) {
  const asset = getDividendAsset(ticker);
  if (!asset) return null;
  const typeCopy = ASSET_TYPE_COPY[localeKey];
  const typeLabel = typeCopy.labels[asset.type];
  return {
    asset,
    vars: {
      ticker: asset.ticker,
      name: asset.name,
      type: typeLabel,
      yield: fmtNum(asset.yieldPct, 1),
      growth: fmtNum(asset.growthPct, 1),
    },
    typeLabel,
  };
}

export function generateMetadata({
  params,
}: {
  params: { locale: string; ticker: string };
}): Metadata {
  const asset = getDividendAsset(params.ticker);
  if (!asset) return {};
  const loc = normalizeStockLocale(params.locale);
  const key = toStockLocale(loc);
  const copy = DIVIDEND_COPY[key];
  const typeCopy = ASSET_TYPE_COPY[key];
  const vars = {
    ticker: asset.ticker,
    name: asset.name,
    type: typeCopy.labels[asset.type],
    yield: fmtNum(asset.yieldPct, 1),
    growth: fmtNum(asset.growthPct, 1),
  };
  return buildInvestmentMetadata(
    loc,
    `${PATH}/${dividendAssetSlug(asset.ticker)}`,
    fillTemplate(copy.tickerMetaTitle, vars),
    fillTemplate(copy.tickerMetaDescription, vars),
  );
}

export default function DividendTickerPage({
  params,
}: {
  params: { locale: string; ticker: string };
}) {
  if (!isLocale(params.locale)) notFound();
  if (!isAvailable(PATH, params.locale)) notFound();
  const asset = getDividendAsset(params.ticker);
  if (!asset) notFound();

  const loc = params.locale;
  const key = toStockLocale(loc);
  const copy = DIVIDEND_COPY[key];
  const shell = SHELL_COPY[key];
  const typeCopy = ASSET_TYPE_COPY[key];
  const base = baseVars(params.ticker, key);
  if (!base) notFound();
  const { vars, typeLabel } = base;
  const L = (path: string) => `/${loc}${path}`;
  const slug = dividendAssetSlug(asset.ticker);

  const annual10k = (10_000 * asset.yieldPct) / 100;
  const monthly10k = annual10k / 12;
  const afterTax10k = annual10k * 0.85;

  const res10 = calcDividendDrip({
    initial: 10_000,
    monthly: 0,
    yieldPct: asset.yieldPct,
    growthPct: asset.growthPct,
    priceGrowthPct: 0,
    years: 10,
    taxRatePct: 15,
    drip: true,
  });
  const d10 = res10.finalGrossDividend;
  const yoc10 = res10.finalYieldOnCost;

  const fullVars: Record<string, string> = {
    ...vars,
    annual10k: fmtMoney(annual10k),
    monthly10k: fmtMoney(monthly10k),
    afterTax10k: fmtMoney(afterTax10k),
    v10: fmtMoney(res10.finalValue),
    d10: fmtMoney(d10),
    yoc10: `${fmtNum(yoc10, 1)}%`,
    typeBlurb: typeCopy.blurbs[asset.type],
  };

  const faqs = copy.tickerFaq.map((item) => ({
    q: fillTemplate(item.q, fullVars),
    a: fillTemplate(item.a, fullVars),
  }));

  const sameType = DIVIDEND_ASSETS.filter((a) => a.type === asset.type && a.ticker !== asset.ticker);
  const others = DIVIDEND_ASSETS.filter((a) => a.type !== asset.type && a.ticker !== asset.ticker);
  const relatedAssets = [...sameType, ...others].slice(0, 8);

  const h1 = fillTemplate(copy.tickerH1, vars);

  return (
    <StockPageShell
      locale={loc}
      path={`${PATH}/${slug}`}
      name={h1}
      description={fillTemplate(copy.tickerMetaDescription, vars)}
      h1={h1}
      lede={<p>{fillTemplate(copy.tickerLede, fullVars)}</p>}
      breadcrumb={[
        { name: shell.home, href: `/${loc}` },
        { name: shell.calculators, href: L('/calculators') },
        { name: shell.finance, href: L('/calculators/finance') },
        { name: copy.h1, href: L(PATH) },
        { name: asset.ticker, href: L(`${PATH}/${slug}`) },
      ]}
      faqs={faqs}
      noteTitle={copy.noteTitle}
      noteBody={copy.noteBody}
      related={
        <div className="space-y-8">
          <section aria-labelledby="ticker-related">
            <h2 id="ticker-related" className="mb-3 text-xl font-bold">
              {fillTemplate(copy.tickerRelatedTitle, { type: typeLabel })}
            </h2>
            <ul className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
              {relatedAssets.map((a) => (
                <li key={a.ticker}>
                  <Link
                    href={L(`${PATH}/${dividendAssetSlug(a.ticker)}`)}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 hover:bg-accent"
                  >
                    <span className="font-semibold">{a.ticker}</span>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {fmtNum(a.yieldPct, 1)}%
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm">
              <Link href={L(PATH)} className="text-primary underline">
                {copy.tickerAllLink}
              </Link>
            </p>
          </section>
          <section aria-labelledby="ticker-tools">
            <h2 id="ticker-tools" className="mb-3 text-xl font-bold">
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
        </div>
      }
    >
      <DividendCalculator
        copy={copy}
        tickers={DIVIDEND_ASSET_SUMMARIES}
        defaults={{
          ticker: slug,
          yieldPct: asset.yieldPct,
          growthPct: asset.growthPct,
        }}
      />

      <section className="mt-8 rounded-xl border border-border bg-card p-4 sm:p-5" aria-labelledby="ticker-snapshot">
        <h2 id="ticker-snapshot" className="mb-3 text-lg font-bold">
          {fillTemplate(copy.snapshotTitle, vars)}
        </h2>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          {[
            [copy.snapshotName, asset.name],
            [copy.snapshotType, typeLabel],
            [copy.snapshotYield, `${fmtNum(asset.yieldPct, 1)}%`],
            [copy.snapshotGrowth, `${fmtNum(asset.growthPct, 1)}%`],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex items-baseline justify-between gap-3 border-b border-border/50 py-1.5"
            >
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="text-right font-medium tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-xs text-muted-foreground">{copy.tickerPresetNote}</p>
      </section>

      <section className="mt-10" aria-labelledby="ticker-income">
        <h2 id="ticker-income" className="mb-2 text-xl font-bold">
          {fillTemplate(copy.tickerIncomeTitle, vars)}
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">
          {fillTemplate(copy.tickerIncomeLede, vars)}
        </p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[480px] text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th scope="col" className="px-4 py-2 text-left font-medium">
                  {copy.colInvestment}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colAnnualGross}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colMonthlyGross}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colAnnualAfterTax}
                </th>
              </tr>
            </thead>
            <tbody>
              {INCOME_AMOUNTS.map((amount) => {
                const annual = (amount * asset.yieldPct) / 100;
                return (
                  <tr key={amount} className="border-t border-border/60">
                    <th scope="row" className="px-4 py-2 text-left font-medium tabular-nums">
                      {fmtMoney(amount)}
                    </th>
                    <td className="px-4 py-2 text-right tabular-nums">{fmtMoney(annual)}</td>
                    <td className="px-4 py-2 text-right tabular-nums text-muted-foreground">
                      {fmtMoney(annual / 12)}
                    </td>
                    <td className="px-4 py-2 text-right tabular-nums text-muted-foreground">
                      {fmtMoney(annual * 0.85)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="ticker-example">
        <h2 id="ticker-example" className="mb-2 text-xl font-bold">
          {fillTemplate(copy.tickerExampleTitle, vars)}
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">
          {fillTemplate(copy.tickerExampleLede, vars)}
        </p>
        <dl className="grid grid-cols-2 gap-3 rounded-xl border border-border p-4 text-sm sm:grid-cols-3">
          {[
            [copy.finalValue, fmtMoney(res10.finalValue)],
            [copy.totalGrossDividends, fmtMoney(res10.totalGrossDividends)],
            [copy.yieldOnCostLabel, `${fmtNum(yoc10, 1)}%`],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-0.5 text-base font-bold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm">
          <Link href={L(PATH)} className="text-primary underline">
            {copy.tickerBackLink}
          </Link>
        </p>
      </section>
    </StockPageShell>
  );
}
