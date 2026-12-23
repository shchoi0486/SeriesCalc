import type { Dictionary } from './dictionaries/en';

export const locales = ['en', 'ko', 'ja', 'es'] as const;
export type Locale = (typeof locales)[number];
export type { Dictionary };

export const defaultLocale: Locale = 'en';

// 영어·한국어는 사이트 전체가 번역되어 있다(기존 언어).
// ja·es 는 아직 부분 번역이므로, 실제 번역이 있는 페이지만 URL을 만든다.
// (src/i18n/publishedPages.ts 참고)
export const baseLocales = ['en', 'ko'] as const;
export type BaseLocale = (typeof baseLocales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Prefix site-relative content links once; explicit locale links keep their destination. */
export function localizeHref(href: string, locale: Locale): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const firstSegment = href.split(/[/?#]/, 2)[1];
  if (firstSegment && isLocale(firstSegment)) return href;
  const suffix = href.split(/[?#]/, 1)[0] === '/' ? href.slice(1) : href;
  return `/${locale}${suffix}`;
}

export function isBaseLocale(value: string): value is BaseLocale {
  return (baseLocales as readonly string[]).includes(value);
}

// 언어 → 단위 체계
export type UnitSystem = 'metric' | 'imperial';

// 시장(market)은 로케일과 다른 축이다. 로케일은 화면 언어, 시장은
// "어느 나라 제도로 계산하는 페이지인가"를 뜻한다. 제도 계산기는 그 제도의
// 언어에서만 URL을 만든다(KR→ko, US→en). ja·es 는 제도 페이지를 갖지 않는다.
export type Market = 'KR' | 'US';
export const marketLocale: Record<Market, Locale> = { KR: 'ko', US: 'en' };

// 단일 소스: 새 언어 추가 시 이 맵에 한 줄만 추가하면 됨
// (이름 / Intl 태그 / OG 로케일 / hreflang / 기본 통화 / 단위 체계)
export const localeMeta: Record<
  Locale,
  {
    name: string;
    intl: string; // Intl.DateTimeFormat 등에 쓰는 BCP-47 태그
    ogLocale: string; // openGraph.locale (언더스코어 표기)
    hrefLang: string; // <link hreflang> 값
    currency: string;
    unitSystem: UnitSystem;
  }
> = {
  en: { name: 'English', intl: 'en-US', ogLocale: 'en_US', hrefLang: 'en', currency: 'USD', unitSystem: 'imperial' },
  ko: { name: '한국어', intl: 'ko-KR', ogLocale: 'ko_KR', hrefLang: 'ko', currency: 'KRW', unitSystem: 'metric' },
  ja: { name: '日本語', intl: 'ja-JP', ogLocale: 'ja_JP', hrefLang: 'ja', currency: 'JPY', unitSystem: 'metric' },
  es: { name: 'Español', intl: 'es-ES', ogLocale: 'es_ES', hrefLang: 'es', currency: 'EUR', unitSystem: 'metric' },
};

// 하위 호환: LanguageSwitcher 등은 localeNames[l] 형태로 사용
export const localeNames: Record<Locale, string> = Object.fromEntries(
  (locales as readonly Locale[]).map((l) => [l, localeMeta[l].name]),
) as Record<Locale, string>;

export function getUnitSystem(locale: Locale): UnitSystem {
  return localeMeta[locale].unitSystem;
}

export function intlLocale(locale: Locale): string {
  return localeMeta[locale].intl;
}

export function defaultCurrency(locale: Locale): string {
  return localeMeta[locale].currency;
}
