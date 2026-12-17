'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { isLocale, locales, type Locale } from '@/i18n/config';
import { isAvailable } from '@/data/pageAvailability';
import { useI18n } from '@/i18n/I18nProvider';

/**
 * 기기 국가 기반 **제안 배너** (자동 리다이렉트 아님).
 *
 * 설계 원칙 R1·R6: URL이 언어의 유일한 기준이다. IP/국가로 리다이렉트하거나
 * canonical·사이트맵을 바꾸면 색인·캐시 사고가 난다. 그래서 국가 정보는
 * "이 언어로 볼 수 있습니다" 안내에만 쓰고, 사용자가 누르거나 닫을 수 있게 한다.
 *
 * 국가 판별은 Cloudflare 가 무료로 제공하는 /cdn-cgi/trace (워커 호출 없음).
 */
const COUNTRY_TO_LOCALE: Record<string, Locale> = {
  KR: 'ko',
  JP: 'ja',
  ES: 'es',
  MX: 'es',
  AR: 'es',
  CO: 'es',
  CL: 'es',
  PE: 'es',
  UY: 'es',
  VE: 'es',
  EC: 'es',
  GT: 'es',
  CR: 'es',
  PA: 'es',
  DO: 'es',
  BO: 'es',
  PY: 'es',
  US: 'en',
  GB: 'en',
  CA: 'en',
  AU: 'en',
  NZ: 'en',
  IE: 'en',
  SG: 'en',
  IN: 'en',
  PH: 'en',
};

const MESSAGES: Record<Locale, (name: string) => string> = {
  ko: (name) => `이 페이지를 ${name}로 볼 수 있습니다.`,
  en: (name) => `This page is also available in ${name}.`,
  ja: (name) => `このページは${name}でもご覧いただけます。`,
  es: (name) => `Esta página también está disponible en ${name}.`,
};

const CTA: Record<Locale, string> = {
  ko: '보기',
  en: 'View',
  ja: '表示',
  es: 'Ver',
};

const CLOSE_LABEL: Record<Locale, string> = {
  ko: '닫기',
  en: 'Dismiss',
  ja: '閉じる',
  es: 'Cerrar',
};

// 안내 문구의 언어 이름은 **화면 언어**로 표기한다(예: 일본어 화면 →「韓国語」).
const LOCALE_NAME_IN: Record<Locale, Record<Locale, string>> = {
  ko: { ko: '한국어', en: '영어', ja: '일본어', es: '스페인어' },
  en: { ko: 'Korean', en: 'English', ja: 'Japanese', es: 'Spanish' },
  ja: { ko: '韓国語', en: '英語', ja: '日本語', es: 'スペイン語' },
  es: { ko: 'coreano', en: 'inglés', ja: 'japonés', es: 'español' },
};

const BOT_UA = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|headless|python-requests/i;

export default function LocaleSuggestionBanner() {
  const pathname = usePathname() || '/';
  const { locale } = useI18n();
  const [suggested, setSuggested] = useState<Locale | null>(null);

  const segs = pathname.split('/').filter(Boolean);
  const current = isLocale(segs[0] ?? '') ? (segs[0] as Locale) : 'en';
  const rest = segs[0] && isLocale(segs[0]) ? segs.slice(1) : segs;
  const pagePath = rest.length ? `/${rest.join('/')}` : '';

  useEffect(() => {
    if (typeof navigator === 'undefined' || BOT_UA.test(navigator.userAgent)) return;
    const dismissedKey = `locale-banner-dismissed:${pagePath}`;
    try {
      if (localStorage.getItem(dismissedKey) === '1') return;
    } catch {
      /* localStorage 접근 불가 시 배너 생략 */
    }
    let cancelled = false;
    fetch('/cdn-cgi/trace')
      .then((r) => (r.ok ? r.text() : ''))
      .then((text) => {
        if (cancelled || !text) return;
        const match = /(?:^|\n)loc=([A-Z]{2})/.exec(text);
        const country = match?.[1];
        if (!country) return;
        const target = COUNTRY_TO_LOCALE[country];
        if (!target || target === current) return;
        if (!(locales as readonly string[]).includes(target)) return;
        // 그 언어에 실제 번역이 있는 페이지만 제안한다
        if (!isAvailable(pagePath, target)) return;
        setSuggested(target);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [current, pagePath]);

  if (!suggested || suggested === current) return null;

  const href = `/${suggested}${pagePath}`;
  const uiLocale: Locale = isLocale(locale) ? locale : current;

  return (
    <div className="fixed bottom-4 left-1/2 z-40 w-[min(92vw,32rem)] -translate-x-1/2 px-4">
      <div className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3 shadow-lg">
        <span aria-hidden="true">🌐</span>
        <p className="min-w-0 flex-1 text-sm text-foreground">
          {MESSAGES[uiLocale](LOCALE_NAME_IN[uiLocale][suggested])}
        </p>
        <Link
          href={href}
          className="shrink-0 rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground"
        >
          {CTA[uiLocale]}
        </Link>
        <button
          type="button"
          aria-label={CLOSE_LABEL[uiLocale]}
          className="shrink-0 rounded-md px-2 py-1 text-sm text-muted-foreground hover:text-foreground"
          onClick={() => {
            try {
              localStorage.setItem(`locale-banner-dismissed:${pagePath}`, '1');
            } catch {
              /* 저장 불가 시 이번 세션만 닫는다 */
            }
            setSuggested(null);
          }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
