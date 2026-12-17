import { NextRequest, NextResponse } from 'next/server';
import { locales, defaultLocale, isLocale, type Locale } from '@/i18n/config';
import { isAvailable } from '@/data/pageAvailability';

// 쿠키 → Accept-Language(지원 언어와 일치하는 것 우선) → 기본 en
function detectLocale(req: NextRequest): string {
  const cookie = req.cookies.get('locale')?.value;
  if (cookie && isLocale(cookie)) return cookie;

  const accept = req.headers.get('accept-language') || '';
  for (const part of accept.split(',')) {
    const lang = part.split(';')[0]?.trim().toLowerCase() || '';
    const base = lang.split('-')[0];
    const match = (locales as readonly string[]).find((l) => l === lang || l === base);
    if (match) return match;
  }
  return defaultLocale;
}

// 307 응답: 언어 협상 결과가 CDN·브라우저 캐시에 섞이지 않도록 Vary/no-store 를 붙인다.
function redirect(req: NextRequest, pathname: string, hash?: string): NextResponse {
  const url = req.nextUrl.clone();
  url.pathname = pathname;
  if (hash) url.hash = hash;
  const res = NextResponse.redirect(url);
  res.headers.set('Cache-Control', 'no-store');
  res.headers.append('Vary', 'Accept-Language, Cookie');
  return res;
}

// 번역이 없거나 시장이 맞지 않는 페이지의 착지점: 같은 카테고리(번역되어 있으면) → 홈
function fallbackPath(locale: string, segments: string[]): { pathname: string; hash?: string } {
  // segments = ['', locale, 'calculators', category, ...]
  if (segments[2] === 'calculators' && segments[3]) {
    const categoryPath = `/calculators/${segments[3]}`;
    if (isAvailable(categoryPath, locale as Locale)) {
      return { pathname: `/${locale}${categoryPath}`, hash: 'unsupported' };
    }
  }
  return { pathname: `/${locale}` };
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const segments = pathname.split('/');
  const maybeLocale = segments[1];

  // 이미 로케일 접두사가 있으면 통과
  if (maybeLocale && isLocale(maybeLocale)) {
    const pagePath = segments.length > 2 ? '/' + segments.slice(2).join('/') : '';
    const cleanPagePath = pagePath.replace(/\/+$/, '');

    // 계산기·정적 페이지: 이 로케일에 없으면(시장 불일치 또는 미번역) 카테고리/홈으로 안내
    if (cleanPagePath && !isAvailable(cleanPagePath, maybeLocale as Locale)) {
      const target = fallbackPath(maybeLocale, segments);
      return redirect(req, target.pathname, target.hash);
    }

    const requestHeaders = new Headers(req.headers);
    requestHeaders.set('x-pathname', req.nextUrl.pathname);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const locale = detectLocale(req);
  return redirect(req, `/${locale}${pathname === '/' ? '' : pathname}`);
}

export const config = {
  // api, _next, 정적 파일, 그리고 비지역화 유틸 라우트는 제외
  matcher: [
    '/((?!api|_next|settings|materials|calculations|clear-cache|cache|favicon.ico|robots.txt|sitemap.xml|.*\\.).*)',
  ],
};
