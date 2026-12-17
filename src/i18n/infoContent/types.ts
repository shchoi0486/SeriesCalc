/**
 * ja·es 계산기 페이지의 본문(설명·계산식·팁·FAQ).
 *
 * 기존 en/ko 본문은 HTML+KaTeX 덩어리라 그대로 번역하면 어색한 직역이 되고,
 * KaTeX 렌더 HTML까지 다시 만들어야 한다. 그래서 ja·es 는 해당 언어 독자에게
 * 자연스러운 문장으로 새로 쓴 요약 본문을 쓴다(같은 계산·같은 공식, 다른 문장).
 *
 * 렌더: src/i18n/localizedInfo.tsx
 */
export type InfoCopy = {
  description: string;
  formula: string;
  tips: string;
  faq: { q: string; a: string }[];
};

export type InfoContent = Record<string, InfoCopy>;
