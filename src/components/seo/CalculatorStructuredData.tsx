/**
 * 계산기 상세 페이지의 구조화 데이터(JSON-LD).
 *
 * WebApplication: 이 페이지가 무료 웹 계산기라는 사실과 언어를 알린다.
 * BreadcrumbList: 홈 → 계산기 → 카테고리 → 계산기 경로를 언어별 이름으로 알린다.
 *
 * 사전(dict)에서 이름을 가져오므로 ja·es 에서도 영어가 섞이지 않는다.
 * 서버 컴포넌트에서 렌더되므로 정적 생성 결과 HTML 에 그대로 들어간다.
 */
import { getDictionary } from '@/i18n/dictionaries';
import { localeMeta, isLocale, defaultLocale, type Locale } from '@/i18n/config';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://seriescalc.com').replace(/\/$/, '');

function prettify(id: string) {
  return id
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export default function CalculatorStructuredData({
  locale,
  path,
  category,
  id,
}: {
  locale: string;
  path: string;
  category: string;
  id: string;
}) {
  const loc: Locale = isLocale(locale) ? locale : defaultLocale;
  const dict = getDictionary(loc) as unknown as Record<string, unknown>;

  const names = (dict.calculatorNames ?? {}) as Record<string, string>;
  const descs = (dict.calculatorDescriptions ?? {}) as Record<string, string>;
  const categories = (dict.categories ?? {}) as Record<string, { name?: string }>;
  const nav = (dict.nav ?? {}) as Record<string, string>;
  const home = (dict.home ?? {}) as Record<string, string>;

  const calcName = names[id] || prettify(id);
  const calcDesc = descs[id] || calcName;
  const categoryName = categories[category]?.name || nav[category] || prettify(category);
  const calculatorsLabel = categories.titleSuffix
    ? String(categories.titleSuffix)
    : nav.all || 'Calculators';
  // 사전에 '홈' 라벨이 따로 없으므로 로케일별로 짧게 정한다(영어 Home 이 ja·es 로 새지 않게).
  const HOME_LABEL: Record<Locale, string> = { en: 'Home', ko: '홈', ja: 'ホーム', es: 'Inicio' };
  const homeName = home.breadcrumbHome || HOME_LABEL[loc] || 'Home';
  const url = `${SITE_URL}/${loc}${path}`;

  const app = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: calcName,
    description: calcDesc,
    url,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    inLanguage: localeMeta[loc].intl,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: 'SeriesCalc', url: SITE_URL },
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: homeName, item: `${SITE_URL}/${loc}` },
      {
        '@type': 'ListItem',
        position: 2,
        name: calculatorsLabel,
        item: `${SITE_URL}/${loc}/calculators`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: categoryName,
        item: `${SITE_URL}/${loc}/calculators/${category}`,
      },
      { '@type': 'ListItem', position: 4, name: calcName, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(app).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
