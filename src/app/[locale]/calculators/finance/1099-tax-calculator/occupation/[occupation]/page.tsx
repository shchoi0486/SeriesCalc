import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Us1099Calculator from '@/components/calculators/Us1099Calculator';
import TaxPageShell from '@/components/calculators/TaxPageShell';
import TaxToolPicks from '@/components/calculators/TaxToolPicks';
import { calc1099Tax, formatPercent, formatUsd, getUsState } from '@/data/us1099Tax';
import { US_OCCUPATIONS, getOccupation } from '@/data/us1099Occupations';

const PAGE_PATH = '/calculators/finance/1099-tax-calculator';

const SMALL_WORDS = new Set(['and', '&', 'of', 'the', 'for', 'a']);

function titleCase(text: string): string {
  return text
    .split(' ')
    .map((word) =>
      SMALL_WORDS.has(word.toLowerCase()) || word.length === 0
        ? word
        : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(' ');
}

export const dynamicParams = false;

export function generateStaticParams() {
  return US_OCCUPATIONS.map((occ) => ({ occupation: occ.slug }));
}

export function generateMetadata({ params }: { params: { occupation: string } }): Metadata {
  const occ = getOccupation(params.occupation);
  if (!occ) return {};
  return {
    title: occ.metaTitle,
    description: occ.metaDescription,
    alternates: {
      canonical: `/en${PAGE_PATH}/occupation/${occ.slug}`,
      languages: {
        en: `/en${PAGE_PATH}/occupation/${occ.slug}`,
        'x-default': `/en${PAGE_PATH}/occupation/${occ.slug}`,
      },
    },
    openGraph: {
      title: occ.metaTitle,
      description: occ.metaDescription,
      url: `/en${PAGE_PATH}/occupation/${occ.slug}`,
      type: 'website',
    },
  };
}

export default function OccupationTaxPage({
  params,
}: {
  params: { locale: string; occupation: string };
}) {
  if (params.locale !== 'en') notFound();
  const occ = getOccupation(params.occupation);
  if (!occ) notFound();

  const stateRecord = getUsState(occ.defaults.state);
  const example = calc1099Tax({
    gross1099: occ.defaults.gross1099,
    expenses: occ.defaults.expenses,
    wages: occ.defaults.wages,
    retirementHealth: 0,
    filing: occ.defaults.filing,
    state: occ.defaults.state,
    sstb: occ.defaults.sstb,
  });

  const faqs = [
    ...occ.faqs,
    {
      q: `How much tax does a ${occ.shortName.toLowerCase()} pay on ${formatUsd(occ.defaults.gross1099)}?`,
      a: `${occ.exampleNote} Total 2026 tax comes to about ${formatUsd(example.totalTax)} — ${formatUsd(
        example.federalTax,
      )} federal, ${formatUsd(example.seTax)} self-employment tax and ${formatUsd(
        example.stateTax,
      )} state — which is ${formatPercent(example.effectiveRate)} of net profit and roughly ${formatUsd(
        example.quarterlyPayment,
      )} per quarter.`,
    },
  ];

  const otherStates = ['california', 'texas', 'florida', 'new-york', 'illinois', 'washington']
    .map((slug) => getUsState(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <TaxPageShell
      h1={`${titleCase(occ.name)} Tax Calculator (2026)`}
      lede={<p>{occ.intro}</p>}
      breadcrumb={[
        { name: 'Home', href: '/en' },
        { name: 'Finance', href: '/en/calculators/finance' },
        { name: '1099 Tax Calculator', href: `/en${PAGE_PATH}` },
        { name: `${titleCase(occ.shortName)} Taxes`, href: `/en${PAGE_PATH}/occupation/${occ.slug}` },
      ]}
      faqs={faqs}
      related={
        <div className="space-y-8">
          <section aria-labelledby="state-links">
            <h2 id="state-links" className="mb-3 text-xl font-bold">
              {occ.shortName} taxes by state
            </h2>
            <ul className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
              {otherStates.map((s) => (
                <li key={s.code}>
                  <Link
                    href={`/en${PAGE_PATH}/${s.slug}`}
                    className="flex items-center justify-between rounded-lg border border-border px-4 py-2.5 hover:bg-accent"
                  >
                    <span>{s.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {s.structure === 'none'
                        ? 'No income tax'
                        : `Top ${s.brackets.single[s.brackets.single.length - 1]?.rate ?? 0}%`}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="other-occupations">
            <h2 id="other-occupations" className="mb-3 text-xl font-bold">
              Other 1099 occupations
            </h2>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {US_OCCUPATIONS.filter((o) => o.slug !== occ.slug).map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/en${PAGE_PATH}/occupation/${o.slug}`}
                    className="flex items-start gap-3 rounded-lg border border-border p-3 text-sm hover:bg-accent"
                  >
                    <span aria-hidden>{o.emoji}</span>
                    <span className="min-w-0">{o.name} taxes</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      }
    >
      <Us1099Calculator
        defaults={{
          gross1099: occ.defaults.gross1099,
          expenses: occ.defaults.expenses,
          filing: occ.defaults.filing,
          state: occ.defaults.state,
          sstb: occ.defaults.sstb,
        }}
      />

      <section className="mt-10" aria-labelledby="reporting">
        <h2 id="reporting" className="mb-2 text-xl font-bold">
          How the income is reported
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{occ.reporting}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          <strong className="font-medium text-foreground">Typical income range:</strong> {occ.incomeRange}
        </p>
      </section>

      <section className="mt-10" aria-labelledby="deductions">
        <h2 id="deductions" className="mb-2 text-xl font-bold">
          Deductions that move the needle for a {occ.shortName.toLowerCase()}
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">
          Percentages and ranges below are typical patterns, not IRS limits — replace them with your own
          records.
        </p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th scope="col" className="px-4 py-2 text-left font-medium">
                  Expense
                </th>
                <th scope="col" className="px-4 py-2 text-left font-medium">
                  How it works
                </th>
                <th scope="col" className="px-4 py-2 text-left font-medium">
                  Typical amount
                </th>
              </tr>
            </thead>
            <tbody>
              {occ.deductions.map((d) => (
                <tr key={d.item} className="border-t border-border/60 align-top">
                  <th scope="row" className="px-4 py-2 text-left font-medium">
                    {d.item}
                  </th>
                  <td className="px-4 py-2 text-muted-foreground">{d.how}</td>
                  <td className="px-4 py-2 whitespace-nowrap text-muted-foreground">{d.typical}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 rounded-lg border border-border bg-muted/40 p-3 text-sm leading-relaxed">
          <strong className="font-semibold">Mileage:</strong> {occ.mileage}
        </p>
      </section>

      <section className="mt-10" aria-labelledby="worked-example">
        <h2 id="worked-example" className="mb-2 text-xl font-bold">
          Worked example
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">
          {occ.exampleNote} {stateRecord ? `Filed in ${stateRecord.name}.` : ''}
        </p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[480px] text-sm">
            <tbody>
              {[
                { label: 'Gross 1099 income', value: formatUsd(example.gross1099) },
                { label: 'Business expenses', value: `− ${formatUsd(example.expenses)}` },
                { label: 'Net business profit', value: formatUsd(example.netProfit), strong: true },
                { label: 'Self-employment tax (15.3%)', value: formatUsd(example.seTax) },
                { label: 'Federal income tax', value: formatUsd(example.federalTax) },
                { label: `State income tax (${example.stateName})`, value: formatUsd(example.stateTax) },
                { label: 'Total 2026 tax', value: formatUsd(example.totalTax), strong: true },
                { label: 'After-tax profit', value: formatUsd(example.takeHome) },
                { label: 'Quarterly payment', value: formatUsd(example.quarterlyPayment) },
              ].map((row) => (
                <tr key={row.label} className="border-b border-border/60 last:border-b-0">
                  <th scope="row" className={`px-4 py-2 text-left font-normal ${row.strong ? 'font-semibold' : ''}`}>
                    {row.label}
                  </th>
                  <td className={`px-4 py-2 text-right tabular-nums ${row.strong ? 'font-semibold' : ''}`}>
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Effective tax rate {formatPercent(example.effectiveRate)} of net profit; marginal federal bracket{' '}
          {example.federalMarginalRate}%.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="pitfalls">
        <h2 id="pitfalls" className="mb-2 text-xl font-bold">
          Mistakes that cost {occ.shortName.toLowerCase()}s money
        </h2>
        <ul className="space-y-2 text-sm leading-relaxed">
          {occ.pitfalls.map((p) => (
            <li key={p} className="flex gap-2">
              <span aria-hidden className="text-muted-foreground">
                —
              </span>
              <span className="min-w-0">{p}</span>
            </li>
          ))}
        </ul>
      </section>

      <TaxToolPicks heading={`Filing software for ${occ.shortName.toLowerCase()}s`} />

      <p className="mt-6 text-sm text-muted-foreground">
        Not sure about your state?{' '}
        <Link href={`/en${PAGE_PATH}`} className="underline">
          Open the full 1099 tax calculator
        </Link>{' '}
        and switch states to compare the bill.
      </p>
    </TaxPageShell>
  );
}
