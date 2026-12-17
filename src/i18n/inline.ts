import jaInline from './inline/ja';
import esInline from './inline/es';
import jaInlineBatch2 from './inline/ja.batch2';
import esInlineBatch2 from './inline/es.batch2';
import jaInlineBatch3 from './inline/ja.batch3';
import esInlineBatch3 from './inline/es.batch3';

/**
 * 페이지 JSX 안에 직접 박혀 있는 문자열(`isKo ? '…' : '…'`)을 다국어로 바꾸는 도구.
 *
 * 기존 코드는 262개 파일에서 `isKo ? ko : en` 형태로 언어를 직접 분기했다.
 * ja·es 를 추가할 때 262개 파일의 모든 문자열을 4중 분기로 고치는 대신,
 * 파일마다 `const L = makeL(locale, '<calculator-id>')` 한 줄을 두고
 * 영어 원문을 키로 번역을 찾는다. 번역이 없으면 영어 원문으로 폴백한다.
 *
 * 번역 데이터: src/i18n/inline/{ja,es}.ts
 * 누락 검사: `npm run check:i18n`
 */
type InlineMap = Record<string, Record<string, string>>;

const maps: Record<string, InlineMap> = {
  ja: { ...jaInline, ...jaInlineBatch2, ...jaInlineBatch3 } as InlineMap,
  es: { ...esInline, ...esInlineBatch2, ...esInlineBatch3 } as InlineMap,
};

export function makeL(locale: string, id: string) {
  const map = locale === 'ja' || locale === 'es' ? maps[locale]?.[id] : undefined;
  if (!map) {
    return (ko: string, en: string) => (locale === 'ko' ? ko : en);
  }
  return (ko: string, en: string) => {
    if (locale === 'ko') return ko;
    const hit = map[en];
    return hit !== undefined ? hit : en;
  };
}

/**
 * 삼항식 없이 코드에 직접 박힌 영어 문장(토스트·알림 등)용.
 * ja·es 는 번역을 찾아 쓰고, 그 밖의 언어는 원문을 그대로 돌려준다.
 */
export function localizeText(locale: string, id: string, en: string): string {
  if (locale !== 'ja' && locale !== 'es') return en;
  return maps[locale]?.[id]?.[en] ?? en;
}

/** 파일에 정의된 기존 L(ko, en) 헬퍼를 그대로 쓰고 싶을 때(문서화 목적). */
export type LocalizeFn = (ko: string, en: string) => string;
