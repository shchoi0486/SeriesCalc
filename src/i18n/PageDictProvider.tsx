'use client';

import React, { useMemo } from 'react';
import { I18nProvider, useI18n } from './I18nProvider';
import type { Dictionary, Locale } from './config';

/**
 * 페이지 단위 사전 프로바이더.
 *
 * 레이아웃은 셸(공통 UI) 사전만 내려주고, 각 페이지는 자기가 쓰는 섹션만
 * 서버에서 골라(`getPageDict`) 이 프로바이더로 덮어쓴다.
 * 덕분에 페이지 HTML의 RSC 페이로드에 전체 사전(33만 자)이 실리지 않는다.
 * 병합은 브라우저에서 일어나므로 전송량이 늘지 않는다.
 */
export default function PageDictProvider({
  locale,
  sections,
  children,
}: {
  locale: string;
  sections: Record<string, unknown>;
  children: React.ReactNode;
}) {
  const parent = useI18n();
  const dict = useMemo(() => {
    const parentCommon = (parent.dict as unknown as Record<string, unknown>).common as
      | Record<string, unknown>
      | undefined;
    const pageCommon = sections.common as Record<string, unknown> | undefined;
    return {
      ...parent.dict,
      ...sections,
      common: pageCommon ? { ...parentCommon, ...pageCommon } : parentCommon,
    } as unknown as Dictionary;
  }, [parent.dict, sections]);

  return (
    <I18nProvider locale={locale as Locale} dict={dict}>
      {children}
    </I18nProvider>
  );
}
