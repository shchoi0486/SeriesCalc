import React from 'react';
import Link from 'next/link';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://seriescalc.com').replace(/\/$/, '');

export interface TaxFaq {
  q: string;
  a: string;
}

/**
 * Shared page shell for the 1099 tax calculator and its programmatic state/occupation pages.
 * Keeps breadcrumbs, FAQ structured data and the compliance note in one place.
 */
export default function TaxPageShell({
  h1,
  lede,
  breadcrumb,
  faqs,
  children,
  related,
  updated = 'December 2026',
}: {
  h1: string;
  lede: React.ReactNode;
  breadcrumb: { name: string; href: string }[];
  faqs?: TaxFaq[];
  children: React.ReactNode;
  related?: React.ReactNode;
  updated?: string;
}) {
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumb.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };

  const faqLd =
    faqs && faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }
      : null;

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, '\\u003c') }}
      />
      {faqLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, '\\u003c') }}
        />
      ) : null}

      <nav aria-label="Breadcrumb" className="mb-4 text-xs text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1">
          {breadcrumb.map((item, i) => (
            <li key={item.href} className="flex items-center gap-1">
              {i > 0 ? <span aria-hidden>/</span> : null}
              {i === breadcrumb.length - 1 ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <Link href={item.href} className="hover:underline">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <header className="mb-6">
        <h1 className="text-2xl font-bold leading-tight sm:text-3xl">{h1}</h1>
        <div className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {lede}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Tax year 2026 · updated {updated}
        </p>
      </header>

      {children}

      {faqs && faqs.length > 0 ? (
        <section className="mt-10" aria-labelledby="tax-faq">
          <h2 id="tax-faq" className="mb-3 text-xl font-bold">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-border rounded-xl border border-border">
            {faqs.map((f) => (
              <details key={f.q} className="group p-4">
                <summary className="cursor-pointer list-none text-sm font-semibold marker:hidden">
                  <span className="flex items-start justify-between gap-3">
                    <span>{f.q}</span>
                    <span aria-hidden className="mt-0.5 shrink-0 text-muted-foreground transition-transform group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {related ? <div className="mt-10">{related}</div> : null}

      <section className="mt-10 rounded-xl border border-border bg-muted/40 p-4 text-xs leading-relaxed text-muted-foreground">
        <h2 className="mb-1 text-sm font-semibold text-foreground">How this estimate is made</h2>
        <p>
          Figures use 2026 federal law: IRS Rev. Proc. 2025-32 brackets and standard deduction ($16,100
          single, $32,200 joint, $24,150 head of household), a $184,500 Social Security wage base, the 92.35%
          self-employment net-earnings factor, the 0.9% additional Medicare tax over $200,000 / $250,000, and
          the §199A deduction with 2026 thresholds of $201,750 / $403,500. State tax uses each state’s 2026
          brackets, standard deduction and exemption credit (Tax Foundation, as of January 1, 2026), starting
          from federal AGI. Not included: city and county income taxes, sales tax, itemized deductions, most
          credits, the QBI wage/property limitation, and any state conformity quirks. It is an estimate for
          planning — not tax advice.
        </p>
      </section>
    </div>
  );
}
