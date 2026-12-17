import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Us1099Calculator from '@/components/calculators/Us1099Calculator';
import TaxPageShell from '@/components/calculators/TaxPageShell';
import TaxToolPicks from '@/components/calculators/TaxToolPicks';
import {
  ESTIMATED_TAX_DATES_2026,
  FEDERAL_STANDARD_DEDUCTION_2026,
  MILEAGE_RATE_2026,
  QBI_THRESHOLD_2026,
  SE_WAGE_BASE_2026,
  US_STATES_2026,
  calc1099Tax,
  formatPercent,
  formatUsd,
} from '@/data/us1099Tax';
import { US_OCCUPATIONS } from '@/data/us1099Occupations';

const PAGE_PATH = '/calculators/finance/1099-tax-calculator';

export const metadata: Metadata = {
  title: '1099 Tax Calculator 2026 — Self-Employment Tax, QBI & Quarterly Estimates',
  description:
    'Free 2026 1099 tax calculator for freelancers, gig workers and self-employed filers. See self-employment tax, federal and state income tax, the QBI deduction and your quarterly estimated payment in seconds.',
  alternates: {
    canonical: `/en${PAGE_PATH}`,
    languages: { en: `/en${PAGE_PATH}`, 'x-default': `/en${PAGE_PATH}` },
  },
  openGraph: {
    title: '1099 Tax Calculator 2026 — Self-Employment Tax & Quarterly Estimates',
    description:
      'Estimate 2026 taxes on 1099 income: 15.3% self-employment tax, federal brackets, your state’s rate and the four quarterly payments.',
    url: `/en${PAGE_PATH}`,
    type: 'website',
  },
};

const example = calc1099Tax({
  gross1099: 80_000,
  expenses: 0,
  wages: 0,
  retirementHealth: 0,
  filing: 'single',
  state: 'california',
  sstb: false,
});

const topRateLabel = (structure: string, rates: number[], brackets: { from: number }[]) => {
  if (structure === 'none' || rates.length === 0) return 'No income tax';
  const top = rates[rates.length - 1];
  const low = brackets[0]?.from > 0 ? 0 : rates[0];
  if (low === top) return `${top}% flat`;
  return `${low}%–${top}%`;
};

const faqs = [
  {
    q: 'How much tax do I owe on $80,000 of 1099 income?',
    a: `A single filer in California with $80,000 of 1099 income and no business expenses owes about ${formatUsd(
      example.totalTax,
    )} for 2026 — roughly ${formatPercent(example.effectiveRate)} of gross. That breaks into ${formatUsd(
      example.federalTax,
    )} of federal income tax, ${formatUsd(example.seTax)} of self-employment tax and ${formatUsd(
      example.stateTax,
    )} of California income tax. In a no-income-tax state such as Texas or Florida the same numbers would total about ${formatUsd(
      example.federalTax + example.seTax,
    )}.`,
  },
  {
    q: 'Why is self-employment tax 15.3% and not 7.65%?',
    a: 'Employees and employers each pay 7.65% of Social Security and Medicare tax, and the employer’s half is invisible because it is never in your paycheck. When you are self-employed you are both, so you pay 12.4% Social Security plus 2.9% Medicare on 92.35% of your net profit — an effective 14.13% of profit. You then deduct half of that amount before income tax, which reduces but does not remove the bite.',
  },
  {
    q: 'Do I have to make quarterly estimated payments?',
    a: 'If you expect to owe $1,000 or more for the year and your withholding will not cover it, yes. Payments for 2026 income were due April 15, June 15 and September 15, 2026 and January 15, 2027. You avoid the underpayment penalty by paying at least 90% of this year’s tax or 100% of last year’s (110% if last year’s AGI was above $150,000).',
  },
  {
    q: 'What expenses can I deduct as a 1099 worker?',
    a: 'Anything ordinary and necessary for the business: mileage or actual vehicle costs, platform and processing fees, supplies, software, advertising, subcontractor payments, business insurance, the business share of your phone and internet, and an exclusive-use home office. Personal spending, commuting and federal income tax are never deductible.',
  },
  {
    q: 'What is the QBI deduction and do I qualify?',
    a: `It lets you deduct up to 20% of qualified business income, worth ${formatUsd(
      example.qbiDeduction,
    )} on this example, and it lowers income tax without lowering self-employment tax. In 2026 it is fully available at or below ${formatUsd(
      QBI_THRESHOLD_2026.single,
    )} of taxable income for single filers and ${formatUsd(
      QBI_THRESHOLD_2026.joint,
    )} for joint filers. Consulting, law, health and financial services lose part of it inside the phase-in range and all of it above it.`,
  },
  {
    q: 'Do I still owe tax if I did not receive a 1099?',
    a: 'Yes. A 1099 is an information return, not a permission slip. All income is taxable whether it arrives on a 1099-NEC, a 1099-K, a cash payment or a Venmo transfer, and platforms only file a 1099-K above $20,000 and more than 200 transactions for 2026.',
  },
  {
    q: 'Does an LLC or S-corp lower my tax?',
    a: 'An LLC by itself changes nothing about self-employment tax. An S-corp election can reduce it by splitting profit into a reasonable salary plus distributions, but it adds payroll, filings and state fees, and generally only pays off above roughly $80,000–$100,000 of net profit. Run the numbers with an accountant before electing.',
  },
  {
    q: 'Which states have no income tax on 1099 income?',
    a: 'Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington and Wyoming have no tax on wages or self-employment income. Washington does tax long-term capital gains above a threshold and levies a gross-receipts B&O tax on businesses, but a 1099 freelancer’s profit is not subject to a state income tax there.',
  },
];

