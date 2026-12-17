import React from 'react';
import { jaContent } from './infoContent/ja';
import { esContent } from './infoContent/es';
import { jaContentBatch2 } from './infoContent/ja.batch2';
import { esContentBatch2 } from './infoContent/es.batch2';
import { jaContentBatch3 } from './infoContent/ja.batch3';
import { esContentBatch3 } from './infoContent/es.batch3';
import type { InfoCopy } from './infoContent/types';

/**
 * ja·es 계산기 본문 렌더러.
 *
 * 기존 en/ko 본문은 각 페이지 JSX 안에 언어별로 하드코딩돼 있다.
 * ja·es 는 여기 데이터(infoContent)로 새로 쓴 요약 본문을 쓴다.
 * 이 함수가 null 을 돌려주면 페이지 원래 본문(영어)을 그대로 쓴다.
 */
const CONTENT: Record<string, Record<string, InfoCopy>> = {
  ja: { ...jaContent, ...jaContentBatch2, ...jaContentBatch3 },
  es: { ...esContent, ...esContentBatch2, ...esContentBatch3 },
};

export type LocalizedInfoSection = {
  calculatorDescription: React.ReactNode;
  calculationFormula: React.ReactNode;
  usefulTips: React.ReactNode;
  faq?: React.ReactNode;
};

export function getInfoCopy(locale: string, id: string): InfoCopy | null {
  if (locale !== 'ja' && locale !== 'es') return null;
  return CONTENT[locale]?.[id] ?? null;
}

export function buildLocalizedInfo(locale: string, id: string): LocalizedInfoSection | null {
  const copy = getInfoCopy(locale, id);
  if (!copy) return null;
  return {
    calculatorDescription: (
      <div className="space-y-4 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: copy.description }} />
    ),
    calculationFormula: (
      <div className="space-y-3 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: copy.formula }} />
    ),
    usefulTips: (
      <div className="space-y-3 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: copy.tips }} />
    ),
    faq: (
      <div className="space-y-4 text-sm">
        {copy.faq.map((item) => (
          <div key={item.q}>
            <p className="font-semibold text-foreground">{item.q}</p>
            <p className="mt-1 text-muted-foreground leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    ),
  };
}
