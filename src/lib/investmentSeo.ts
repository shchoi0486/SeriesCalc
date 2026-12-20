import type { Metadata } from 'next';
import { languageAlternates } from '@/data/pageAvailability';
import { localeMeta, isLocale, defaultLocale, type Locale } from '@/i18n/config';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://seriescalc.com').replace(/\/$/, '');

export function normalizeStockLocale(locale: string): Locale {
  return isLocale(locale) ? locale : defaultLocale;
}

/** Metadata for the investment calculators and their pSEO pages (canonical + hreflang + Open Graph). */
export function buildInvestmentMetadata(
  locale: string,
  path: string,
  title: string,
  description: string,
): Metadata {
  const loc = normalizeStockLocale(locale);
  return {
    title,
    description,
    alternates: {
      canonical: `/${loc}${path}`,
      languages: languageAlternates(path),
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${loc}${path}`,
      type: 'website',
      siteName: 'SeriesCalc',
      locale: localeMeta[loc].ogLocale,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
