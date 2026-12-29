import type { MetadataRoute } from "next";
import { indexedLocales } from "@/i18n/config";
import { calculatorCategories } from "@/data/calculators";
import { isAvailable, languageAlternates } from "@/data/pageAvailability";
import { US_STATES_2026 } from "@/data/usStates2026";
import { US_OCCUPATIONS } from "@/data/us1099Occupations";
import { DIVIDEND_ASSETS, dividendAssetSlug } from "@/data/stockCalculators";

const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://seriescalc.com").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/calculators", "/guides", "/about", "/editorial-policy", "/privacy-policy", "/terms-of-service", "/contact"];
  const guidePaths = [
    "/guides/salary-take-home-table",
    "/guides/salary-take-home",
    "/guides/jeonse-vs-wolse",
    "/guides/mortgage-repayment-types",
    "/guides/compound-interest-power",
    "/guides/dti-dsr",
    "/guides/deposit-savings",
    "/guides/npsh-cavitation",
    "/guides/pump-selection",
    "/guides/bmi-weight",
    "/guides/date-math",
    "/guides/metric-imperial",
    "/guides/percentage-mastery",
    "/guides/heat-insulation",
    "/guides/electrical-basics",
    "/guides/data-storage",
  ];

  const calcHrefs = new Set<string>(["/calculators/finance/salary"]);
  for (const cat of calculatorCategories) {
    calcHrefs.add(cat.href);
    for (const sub of cat.subcategories) {
      for (const cal of sub.calculators) calcHrefs.add(cal.href);
    }
  }

  // 1099 calculator pSEO pages: 50 states + DC, and the occupation guides.
  const taxBase = "/calculators/finance/1099-tax-calculator";
  const taxPaths = [
    ...US_STATES_2026.map((state) => `${taxBase}/${state.slug}`),
    ...US_OCCUPATIONS.map((occ) => `${taxBase}/occupation/${occ.slug}`),
  ];
  for (const path of taxPaths) calcHrefs.add(path);

  // Dividend calculator pSEO pages: 50 US dividend stocks and ETFs.
  const dividendBase = "/calculators/finance/dividend-calculator";
  const dividendTickerPaths = DIVIDEND_ASSETS.map(
    (asset) => `${dividendBase}/${dividendAssetSlug(asset.ticker)}`,
  );
  for (const path of dividendTickerPaths) calcHrefs.add(path);

  const urls: MetadataRoute.Sitemap = [];
  const previous = new Date("2026-12-09T00:00:00.000Z");
  const updated = new Date("2026-12-20T00:00:00.000Z");
  const updatedPaths = new Set([
    "", "/calculators", "/calculators/finance", "/calculators/life", "/calculators/science",
    "/calculators/life/color-picker", "/calculators/finance/loan-interest",
    "/calculators/finance/salary", "/calculators/engineering/npsh",
    "/guides/mortgage-repayment-types", "/guides/salary-take-home", "/guides/npsh-cavitation",
    "/guides/salary-take-home-table", "/guides/pump-selection", "/guides/jeonse-vs-wolse",
    taxBase,
    ...taxPaths,
    dividendBase,
    ...dividendTickerPaths,
    "/calculators/finance/dividend-fire",
    "/calculators/finance/stock-average-calculator",
    "/calculators/finance/capital-gains-tax",
  ]);

  for (const locale of indexedLocales) {
    for (const path of new Set([...staticPaths, ...calcHrefs, ...guidePaths])) {
      if (isAvailable(path, locale)) {
        const languages = Object.fromEntries(
          Object.entries(languageAlternates(path)).map(([lang, href]) => [lang, `${SITE_URL}${href}`]),
        );
        urls.push({
          url: `${SITE_URL}/${locale}${path}`,
          lastModified: updatedPaths.has(path) ? updated : previous,
          alternates: { languages },
        });
      }
    }
  }

  return urls;
}
