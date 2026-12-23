import React from 'react';
import Link from 'next/link';
import { isLocale, type Dictionary } from '@/i18n/config';
import { footerInfoLocale, isAvailable } from '@/data/pageAvailability';

const T = {
  tagline: {
    en: 'Every calculator you need — from daily life to professional fields.',
    ko: '일상부터 전문 분야까지, 계산기 모두 한곳에.',
    ja: '暮らしから専門分野まで、必要な計算機をここに。',
    es: 'Todas las calculadoras que necesitas: de la vida diaria a lo profesional.',
  },
  editorialPolicy: { en: 'Editorial Policy', ko: '편집 정책', ja: '編集ポリシー', es: 'Política editorial' },
  guides: { en: 'Guides', ko: '계산 가이드', ja: '計算ガイド', es: 'Guías de cálculo' },
} as const;

function t(key: keyof typeof T, locale: string): string {
  const entry = T[key] as Record<string, string>;
  return entry[locale] ?? entry.en;
}

interface FooterSectionProps {
  dict: Dictionary;
  locale: string;
}

const FooterSection: React.FC<FooterSectionProps> = ({ dict, locale }) => {
  const f = dict.footer;
  const currentLocale = isLocale(locale) ? locale : 'en';
  const lp = (path: string) => `/${currentLocale}${path}`;
  const infoLink = (path: string, label: string) => {
    const targetLocale = footerInfoLocale(path, currentLocale) ?? currentLocale;
    return (
      <Link href={`/${targetLocale}${path}`} hrefLang={targetLocale} className="text-muted-foreground hover:text-foreground">
        {label}{targetLocale !== currentLocale && <span lang="en"> (English)</span>}
      </Link>
    );
  };

  return (
    <footer className="bg-card py-12 md:py-16 lg:py-10 mt-20 border-t border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between lg:gap-16 mb-12">
        {/* 왼쪽 섹션 - 로고 */}
        <div className="lg:w-1/3 mb-8 lg:mb-0">
            <div className="flex items-center mb-4">
              <span className="text-xl font-bold text-foreground">SeriesCalc</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              {t('tagline', locale)}
            </p>
          </div>

          {/* 오른쪽 섹션 - 링크 그룹 */}
          <div className="lg:flex-1 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12">
            <div>
              <h3 className="text-lg font-semibold text-card-foreground mb-4">{f.about}</h3>
              <ul className="space-y-2">
                <li>{infoLink('/about', f.about)}</li>
                <li>{infoLink('/editorial-policy', t('editorialPolicy', locale))}</li>
                <li>{infoLink('/contact', f.contact)}</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-card-foreground mb-4">{f.privacyPolicy}</h3>
              <ul className="space-y-2">
                <li>{infoLink('/privacy-policy', f.privacyPolicy)}</li>
                <li>{infoLink('/terms-of-service', f.termsOfService)}</li>
              </ul>
            </div>
            <div>
              {isAvailable('/guides', currentLocale) && (
              <>
              <h3 className="text-lg font-semibold text-card-foreground mb-4">{t('guides', locale)}</h3>
              <ul className="space-y-2">
                <li><Link href={lp('/guides/salary-take-home')} className="text-muted-foreground hover:text-foreground">{locale === 'ko' ? '연봉 실수령액 가이드' : 'Take-Home Pay Guide'}</Link></li>
                <li><Link href={lp('/guides/dti-dsr')} className="text-muted-foreground hover:text-foreground">DTI·DSR {locale === 'ko' ? '가이드' : 'Guide'}</Link></li>
                <li><Link href={lp('/guides/deposit-savings')} className="text-muted-foreground hover:text-foreground">{locale === 'ko' ? '예금·적금 이자 가이드' : 'Savings Interest Guide'}</Link></li>
                <li><Link href={lp('/guides')} className="text-primary hover:text-foreground font-medium">{locale === 'ko' ? '모든 가이드 보기 →' : 'All guides →'}</Link></li>
              </ul>
              </>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-muted-foreground">
          &copy; {new Date().getFullYear()} SeriesCalc. {f.copyright}
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
