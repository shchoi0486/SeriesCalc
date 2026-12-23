import { locales, marketLocale, type Locale, type Market } from '@/i18n/config';

export type { Market };
import { isTranslatedPath } from '@/i18n/translatedPages';

/**
 * 페이지 가용성 = 시장(market) × 번역(locale) 두 축.
 *
 * - market: 그 계산기가 "어느 나라 제도"로 계산하는지. 값이 없으면 글로벌(모든 언어).
 * - locale: 그 페이지의 번역이 실제로 존재하는 언어.
 *
 * 미들웨어(edge)에서 import 하므로 아이콘·컴포넌트에 의존하지 않는 경량 데이터만 둔다.
 */

// 제도 계산기: 해당 시장에서만 노출(KR→ko, US→en). 값이 없으면 글로벌.
const pageMarkets: Record<string, Market[] | undefined> = {
  // ── 한국 제도·노동·세무·상품 ─────────────────────────────
  '/calculators/finance/dsr-calculator': ['KR'],
  '/calculators/finance/jeonse-deposit-calculator': ['KR'],
  '/calculators/finance/charter-loan-calculator': ['KR'],
  '/calculators/finance/net-salary-calculator': ['KR'],
  '/calculators/finance/salary-calculator': ['KR'],
  '/calculators/finance/income-tax-calculator': ['KR'],
  '/calculators/finance/vat': ['KR'],
  '/calculators/finance/ordinary-wage': ['KR'],
  '/calculators/finance/insurance': ['KR'],
  '/calculators/finance/retirement': ['KR'],
  '/calculators/finance/annual-leave': ['KR'],
  '/calculators/conversion/korean-shoe-size-converter': ['KR'],
  '/calculators/conversion/korean-clothing-size-converter': ['KR'],
  '/calculators/life/hours-calculator': ['KR'],
  '/calculators/life/sales-tax-calculator': ['KR'],
  '/calculators/life/moving-cost-calculator': ['KR'],
  '/calculators/engineering/korean-wind-load': ['KR'],
  '/calculators/finance/jeonse-vs-wolse': ['KR'],
  '/calculators/finance/acquisition-tax': ['KR'],
  '/calculators/finance/isa': ['KR'],
  // 0단계에서 추가: 한국 제도인데 /en 에 그대로 노출되던 8개
  '/calculators/finance/property-tax-calculator': ['KR'], // 종합부동산세
  '/calculators/finance/weekly-holiday-allowance': ['KR'], // 주휴수당
  '/calculators/finance/dti': ['KR'], // 한국 DTI 규제
  '/calculators/life/holiday-calendar': ['KR'], // 한국 공휴일
  '/calculators/finance/installment-interest': ['KR'], // 할부이자(한국 카드 관행)
  '/calculators/finance/credit-card-installment-fee': ['KR'], // 카드 할부 수수료
  '/calculators/finance/early-repayment-fee': ['KR'], // 중도상환수수료
  '/calculators/finance/salary': ['KR'], // 세전 연봉 환산(한국 세율)

  // ── 미국 제도·세무 ───────────────────────────────────────
  '/calculators/finance/401k': ['US'],
  '/calculators/finance/mortgage-piti': ['US'],
  '/calculators/finance/credit-card-payoff': ['US'],
  '/calculators/finance/rsu-tax': ['US'],
  '/calculators/finance/auto-loan-calculator': ['US'],
  '/calculators/finance/1099-tax-calculator': ['US'],
};

function normalize(href: string): string {
  if (!href) return '/';
  let path = href.split('?')[0].split('#')[0];
  if (path.length > 1) path = path.replace(/\/+$/, '');
  return path;
}

/** 경로에 걸린 시장 제한(가장 가까운 상위 경로 규칙 적용). 없으면 undefined = 글로벌. */
export function marketsFor(href: string): Market[] | undefined {
  let path = normalize(href);
  while (path.length > 1) {
    if (Object.prototype.hasOwnProperty.call(pageMarkets, path)) {
      return pageMarkets[path];
    }
    const cut = path.lastIndexOf('/');
    if (cut <= 0) break;
    path = path.slice(0, cut);
  }
  return undefined;
}

/** 시장 축만 본 판정: 이 로케일 사용자에게 이 제도 페이지가 의미가 있는가. */
export function isMarketAllowed(href: string, locale: Locale): boolean {
  const markets = marketsFor(href);
  if (!markets) return true;
  const allowedLocales = markets.map((m) => marketLocale[m]);
  return allowedLocales.includes(locale);
}

/** 번역 축까지 포함한 최종 판정: 이 로케일에서 이 URL이 존재하는가. */
export function isAvailable(href: string, locale: Locale): boolean {
  if (!(locales as readonly string[]).includes(locale)) return false;
  if (!isMarketAllowed(href, locale)) return false;
  return isTranslatedPath(normalize(href), locale);
}

/** 이 페이지가 존재하는 로케일 목록(canonical·hreflang·사이트맵의 단일 소스). */
export function availableLocales(href: string): Locale[] {
  return (locales as readonly Locale[]).filter((l) => isAvailable(href, l));
}

/**
 * 목록·검색에서 링크를 만들 때 쓰는 규칙(설계 R2).
 * - 이 로케일에 번역이 있으면 그 로케일 URL
 * - 번역은 없지만 영어 원문이 있으면 /en URL + "English" 배지
 * - 시장이 맞지 않으면 null(목록에서 숨김)
 */
export function listingLink(
  href: string,
  locale: Locale,
): { href: string; untranslated: boolean } | null {
  const path = normalize(href);
  if (!isMarketAllowed(path, locale)) return null;
  if (isAvailable(path, locale)) {
    return { href: `/${locale}${path === '/' ? '' : path}`, untranslated: false };
  }
  if (isAvailable(path, 'en')) {
    return { href: `/en${path === '/' ? '' : path}`, untranslated: true };
  }
  return null;
}

/** Existing policy and service pages: use the English original if a translation is not published. */
export const FOOTER_INFO_PATHS = ['/about', '/editorial-policy', '/contact', '/privacy-policy', '/terms-of-service'] as const;

export function footerInfoLocale(path: string, locale: Locale): Locale | undefined {
  if (!FOOTER_INFO_PATHS.some((entry) => entry === path)) return undefined;
  return isAvailable(path, locale) ? locale : 'en';
}

/** hreflang 맵. 번역이 존재하는 로케일만, x-default 는 en. */
export function languageAlternates(href: string): Record<string, string> {
  const path = normalize(href);
  const languages: Record<string, string> = {};
  for (const l of availableLocales(path)) {
    languages[l] = `/${l}${path === '/' ? '' : path}`;
  }
  languages['x-default'] = `/en${path === '/' ? '' : path}`;
  return languages;
}
