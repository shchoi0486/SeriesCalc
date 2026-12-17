import { en, type Dictionary } from './en';
import { ko } from './ko';
import { ja } from './ja';
import { es } from './es';
import { defaultLocale, isLocale, type Locale } from '../config';

/**
 * 사전 로더.
 *
 * 0단계 이전에는 레이아웃이 언어 사전 **전체**(약 33만 자)를 클라이언트 프로바이더에
 * 넘겨 모든 페이지 HTML에 RSC 페이로드로 직렬화했다(페이지당 185KB gzip).
 * 지금은
 *  - 레이아웃: 셸(공통 UI) 사전만
 *  - 각 페이지: 자기가 쓰는 섹션만 (`getPageDict`)
 * 을 넘긴다.
 */

const dictionaries: Record<Locale, Dictionary> = { en, ko, ja, es };

export function getDictionary(locale: string): Dictionary {
  return dictionaries[isLocale(locale) ? locale : defaultLocale] ?? en;
}

/**
 * `common` 안에서 실제 공통 UI 문자열만 셸에 넣는다.
 * `common.ohmsLaw` 같은 계산기별 하위 섹션은 셸이 아니라 해당 페이지가 가져간다.
 */
export const SHELL_COMMON_KEYS = [
  'searchPlaceholder',
  'language',
  'selectLanguage',
  'theme',
  'calculate',
  'calculating',
  'result',
  'error',
  'calculated',
  'enterValues',
  'clear',
  'home',
  'back',
  'unitSystem',
  'unitSystemMetric',
  'unitSystemImperial',
  'categories',
  'moreTopics',
  'basicUnits',
  'engineeringUnits',
  'unitCategories',
] as const;

/** 레이아웃(헤더·푸터·홈·목록)이 항상 필요로 하는 섹션. */
export const SHELL_SECTION_KEYS = [
  'nav',
  'home',
  'footer',
  'categories',
  'subcategoryNames',
  'calculatorNames',
  'calculatorDescriptions',
  'calculatorLayout',
] as const;

function pickCommon(dict: Dictionary, keys: readonly string[]): Record<string, unknown> {
  const common = (dict as unknown as Record<string, unknown>).common as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const key of keys) {
    if (common[key] !== undefined) out[key] = common[key];
  }
  return out;
}

/** 레이아웃용 셸 사전: 공통 UI + 메뉴 + 카테고리 + 계산기 이름/설명. */
export function getShellDict(locale: string): Dictionary {
  const dict = getDictionary(locale);
  const shell: Record<string, unknown> = {
    common: pickCommon(dict, SHELL_COMMON_KEYS),
  };
  for (const key of SHELL_SECTION_KEYS) {
    const value = (dict as unknown as Record<string, unknown>)[key];
    if (value !== undefined) shell[key] = value;
  }
  return shell as unknown as Dictionary;
}

/**
 * 페이지가 실제로 쓰는 섹션만 추린다.
 * - `'compoundInterest'` → 최상위 계산기 섹션
 * - `'common.ohmsLaw'` → common 하위 계산기 섹션
 */
export function getPageDict(locale: string, sections: readonly string[]): Record<string, unknown> {
  const dict = getDictionary(locale) as unknown as Record<string, unknown>;
  const common = dict.common as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  // 계산기 컴포넌트는 계산·초기화·결과 같은 공통 라벨도 dict.common 에서 읽는다.
  // 페이지 사전에 그 키가 없으면 영어 폴백으로 새므로 셸 공통 UI 도 같이 넘긴다.
  const commonOut: Record<string, unknown> = pickCommon(dict as unknown as Dictionary, SHELL_COMMON_KEYS);
  for (const key of sections) {
    if (key.startsWith('common.')) {
      const sub = key.slice('common.'.length);
      if (common[sub] !== undefined) commonOut[sub] = common[sub];
      continue;
    }
    if (dict[key] !== undefined) out[key] = dict[key];
  }
  if (Object.keys(commonOut).length > 0) out.common = commonOut;
  return out;
}
