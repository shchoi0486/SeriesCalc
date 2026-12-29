import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "../globals.css";
import "katex/dist/katex.min.css";
import Providers from "../providers";
import Layout from "@/components/layout/Layout";
import { Toaster } from "sonner";
import { isLocale, locales, defaultLocale, localeMeta, isIndexedLocale, type Locale } from "@/i18n/config";
import { getShellDict } from "@/i18n/dictionaries";
import { I18nProvider } from "@/i18n/I18nProvider";
import { notFound } from "next/navigation";
import SiteStructuredData from "@/components/seo/SiteStructuredData";
import HrefLangTags from "@/components/seo/HrefLangTags";
import CookieConsent from "@/components/layout/CookieConsent";
import FooterSection from "@/components/sections/FooterSection";
import LocaleSuggestionBanner from "@/components/layout/LocaleSuggestionBanner";
import { CALCULATOR_COUNT } from "@/data/siteStats";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-DRNNY830QB";
const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-7279511347629270";

// EEA + UK + Switzerland: consent denied by default (requires banner). Everywhere else: granted by default.
const EEA_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU',
  'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES',
  'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
];

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const { locale } = params;
  const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://seriescalc.com").replace(/\/$/, "");
  const SITE_COPY: Record<Locale, { title: string; description: string }> = {
    en: {
      title: "SeriesCalc - Engineering, Finance & Life Calculators",
      description: `SeriesCalc offers ${CALCULATOR_COUNT} free calculators for engineering, finance, daily life and unit conversion in one place.`,
    },
    ko: {
      title: "SeriesCalc - 공학·금융·생활 계산기 모음",
      description: `SeriesCalc는 공학·금융·생활·단위 변환 등 ${CALCULATOR_COUNT}개의 계산기를 한곳에서 무료로 제공합니다.`,
    },
    ja: {
      title: "SeriesCalc - 工学・金融・暮らしの計算機まとめ",
      description: `SeriesCalc は工学・金融・暮らし・単位変換などの計算機 ${CALCULATOR_COUNT} 件を無料でまとめて提供しています。`,
    },
    es: {
      title: "SeriesCalc - Calculadoras de ingeniería, finanzas y vida diaria",
      description: `SeriesCalc reúne ${CALCULATOR_COUNT} calculadoras gratuitas de ingeniería, finanzas, vida diaria y conversión de unidades.`,
    },
  };
  const copy = SITE_COPY[(isLocale(locale) ? locale : defaultLocale) as Locale];
  const title = copy.title;
  const description = copy.description;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s | SeriesCalc`,
    },
    description,
    applicationName: "SeriesCalc",
    openGraph: {
      type: "website",
      url: `${SITE_URL}/${locale}`,
      siteName: "SeriesCalc",
      title,
      description,
      locale: localeMeta[locale as Locale].ogLocale,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    // 색인 대상 언어가 아니면(현재 ja·es) 검색 노출만 막는다. 페이지는 그대로 동작한다.
    // 근거: src/i18n/config.ts 의 indexedLocales 주석.
    robots: isIndexedLocale(locale)
      ? { index: true, follow: true }
      : { index: false, follow: true },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale: rawLocale } = params;
  if (!isLocale(rawLocale)) {
    notFound();
  }
  const locale = rawLocale || defaultLocale;
  // 셸(공통 UI) 사전만 내려준다. 페이지별 계산기 섹션은 각 page.tsx 가
  // PageDictProvider 로 덮어쓴다(페이지 무게 185KB → 60KB 이하).
  const dict = getShellDict(locale);

  return (
    <html lang={locale} suppressHydrationWarning className="overflow-y-scroll">
      <head>
        <meta name="naver-site-verification" content="f8b1fc72e9049871a46d76d6a9865fcf400cd9a4" />
        <meta name="google-site-verification" content="Sh-CbQLycbp5kg8gDPE2Cz9TjIbrEvVXNbhDI_xnCwA" />
        <meta name="google-adsense-account" content="ca-pub-7279511347629270" />
        <HrefLangTags />
        <Script
          id="consent-mode-v2"
          strategy="beforeInteractive"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{'ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied','analytics_storage':'denied','wait_for_update':500},{'region':[${EEA_REGIONS.map((r) => `'${r}'`).join(',')}]});`,
          }}
        />
        <Script
          id="ga4-loader"
          strategy="beforeInteractive"
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        />
        <Script
          id="ga4-config"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '${GA_ID}');`,
          }}
        />
        <Script
          id="adsense-script"
          strategy="beforeInteractive"
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className={`antialiased`} suppressHydrationWarning={true}>
        <SiteStructuredData locale={locale} />
        <Providers>
          <I18nProvider locale={locale} dict={dict}>
            {/* Header/Footer 가 컨텍스트로 사전을 읽는다(클라이언트 번들에 사전 전체를 넣지 않기 위해) */}
            <Layout>
              {children}
              <FooterSection dict={dict} locale={locale} />
              <LocaleSuggestionBanner />
            </Layout>
          </I18nProvider>
          <CookieConsent locale={locale} />
          <Toaster richColors closeButton />
        </Providers>
      </body>
    </html>
  );
}
