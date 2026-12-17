import type { MetadataRoute } from "next";

const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://seriescalc.com").replace(/\/$/, "");

/**
 * 검색 봇 정책.
 *
 * - 모든 봇에게 전체 공개(계산기 페이지는 언어별 /en·/ko·/ja·/es 로 나뉜다)
 * - Googlebot·네이버 Yeti·Bingbot 은 명시적으로 허용해 크롤링 의도를 분명히 한다
 * - API 경로만 숨긴다(검색 결과로 나올 내용이 아니다)
 */
export default function robots(): MetadataRoute.Robots {
  const common = { allow: "/", disallow: ["/api/"] };
  return {
    rules: [
      { userAgent: "*", ...common },
      { userAgent: "Googlebot", ...common },
      { userAgent: "Yeti", ...common },
      { userAgent: "bingbot", ...common },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
