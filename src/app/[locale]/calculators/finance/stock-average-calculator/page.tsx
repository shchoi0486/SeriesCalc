import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import StockPageShell from '@/components/calculators/StockPageShell';
import StockAverageCalculator from '@/components/calculators/StockAverageCalculator';
import { calcStockAverage, fmtMoney, fmtNum, fmtShares } from '@/data/stockCalculators';
import {
  SHELL_COPY,
  STOCK_AVERAGE_COPY,
  fillTemplate,
  toStockLocale,
} from '@/data/investmentCopy';
import { buildInvestmentMetadata, normalizeStockLocale } from '@/lib/investmentSeo';
import { isAvailable } from '@/data/pageAvailability';
import { isLocale } from '@/i18n/config';

const PATH = '/calculators/finance/stock-average-calculator';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const loc = normalizeStockLocale(params.locale);
  const copy = STOCK_AVERAGE_COPY[toStockLocale(loc)];
  return buildInvestmentMetadata(loc, PATH, copy.metaTitle, copy.metaDescription);
}

const EXAMPLE = calcStockAverage({
  currentShares: 100,
  avgPrice: 150,
  addShares: 200,
  addPrice: 100,
  currentPrice: 105,
});
const BEFORE_RISE = ((150 - 105) / 105) * 100;

export default function StockAveragePage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  if (!isAvailable(PATH, params.locale)) notFound();

  const loc = params.locale;
  const key = toStockLocale(loc);
  const copy = STOCK_AVERAGE_COPY[key];
  const shell = SHELL_COPY[key];
  const L = (path: string) => `/${loc}${path}`;

  const statusText = fillTemplate(copy.breakEvenStatusUp, {
    price: fmtMoney(EXAMPLE.currentPrice, 2),
    pct: fmtNum(EXAMPLE.breakEvenRisePct, 1),
    avg: fmtMoney(EXAMPLE.newAvgPrice, 2),
  });

  const exampleRows: [string, string, string, string, boolean][] = [
    [copy.rowCurrent, fmtShares(EXAMPLE.currentShares), fmtMoney(EXAMPLE.avgPrice, 2), fmtMoney(EXAMPLE.currentCost), false],
    [copy.rowAdded, fmtShares(EXAMPLE.addShares), fmtMoney(EXAMPLE.addPrice, 2), fmtMoney(EXAMPLE.addedCost), false],
    [copy.rowTotal, fmtShares(EXAMPLE.totalShares), fmtMoney(EXAMPLE.newAvgPrice, 2), fmtMoney(EXAMPLE.totalCost), true],
  ];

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
      <StockAverageCalculator copy={copy} />

      <section className="mt-10" aria-labelledby="how-average">
        <h2 id="how-average" className="mb-3 text-xl font-bold">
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

      <section className="mt-10" aria-labelledby="average-example">
        <h2 id="average-example" className="mb-2 text-xl font-bold">
          {copy.exampleTitle}
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">{copy.exampleLede}</p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[420px] text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th scope="col" className="px-4 py-2 text-left font-medium" />
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colShares}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colAvgPrice}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {copy.colCost}
                </th>
              </tr>
            </thead>
            <tbody>
              {exampleRows.map(([label, shares, avg, cost, strong]) => (
                <tr key={label} className="border-t border-border/60">
                  <th scope="row" className={`px-4 py-2 text-left ${strong ? 'font-semibold' : 'font-normal'}`}>
                    {label}
                  </th>
                  <td className={`px-4 py-2 text-right tabular-nums ${strong ? 'font-semibold' : ''}`}>{shares}</td>
                  <td className={`px-4 py-2 text-right tabular-nums ${strong ? 'font-semibold' : ''}`}>{avg}</td>
                  <td className={`px-4 py-2 text-right tabular-nums ${strong ? 'font-semibold' : ''}`}>{cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{statusText}</p>
        <p className="mt-1 text-sm font-medium tabular-nums">
          {copy.breakEvenRiseLabel}: {fmtNum(BEFORE_RISE, 1)}% → {fmtNum(EXAMPLE.breakEvenRisePct, 1)}%
        </p>
      </section>
    </StockPageShell>
  );
}
