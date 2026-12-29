"use client";

import { usePathname } from "next/navigation";
import { locales, localeMeta, defaultLocale, isLocale, isIndexedLocale } from "@/i18n/config";
import { availableLocales } from "@/data/pageAvailability";

const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://seriescalc.com").replace(/\/$/, "");

// 각 언어 동일 콘텐츠의 중복 판정을 막기 위해 canonical + hreflang을 출력.
// 0단계 이전에는 `^\/(en|ko)` 정규식이라 /ja·/es 에서 canonical 이
// https://seriescalc.com/en 으로 잘못 출력됐다. 지금은 config.locales 로 판정한다.
//
// 주의: /calculators 이하 페이지는 buildCalculatorMetadata / buildCategoryMetadata가
// 가용성(시장 × 번역)을 반영한 canonical·hreflang을 이미 생성한다.
// 여기서 또 출력하면 head에 canonical 2개, hreflang 중복이 생기므로 건너뛴다.
export default function HrefLangTags() {
  const pathname = usePathname() || `/${defaultLocale}`;
  const segments = pathname.split("/");
  const maybeLocale = segments[1] ?? "";
  const locale = isLocale(maybeLocale) ? maybeLocale : defaultLocale;
  const rest = isLocale(maybeLocale) ? `/${segments.slice(2).join("/")}`.replace(/\/$/, "") : pathname;
  const pagePath = rest === "/" ? "" : rest;

  if (/^\/calculators(\/|$)/.test(pagePath)) {
    return null;
  }

  const canonical = `${SITE_URL}/${locale}${pagePath}`;
  const published = availableLocales(pagePath);

  return (
    <>
      <link rel="canonical" href={canonical} />
      {locales
        .filter((l) => isIndexedLocale(l) && published.includes(l))
        .map((l) => (
          <link
            key={l}
            rel="alternate"
            hrefLang={localeMeta[l].hrefLang}
            href={`${SITE_URL}/${l}${pagePath}`}
          />
        ))}
      <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/${defaultLocale}${pagePath}`} />
    </>
  );
}