export default function Us1099TaxCalculatorPage({ params }: { params: { locale: string } }) {
  if (params.locale !== 'en') notFound();

  const en = (path: string) => `/en${path}`;

  return (
    <TaxPageShell
      h1="1099 Tax Calculator 2026"
      lede={
        <>
          <p>
            A 1099 has no withholding, no employer half of payroll tax and no one reminding you to pay in
            April, June, September and January. Enter your 1099 income, business expenses, filing status and
            state to see the whole 2026 bill — federal income tax, the 15.3% self-employment tax, the 20% QBI
            deduction and your state’s income tax — and how much to send each quarter.
          </p>
          <p className="mt-2">
            Built on the 2026 IRS figures: {formatUsd(SE_WAGE_BASE_2026)} Social Security wage base,{' '}
            {formatUsd(FEDERAL_STANDARD_DEDUCTION_2026.single)} standard deduction for single filers, and
            state brackets current as of January 1, 2026.
          </p>
        </>
      }
      breadcrumb={[
        { name: 'Home', href: '/en' },
        { name: 'Finance', href: '/en/calculators/finance' },
        { name: '1099 Tax Calculator', href: en(PAGE_PATH) },
      ]}
      faqs={faqs}
      related={
        <div className="space-y-8">
          <section aria-labelledby="related-calcs">
            <h2 id="related-calcs" className="mb-3 text-xl font-bold">
              Related calculators
            </h2>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {[
                { name: 'RSU & Equity Tax Calculator', href: '/en/calculators/finance/rsu-tax' },
                { name: '401(k) & Roth IRA Calculator', href: '/en/calculators/finance/401k' },
                { name: 'Salary & Take-Home Calculator', href: '/en/calculators/finance/salary' },
                { name: 'Compound Interest Calculator', href: '/en/calculators/finance/compound-interest' },
                { name: 'All finance calculators', href: '/en/calculators/finance' },
                { name: 'All calculators', href: '/en/calculators' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between rounded-lg border border-border px-4 py-3 text-sm hover:bg-accent"
                  >
                    <span className="min-w-0 truncate">{item.name}</span>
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
      <Us1099Calculator />

      <section className="mt-10" aria-labelledby="three-taxes">
        <h2 id="three-taxes" className="mb-3 text-xl font-bold">
          Three taxes land on every 1099 dollar
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              title: 'Self-employment tax',
              rate: '15.3%',
              body: '12.4% Social Security on 92.35% of net profit up to the $184,500 wage base, plus 2.9% Medicare with no cap, plus 0.9% additional Medicare above $200,000 / $250,000.',
            },
            {
              title: 'Federal income tax',
              rate: '10%–37%',
              body: 'Progressive brackets on taxable income after the standard deduction and the QBI deduction. Your effective rate is normally far below your top bracket.',
            },
            {
              title: 'State income tax',
              rate: '0%–13.3%',
              body: 'Nine states charge nothing on self-employment income; California tops out at 13.3%. City and county taxes on top are not included here.',
            },
          ].map((card) => (
            <article key={card.title} className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{card.title}</p>
              <p className="mt-1 text-2xl font-bold tabular-nums">{card.rate}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="worked-example">
        <h2 id="worked-example" className="mb-2 text-xl font-bold">
          Worked example: $80,000 in California, single
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">
          No expenses and no other income, which is the most common first-year 1099 situation — and the
          most expensive one, because there is nothing to deduct.
        </p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[520px] text-sm">
            <caption className="sr-only">2026 tax calculation for $80,000 of 1099 income in California</caption>
            <tbody>
              {[
                { label: 'Net business profit', value: formatUsd(example.netProfit) },
                { label: 'Self-employment tax (15.3%)', value: formatUsd(example.seTax) },
                { label: 'Less: deduction for half of SE tax', value: `− ${formatUsd(example.halfSeDeduction)}` },
                { label: 'Adjusted gross income', value: formatUsd(example.agi), strong: true },
                { label: 'Standard deduction', value: `− ${formatUsd(example.standardDeduction)}` },
                { label: 'QBI deduction (20%)', value: `− ${formatUsd(example.qbiDeduction)}` },
                { label: 'Federal taxable income', value: formatUsd(example.federalTaxableIncome), strong: true },
                { label: 'Federal income tax', value: formatUsd(example.federalTax) },
                { label: 'California income tax', value: formatUsd(example.stateTax) },
                { label: 'Total 2026 tax', value: formatUsd(example.totalTax), strong: true },
                { label: 'After-tax income', value: formatUsd(example.takeHome) },
                { label: 'Send each quarter', value: formatUsd(example.quarterlyPayment) },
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
          Effective rate {formatPercent(example.effectiveRate)} of gross income. Add business expenses and the
          numbers fall fast: every $1,000 of legitimate expenses saves roughly $140 of self-employment tax
          plus income tax at your bracket.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="quarterly">
        <h2 id="quarterly" className="mb-2 text-xl font-bold">
          Quarterly estimated payments for 2026 income
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">
          The IRS wants tax as you earn it. Divide the total above by four and pay by each date, or annualize
          if your income is seasonal.
        </p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[420px] text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th scope="col" className="px-4 py-2 text-left font-medium">
                  Due date
                </th>
                <th scope="col" className="px-4 py-2 text-left font-medium">
                  Income covered
                </th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  Suggested payment
                </th>
              </tr>
            </thead>
            <tbody>
              {ESTIMATED_TAX_DATES_2026.map((d) => (
                <tr key={d.due} className="border-t border-border/60">
                  <td className="px-4 py-2 font-medium">{d.due}</td>
                  <td className="px-4 py-2 text-muted-foreground">{d.period}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{formatUsd(example.quarterlyPayment)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Safe harbor: pay at least 90% of your 2026 tax or 100% of your 2025 tax (110% if your 2025 AGI was
          over $150,000) and the underpayment penalty does not apply, even if you settle the rest in April
          2027.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="key-numbers">
        <h2 id="key-numbers" className="mb-3 text-xl font-bold">
          2026 numbers this calculator uses
        </h2>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-2 rounded-xl border border-border p-4 text-sm sm:grid-cols-2">
          {[
            ['Social Security wage base', formatUsd(SE_WAGE_BASE_2026)],
            ['Self-employment tax rate', '15.3% on 92.35% of net profit'],
            ['Standard deduction — single', formatUsd(FEDERAL_STANDARD_DEDUCTION_2026.single)],
            ['Standard deduction — joint', formatUsd(FEDERAL_STANDARD_DEDUCTION_2026.joint)],
            ['Standard deduction — head of household', formatUsd(FEDERAL_STANDARD_DEDUCTION_2026.head)],
            ['QBI threshold — single / joint', `${formatUsd(QBI_THRESHOLD_2026.single)} / ${formatUsd(QBI_THRESHOLD_2026.joint)}`],
            ['Additional Medicare 0.9% above', '$200,000 single / $250,000 joint'],
            ['Business mileage rate', '72.5¢ Jan–Jun · 76¢ Jul–Dec'],
          ].map(([term, value]) => (
            <div key={String(term)} className="flex items-baseline justify-between gap-3 border-b border-border/50 py-1.5 last:border-b-0">
              <dt className="text-muted-foreground">{term}</dt>
              <dd className="shrink-0 text-right font-medium tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-xs text-muted-foreground">{MILEAGE_RATE_2026.note}</p>
      </section>

      <TaxToolPicks />

      <section className="mt-10" aria-labelledby="state-guides">
        <h2 id="state-guides" className="mb-2 text-xl font-bold">
          1099 tax by state
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">
          State tax is the biggest swing factor after your income. Pick your state for its 2026 brackets,
          standard deduction and a worked example.
        </p>
        <ul className="grid grid-cols-1 gap-1.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {US_STATES_2026.map((state) => (
            <li key={state.code}>
              <Link
                href={`/en${PAGE_PATH}/${state.slug}`}
                className="flex items-center justify-between gap-2 rounded-md px-2 py-1.5 hover:bg-accent"
              >
                <span className="min-w-0 truncate">{state.name}</span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {topRateLabel(state.structure, state.brackets.single.map((b) => b.rate), state.brackets.single)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="occupation-guides">
        <h2 id="occupation-guides" className="mb-2 text-xl font-bold">
          1099 tax by type of work
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">
          The deductions that matter depend on how you earn. Each guide starts the calculator with realistic
          income and expenses for that job.
        </p>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {US_OCCUPATIONS.map((occ) => (
            <li key={occ.slug}>
              <Link
                href={`/en${PAGE_PATH}/occupation/${occ.slug}`}
                className="flex items-start gap-3 rounded-lg border border-border p-3 hover:bg-accent"
              >
                <span aria-hidden className="text-lg leading-none">
                  {occ.emoji}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium">{occ.name}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{occ.shortName}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </TaxPageShell>
  );
}
