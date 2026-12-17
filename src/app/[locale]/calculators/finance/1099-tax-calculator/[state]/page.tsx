import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Us1099Calculator from '@/components/calculators/Us1099Calculator';
import TaxPageShell from '@/components/calculators/TaxPageShell';
import TaxToolPicks from '@/components/calculators/TaxToolPicks';
import {
  US_STATES_2026,
  calc1099Tax,
  formatPercent,
  formatUsd,
  getUsState,
  type UsState,
} from '@/data/us1099Tax';
import { US_OCCUPATIONS } from '@/data/us1099Occupations';

const PAGE_PATH = '/calculators/finance/1099-tax-calculator';
const INCOMES = [50_000, 80_000, 120_000];

export const dynamicParams = false;

export function generateStaticParams() {
  return US_STATES_2026.map((state) => ({ state: state.slug }));
}

function exampleFor(state: UsState, income: number) {
  return calc1099Tax({
    gross1099: income,
    expenses: 0,
    wages: 0,
    retirementHealth: 0,
    filing: 'single',
    state: state.slug,
    sstb: false,
  });
}

function rateSummary(state: UsState): string {
  const single = state.brackets.single.map((b) => b.rate);
  if (state.structure === 'none') return 'no state income tax';
  if (single.length <= 1) return `a flat ${single[0]}% state income tax`;
  return `state income tax rates from ${single[0]}% to ${single[single.length - 1]}%`;
}

export function generateMetadata({ params }: { params: { state: string } }): Metadata {
  const state = getUsState(params.state);
  if (!state) return {};
  const example = exampleFor(state, 80_000);
  const title = `${state.name} 1099 Tax Calculator 2026 — Self-Employment & State Income Tax`;
  const description =
    state.structure === 'none'
      ? `${state.name} has no state income tax on self-employment income. Estimate 2026 federal income tax and the 15.3% self-employment tax on 1099 income, plus quarterly payments.`
      : `Estimate 2026 taxes on 1099 income in ${state.name}: ${rateSummary(state)}, a ${
          state.standardDeduction.single > 0
            ? `${formatUsd(state.standardDeduction.single)} state standard deduction`
            : 'state exemption'
        }, plus federal income tax and 15.3% self-employment tax. On $80,000, total tax is about ${formatUsd(
          example.totalTax,
        )}.`;
  return {
    title,
    description,
    alternates: {
      canonical: `/en${PAGE_PATH}/${state.slug}`,
      languages: { en: `/en${PAGE_PATH}/${state.slug}`, 'x-default': `/en${PAGE_PATH}/${state.slug}` },
    },
    openGraph: {
      title,
      description,
      url: `/en${PAGE_PATH}/${state.slug}`,
      type: 'website',
    },
  };
}

