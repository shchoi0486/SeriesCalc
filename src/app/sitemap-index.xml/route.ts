import { NextResponse } from 'next/server';

/**
 * `/sitemap-index.xml` 은 이 사이트에 필요 없다(사이트맵이 하나뿐이다).
 * 예전에 이 경로가 500 으로 응답해 크롤러가 오류로 기록했으므로,
 * 표준 사이트맵(`/sitemap.xml`)으로 301 영구 이동시킨다.
 */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://seriescalc.com').replace(/\/$/, '');

export function GET() {
  return NextResponse.redirect(`${SITE_URL}/sitemap.xml`, 301);
}

export const dynamic = 'force-static';
