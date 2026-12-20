import type { Locale } from './config';

/**
 * 1차 다국어(ja·es)에서 실제로 번역이 끝난 페이지 목록.
 *
 * 여기에 없는 경로는 ja·es 의 URL을 만들지 않는다(사이트맵·hreflang·내부링크 제외,
 * 직접 접근은 미들웨어가 307로 돌려보낸다). 번역이 없는 계산기를 억지로 노출하면
 * 영어 본문이 ja·es URL로 서빙되어 중복·언어 불일치가 생긴다.
 *
 * 추가 방법: 계산기 폴더에 ja/es 사전 섹션·인라인 문자열을 넣고
 * 아래 목록에 href를 추가한다. `npm run check:i18n` 이 누락을 검사한다.
 */

export type TranslatedLocale = 'ja' | 'es';

// 홈·계산기 목록·카테고리 8개: 두 언어 모두 번역 완료
export const TRANSLATED_STATIC_PATHS: string[] = [
  '',
  '/calculators',
  '/calculators/finance',
  '/calculators/conversion',
  '/calculators/life',
  '/calculators/science',
  '/calculators/engineering',
  '/calculators/ai-tools',
  '/calculators/game',
  '/calculators/others',
];

// 1차 롤아웃 계산기(글로벌 공통 + 제도·시장 전용 제외)
export const TRANSLATED_CALCULATOR_PATHS: string[] = [
  // finance (글로벌 공통)
  '/calculators/finance/compound-interest',
  '/calculators/finance/loan-interest',
  '/calculators/finance/deposit-interest',
  '/calculators/finance/cagr',
  '/calculators/finance/stock-compound-interest',
  '/calculators/finance/inflation-calculator',
  '/calculators/finance/interest-rate-calculator',
  '/calculators/finance/regular-installment-savings',
  // 2026-12 미국 주식·배당·양도세 계산기 4종
  '/calculators/finance/dividend-calculator',
  '/calculators/finance/dividend-fire',
  '/calculators/finance/stock-average-calculator',
  '/calculators/finance/capital-gains-tax',
  // conversion
  '/calculators/conversion/unit-converter',
  '/calculators/conversion/speed-converter',
  '/calculators/conversion/energy-converter',
  '/calculators/conversion/volume-converter',
  '/calculators/conversion/power-converter',
  '/calculators/conversion/timezone-converter',
  '/calculators/conversion/currency-converter',
  '/calculators/conversion/distance-converter',
  '/calculators/conversion/weight-converter',
  '/calculators/conversion/data-size-converter',
  // life
  '/calculators/life/bmi-calculator',
  '/calculators/life/bmr-calculator',
  '/calculators/life/date-difference',
  '/calculators/life/anniversary',
  '/calculators/life/weight-loss',
  '/calculators/life/discount-calculator',
  '/calculators/life/qr-generator',
  '/calculators/life/password-generator',
  '/calculators/life/color-picker',
  '/calculators/life/typing-speed',
  '/calculators/life/virtual-dice',
  '/calculators/life/coin-flip',
  '/calculators/life/notepad',
  // ai-tools
  '/calculators/ai-tools/json-prettifier',
  '/calculators/ai-tools/json-minifier',
  '/calculators/ai-tools/json-generator',
  '/calculators/ai-tools/yaml-generator',

  // engineering
  '/calculators/engineering/tank',
  '/calculators/engineering/pump-power',
  '/calculators/engineering/npsh',

  // science
  '/calculators/science/percentage-calculator',
  '/calculators/science/standard-deviation-calculator',
  '/calculators/science/fraction-calculator',
  '/calculators/science/triangle-calculator',
  '/calculators/science/kinetic-energy-calculator',
  '/calculators/science/molarity-calculator',
  '/calculators/ai-tools/base64-encoder',
  '/calculators/ai-tools/base64-decoder',
  '/calculators/ai-tools/url-encoder',
  '/calculators/ai-tools/url-decoder',
  '/calculators/ai-tools/text-summarizer',

  // others
  '/calculators/others/random-number-generator',
  '/calculators/others/random-string-generator',
  '/calculators/others/ip-lookup',
  '/calculators/others/internet-speed-test',
  '/calculators/others/invoice-generator',
  '/calculators/others/random-email-generator',

  // 3차 배치 — 공학(기본)
  '/calculators/engineering/ohms-law',
  '/calculators/engineering/reynolds-number',
  '/calculators/engineering/lmtd',
  '/calculators/engineering/pipe-friction',
  '/calculators/engineering/voltage-drop',
  '/calculators/engineering/heat-transfer',
  '/calculators/engineering/bernoulli',
  '/calculators/engineering/ideal-gas',

  // 3차 배치 — 공학(전기·압력용기)
  '/calculators/engineering/ac-power',
  '/calculators/engineering/api-650-tank',
  '/calculators/engineering/api-gravity',
  '/calculators/engineering/asce7-wind-load',
  '/calculators/engineering/asme-b313',
  '/calculators/engineering/asme-section-viii',
  '/calculators/engineering/barlows-formula',

  // 3차 배치 — 공학(기계·열·분리)
  '/calculators/engineering/beam-deflection',
  '/calculators/engineering/bearing-life',
  '/calculators/engineering/carnot-efficiency',
  '/calculators/engineering/centrifuge',
  '/calculators/engineering/cooling-tower',
  '/calculators/engineering/cyclone-efficiency',
  '/calculators/engineering/din-10220-pipe',

  // 3차 배치 — 공학(유체·HVAC)
  '/calculators/engineering/duct-friction',
  '/calculators/engineering/euler-buckling',
  '/calculators/engineering/gear-ratio',
  '/calculators/engineering/hydraulic-jump',
  '/calculators/engineering/iso-1127-pipe',
  '/calculators/engineering/iso-2533-atmosphere',
  '/calculators/engineering/mannings-equation',

  // 3차 배치 — 공학(열전달·계측·전기)
  '/calculators/engineering/orifice-flow',
  '/calculators/engineering/psychrometric',
  '/calculators/engineering/pump-affinity',
  '/calculators/engineering/radiation-heat',
  '/calculators/engineering/rc-circuit',
  '/calculators/engineering/sensible-heat',
  '/calculators/engineering/sound-pressure',

  // 3차 배치 — 공학(고체·에너지·단열)
  '/calculators/engineering/specific-speed',
  '/calculators/engineering/spring-rate',
  '/calculators/engineering/stress-strain',
  '/calculators/engineering/thermal-expansion',
  '/calculators/engineering/torque-power',
  '/calculators/engineering/tube-pressure-drop',
  '/calculators/engineering/u-value',

  '/calculators/engineering/water-hammer',
  '/calculators/engineering/free-fall',

  // 3차 배치 — 과학(물리 기본)
  '/calculators/science/force-calculator',
  '/calculators/science/torque-calculator',
  '/calculators/science/velocity-calculator',

  // 3차 배치 — AI 도구
  '/calculators/ai-tools/prompt-generator',
  '/calculators/ai-tools/meeting-notes',
];

const translatedPathSet: Record<TranslatedLocale, Set<string>> = {
  ja: new Set([...TRANSLATED_STATIC_PATHS, ...TRANSLATED_CALCULATOR_PATHS]),
  es: new Set([...TRANSLATED_STATIC_PATHS, ...TRANSLATED_CALCULATOR_PATHS]),
};

/** 이 경로가 해당 로케일에서 번역되어 있는지(정적 경로 판정). */
export function isTranslatedPath(href: string, locale: Locale): boolean {
  if (locale !== 'ja' && locale !== 'es') return true;
  const clean = href === '/' ? '' : href.replace(/\/+$/, '');
  if (translatedPathSet[locale].has(clean)) return true;
  // 종목별 배당 계산기 서브페이지(/calculators/finance/dividend-calculator/<ticker>)는
  // 본체 페이지가 번역되어 있으면 같은 4개 언어로 제공한다.
  const dividendPrefix = '/calculators/finance/dividend-calculator/';
  if (clean.startsWith(dividendPrefix) && clean.length > dividendPrefix.length) {
    return translatedPathSet[locale].has('/calculators/finance/dividend-calculator');
  }
  return false;
}
