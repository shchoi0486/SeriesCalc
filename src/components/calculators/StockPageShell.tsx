import React from 'react';
import Link from 'next/link';
import { localeMeta, isLocale, defaultLocale, type Locale } from '@/i18n/config';
import { SHELL_COPY, toStockLocale, type FaqItem } from '@/data/investmentCopy';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://seriescalc.com').replace(/\/$/, '');

/**
 * Shared page shell for the US stock / dividend calculators and their pSEO pages.
 * Renders WebApplication + BreadcrumbList + FAQPage structured data and the
 * methodology / disclaimer notes in the page language.
 */
export default function StockPageShell({
  locale,
  path,
  name,
  description,
  h1,
  lede,
  breadcrumb,
  faqs,
  noteTitle,
  noteBody,
  children,
  related,
  afterFaq,
}: {
  locale: string;
  path: string; // e.g. /calculators/finance/dividend-calculator
  name: string;
  description: string;
  h1: string;
  lede: React.ReactNode;
  breadcrumb: { name: string; href: string }[];
  faqs?: FaqItem[];
  noteTitle: string;
  noteBody: string;
  children: React.ReactNode;
  related?: React.ReactNode;
  /** Extra content rendered between the FAQ and the related links. */
  afterFaq?: React.ReactNode;
}) {
  const loc: Locale = isLocale(locale) ? locale : defaultLocale;
  const shell = SHELL_COPY[toStockLocale(loc)];
  const url = `${SITE_URL}/${loc}${path}`;

  const webAppLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Any',
    inLanguage: localeMeta[loc].intl,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: 'SeriesCalc', url: SITE_URL },
  };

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppLd).replace(/</g, '\\u003c') }}
      />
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
        <p className="mt-2 text-xs text-muted-foreground">{shell.updated}</p>
      </header>

      {children}

      {faqs && faqs.length > 0 ? (
        <section className="mt-10" aria-labelledby="stock-faq">
          <h2 id="stock-faq" className="mb-3 text-xl font-bold">
            {shell.faqTitle}
          </h2>
          <div className="divide-y divide-border rounded-xl border border-border">
            {faqs.map((f) => (
              <details key={f.q} className="group p-4">
                <summary className="cursor-pointer list-none text-sm font-semibold marker:hidden">
                  <span className="flex items-start justify-between gap-3">
                    <span>{f.q}</span>
                    <span
                      aria-hidden
                      className="mt-0.5 shrink-0 text-muted-foreground transition-transform group-open:rotate-45"
                    >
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

      {afterFaq}

      {related ? <div className="mt-10">{related}</div> : null}

      <section className="mt-10 rounded-xl border border-border bg-muted/40 p-4 text-xs leading-relaxed text-muted-foreground">
        <h2 className="mb-1 text-sm font-semibold text-foreground">{noteTitle}</h2>
        <p>{noteBody}</p>
      </section>

      <section className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-muted-foreground">
        <h2 className="mb-1 text-sm font-semibold text-foreground">{shell.disclaimerTitle}</h2>
        <p>{shell.disclaimer}</p>
      </section>
    </div>
  );
}
