// Self-employment tax software picks shown under the 1099 calculator results.
// Swap the `url` for an affiliate link (CJ, Impact, ShareASale…) by setting the
// matching NEXT_PUBLIC_TAX_TOOL_*_URL environment variable — no code change needed.
// Feature descriptions are deliberately price-free so they stay accurate across tax seasons.

export interface TaxTool {
  slug: string;
  name: string;
  bestFor: string;
  badge?: string;
  features: string[];
  url: string;
  /** Where the CTA sends readers when no affiliate link is configured. */
  infoUrl: string;
}

// Next.js only inlines NEXT_PUBLIC_* variables read with a literal key.
function affiliateUrl(slug: 'freetaxusa' | 'turbotax' | 'taxslayer' | 'quickbooks'): string | undefined {
  if (slug === 'freetaxusa') return process.env.NEXT_PUBLIC_TAX_TOOL_FREETAXUSA_URL;
  if (slug === 'turbotax') return process.env.NEXT_PUBLIC_TAX_TOOL_TURBOTAX_URL;
  if (slug === 'taxslayer') return process.env.NEXT_PUBLIC_TAX_TOOL_TAXSLAYER_URL;
  return process.env.NEXT_PUBLIC_TAX_TOOL_QUICKBOOKS_URL;
}

export const TAX_TOOLS: TaxTool[] = [
  {
    slug: 'freetaxusa',
    name: 'FreeTaxUSA',
    bestFor: 'Lowest cost for a straightforward 1099 return',
    badge: 'Best value',
    features: [
      'Free federal filing, including Schedule C and Schedule SE',
      'Walks through business expenses line by line',
      'State return costs extra and is filed in the same session',
    ],
    url: affiliateUrl('freetaxusa') || 'https://www.freetaxusa.com/',
    infoUrl: 'https://www.freetaxusa.com/',
  },
  {
    slug: 'turbotax',
    name: 'TurboTax Self-Employed',
    bestFor: 'Hand-holding through mileage, home office and 1099-K',
    features: [
      'Finds deductions from your business category and answers',
      'Imports last year’s return and prior-year data',
      'Includes an audit-support style expense summary',
    ],
    url: affiliateUrl('turbotax') || 'https://turbotax.intuit.com/self-employed/',
    infoUrl: 'https://turbotax.intuit.com/self-employed/',
  },
  {
    slug: 'taxslayer',
    name: 'TaxSlayer Self-Employed',
    bestFor: 'Mid-priced guided filing with business support',
    features: [
      'Self-employment income and expense entry with SE tax handled',
      'Prior-year import and refund tracking',
      'Phone and chat support on paid tiers',
    ],
    url: affiliateUrl('taxslayer') || 'https://www.taxslayer.com/',
    infoUrl: 'https://www.taxslayer.com/',
  },
  {
    slug: 'quickbooks',
    name: 'QuickBooks Solopreneur',
    bestFor: 'Year-round bookkeeping, mileage and quarterly estimates',
    features: [
      'Separates business and personal spending automatically',
      'Mileage tracking that exports to your return',
      'Not a tax filer — it feeds numbers into the software above',
    ],
    url: affiliateUrl('quickbooks') || 'https://quickbooks.intuit.com/solopreneur/',
    infoUrl: 'https://quickbooks.intuit.com/solopreneur/',
  },
];

export function taxToolList(): TaxTool[] {
  return TAX_TOOLS;
}