export default function StateTaxPage({ params }: { params: { locale: string; state: string } }) {
  if (params.locale !== 'en') notFound();
  const state = getUsState(params.state);
  if (!state) notFound();

  const base = exampleFor(state, 80_000);
  const noTax = state.structure === 'none';
  const compareStates = US_STATES_2026.filter(
    (s) => ['california', 'texas', 'florida', 'new-york', 'illinois', 'washington'].includes(s.slug) && s.slug !== state.slug,
  );

  const faqs = [
    {
      q: noTax
        ? `Does ${state.name} have a state income tax on 1099 income?`
        : `How much is ${state.name} income tax on self-employment income?`,
      a: noTax
        ? `No. ${state.name} does not tax wages or self-employment profit, so a 1099 worker there owes only federal income tax and the 15.3% self-employment tax. ${
            state.localTax ? state.localTax : ''
          }`.trim()
        : `${state.name} taxes self-employment profit the same way it taxes wages, starting from your federal adjusted gross income. ${state.caveat}${
            state.localTax ? ` ${state.localTax}` : ''
          }`.trim(),
    },
    {
      q: `How much tax do I pay on $80,000 of 1099 income in ${state.name}?`,
      a: `For a single filer with $80,000 of 1099 income, no business expenses and no other income, we estimate ${formatUsd(
        base.totalTax,
      )} in total 2026 tax: ${formatUsd(base.federalTax)} federal income tax, ${formatUsd(
        base.seTax,
      )} self-employment tax and ${formatUsd(base.stateTax)} of ${state.name} income tax. That is ${formatPercent(
        base.effectiveRate,
      )} of gross income, or about ${formatUsd(base.quarterlyPayment)} per quarter.`,
    },
    {
      q: `Do I need to make estimated tax payments in ${state.name}?`,
      a: noTax
        ? `${state.name} does not require state estimated payments because it has no individual income tax. Federal estimates still apply: if you expect to owe $1,000 or more for the year, pay by April 15, June 15 and September 15, 2026 and January 15, 2027.`
        : `Most states that levy an income tax expect quarterly estimates once you owe more than a few hundred dollars, and they usually follow the same four dates as the IRS: April 15, June 15 and September 15, 2026 and January 15, 2027. Adding ${formatUsd(
            base.stateTax / 4,
          )} per quarter to your federal payment keeps ${state.name} current. Check your state revenue department for its exact threshold.`,
    },
    {
      q: `What is ${state.name}’s standard deduction for 2026?`,
      a:
        state.standardDeduction.single > 0
          ? `${formatUsd(state.standardDeduction.single)} for a single filer and ${formatUsd(
              state.standardDeduction.joint,
            )} for a married couple filing jointly, on top of ${
              state.personalExemption.single > 0
                ? `a ${formatUsd(state.personalExemption.single)} personal exemption`
                : 'any exemption credit the state allows'
            }.`
          : state.personalExemption.single > 0
            ? `${state.name} does not offer a standard deduction; it uses a ${formatUsd(
                state.personalExemption.single,
              )} personal exemption for a single filer (${formatUsd(state.personalExemption.joint)} joint) instead.`
            : `${state.name} does not offer a standard deduction or personal exemption; the full federal AGI is taxable at the state rate.`,
    },
  ];

  return (
    <TaxPageShell
      h1={`${state.name} 1099 Tax Calculator (2026)`}
      lede={
        <>
          <p>
            {noTax
              ? `${state.name} has no individual income tax, so a 1099 worker there pays only federal income tax and the 15.3% self-employment tax. The calculator below still matters: federal tax plus self-employment tax usually costs 20%–30% of net profit, far more than most people set aside.`
              : `${state.name} taxes self-employment profit alongside your federal return. For 2026 ${state.name} has ${rateSummary(
                  state,
                )} and a ${formatUsd(
                  state.standardDeduction.single,
                )} standard deduction for single filers, so the state line on an $80,000 1099 is about ${formatUsd(
                  base.stateTax,
                )}.`}
          </p>
          <p className="mt-2">
            Enter your own income and expenses below — the calculator starts with {state.name} selected and
            $80,000 of 1099 income.
          </p>
        </>
      }
      breadcrumb={[
        { name: 'Home', href: '/en' },
        { name: 'Finance', href: '/en/calculators/finance' },
        { name: '1099 Tax Calculator', href: `/en${PAGE_PATH}` },
        { name: state.name, href: `/en${PAGE_PATH}/${state.slug}` },
      ]}
      faqs={faqs}
      related={
        <div className="space-y-8">
          <section aria-labelledby="compare-states">
            <h2 id="compare-states" className="mb-3 text-xl font-bold">
              Compare {state.name} with other states
            </h2>
            <ul className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
              {compareStates.map((s) => (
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
            <p className="mt-2 text-xs text-muted-foreground">
              <Link href={`/en${PAGE_PATH}`} className="underline">
                See all 51 states and the full 1099 tax calculator
              </Link>
              .
            </p>
          </section>

          <section aria-labelledby="occ-links">
            <h2 id="occ-links" className="mb-3 text-xl font-bold">
              1099 taxes by type of work
            </h2>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {US_OCCUPATIONS.map((occ) => (
                <li key={occ.slug}>
                  <Link
                    href={`/en${PAGE_PATH}/occupation/${occ.slug}`}
                    className="flex items-start gap-3 rounded-lg border border-border p-3 text-sm hover:bg-accent"
                  >
                    <span aria-hidden>{occ.emoji}</span>
                    <span className="min-w-0">{occ.name} taxes</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      }
    >
      <Us1099Calculator defaults={{ state: state.slug, gross1099: 80_000, expenses: 0 }} />

      <section className="mt-10" aria-labelledby="state-examples">
        <h2 id="state-examples" className="mb-2 text-xl font-bold">
          Total tax on common 1099 incomes in {state.name}
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">
          Single filer, no business expenses, no other income. Real bills are lower once you deduct mileage
          and business costs.
        </p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[520px] text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th scope="col" className="px-4 py-2 text-left font-medium">
                  1099 income
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  Federal
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  SE tax
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {state.name}
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  Total
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  Effective
                </th>
              </tr>
            </thead>
            <tbody>
              {INCOMES.map((income) => {
                const r = exampleFor(state, income);
                return (
                  <tr key={income} className="border-t border-border/60">
                    <th scope="row" className="px-4 py-2 text-left font-medium tabular-nums">
                      {formatUsd(income)}
                    </th>
                    <td className="px-4 py-2 text-right tabular-nums text-muted-foreground">
                      {formatUsd(r.federalTax)}
                    </td>
                    <td className="px-4 py-2 text-right tabular-nums text-muted-foreground">
                      {formatUsd(r.seTax)}
                    </td>
                    <td className="px-4 py-2 text-right tabular-nums text-muted-foreground">
                      {formatUsd(r.stateTax)}
                    </td>
                    <td className="px-4 py-2 text-right font-semibold tabular-nums">{formatUsd(r.totalTax)}</td>
                    <td className="px-4 py-2 text-right tabular-nums text-muted-foreground">
                      {formatPercent(r.effectiveRate)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="state-rules">
        <h2 id="state-rules" className="mb-2 text-xl font-bold">
          {state.name} income tax rules for 2026
        </h2>
        <p className="mb-3 text-sm leading-relaxed text-muted-foreground">{state.caveat}</p>

        {state.structure === 'none' ? (
          <p className="rounded-lg border border-border bg-muted/40 p-4 text-sm">
            {state.name} has no individual income tax, so there is no state bracket table, standard deduction
            or exemption to apply. A 1099 worker still files a federal return and pays self-employment tax.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[480px] text-sm">
              <caption className="px-4 pt-3 text-left text-xs text-muted-foreground">
                {state.name} 2026 brackets on state taxable income
              </caption>
              <thead className="bg-muted/50">
                <tr>
                  <th scope="col" className="px-4 py-2 text-right font-medium">
                    Rate
                  </th>
                  <th scope="col" className="px-4 py-2 text-right font-medium">
                    Single — income over
                  </th>
                  <th scope="col" className="px-4 py-2 text-right font-medium">
                    Married filing jointly — income over
                  </th>
                </tr>
              </thead>
              <tbody>
                {state.brackets.single.map((bracket, i) => {
                  const joint = state.brackets.joint[i] ?? state.brackets.joint[state.brackets.joint.length - 1];
                  return (
                    <tr key={`${bracket.rate}-${bracket.from}`} className="border-t border-border/60">
                      <td className="px-4 py-2 text-right font-medium tabular-nums">{bracket.rate}%</td>
                      <td className="px-4 py-2 text-right tabular-nums text-muted-foreground">
                        {formatUsd(bracket.from)}
                      </td>
                      <td className="px-4 py-2 text-right tabular-nums text-muted-foreground">
                        {joint ? formatUsd(joint.from) : '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 rounded-xl border border-border p-4 text-sm sm:grid-cols-2">
          <div className="flex justify-between gap-3 border-b border-border/50 py-1">
            <dt className="text-muted-foreground">Standard deduction (single)</dt>
            <dd className="font-medium tabular-nums">
              {state.standardDeduction.single > 0 ? formatUsd(state.standardDeduction.single) : 'None'}
            </dd>
          </div>
          <div className="flex justify-between gap-3 border-b border-border/50 py-1">
            <dt className="text-muted-foreground">Standard deduction (joint)</dt>
            <dd className="font-medium tabular-nums">
              {state.standardDeduction.joint > 0 ? formatUsd(state.standardDeduction.joint) : 'None'}
            </dd>
          </div>
          <div className="flex justify-between gap-3 border-b border-border/50 py-1 sm:border-b-0">
            <dt className="text-muted-foreground">Personal exemption (single / joint)</dt>
            <dd className="font-medium tabular-nums">
              {state.personalExemption.single > 0
                ? `${formatUsd(state.personalExemption.single)} / ${formatUsd(state.personalExemption.joint)}`
                : 'None'}
            </dd>
          </div>
          <div className="flex justify-between gap-3 py-1">
            <dt className="text-muted-foreground">Exemption credit (single / joint)</dt>
            <dd className="font-medium tabular-nums">
              {state.exemptionCredit.single > 0
                ? `${formatUsd(state.exemptionCredit.single)} / ${formatUsd(state.exemptionCredit.joint)}`
                : 'None'}
            </dd>
          </div>
        </dl>

        {state.localTax ? (
          <p className="mt-3 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-relaxed">
            <strong className="font-semibold">Local taxes are not included.</strong> {state.localTax}
          </p>
        ) : null}
      </section>

      <TaxToolPicks heading={`Filing a ${state.name} 1099 return`} />
    </TaxPageShell>
  );
}
