import AllCalculators from '@/components/AllCalculators';
import CalculatorSearch from '@/components/calculators/CalculatorSearch';
import CalculatorCategories from '@/components/calculators/CalculatorCategories';
import ScientificCalculator from '@/components/calculators/ScientificCalculator';
import CombinedUnitConverter from '@/components/calculators/CombinedUnitConverter';

import AdUnit from '@/components/ads/AdUnit';
import Link from 'next/link';
import { locales, isLocale, defaultLocale, type Locale } from '@/i18n/config';
import { isAvailable } from '@/data/pageAvailability';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type QA = { q: string; a: string };

type HomeCopy = {
  trust: string;
  featuredHeading: string;
  browseAll: string;
  featured: { calculator: string; ko: string; en: string; ja: string; es: string }[];
  guidesHeading: string;
  allGuides: string;
  faq: QA[];
  decideHeading: string;
  decideIntro: string;
  steps: { t: string; b: string }[];
  faqHeading: string;
};

const HOME_GUIDES = [
  { slug: 'salary-take-home', ko: '연봉 실수령액 가이드', en: 'Take-Home Pay Guide' },
  { slug: 'dti-dsr', ko: 'DTI·DSR 가이드', en: 'DTI & DSR Guide' },
  { slug: 'deposit-savings', ko: '예금·적금 이자 가이드', en: 'Savings Interest Guide' },
  { slug: 'compound-interest-power', ko: '복리의 힘', en: 'Power of Compound Interest' },
  { slug: 'npsh-cavitation', ko: 'NPSH·캐비테이션 가이드', en: 'NPSH & Cavitation Guide' },
  { slug: 'percentage-mastery', ko: '퍼센트 완전정복', en: 'Percentage Mastery' },
];

const FEATURED_CALCULATORS: HomeCopy['featured'] = [
  {
    calculator: 'finance/compound-interest',
    ko: '복리 계산기',
    en: 'Compound interest calculator',
    ja: '複利計算機',
    es: 'Calculadora de interés compuesto',
  },
  {
    calculator: 'conversion/unit-converter',
    ko: '단위 변환기',
    en: 'Unit converter',
    ja: '単位変換',
    es: 'Conversor de unidades',
  },
  {
    calculator: 'life/bmi-calculator',
    ko: 'BMI 계산기',
    en: 'BMI calculator',
    ja: 'BMI計算機',
    es: 'Calculadora de IMC',
  },
  {
    calculator: 'engineering/npsh',
    ko: 'NPSH 계산기',
    en: 'NPSH calculator',
    ja: 'NPSH計算機',
    es: 'Calculadora de NPSH',
  },
];

const COPY: Record<Locale, HomeCopy> = {
  en: {
    trust:
      'No sign-up required — your inputs are processed privately in your browser, keeping your data safe.',
    featuredHeading: 'Popular calculators',
    browseAll: 'Browse all calculators',
    featured: FEATURED_CALCULATORS,
    guidesHeading: 'Calculation guides',
    allGuides: 'View all guides →',
    faqHeading: 'Frequently asked questions',
    decideHeading: 'How to decide with SeriesCalc',
    decideIntro:
      'SeriesCalc is a free platform gathering calculators for finance, unit conversion, daily life, science, engineering and AI tools. For questions with no single answer — loan payments, take-home pay, compound growth, BMI, pipe friction loss — simulating the numbers first and learning the background is the shortcut to fewer costly mistakes.',
    steps: [
      {
        t: 'Start from the goal',
        b: 'Comparing loans or planning a budget changes which metric matters (monthly payment vs total interest).',
      },
      {
        t: 'Keep conditions identical',
        b: 'Comparisons only hold when rate, term and taxes are unified across calculators.',
      },
      {
        t: 'Read a guide alongside',
        b: 'Formulas, assumptions and exceptions behind each number live in the guides.',
      },
    ],
    faq: [
      {
        q: 'Is SeriesCalc free? Do I need an account?',
        a: 'Yes — every calculator is free with no account required. Your inputs are processed locally in your browser and never stored on a server.',
      },
      {
        q: 'How accurate are the results?',
        a: 'Each calculator discloses its formulas and assumptions at the bottom of the page. Rates change and individual conditions differ, so verify against primary sources before important decisions.',
      },
      {
        q: 'Where should I start?',
        a: 'Type a word (e.g. compound, BMI, unit) in the search box above, or browse the categories below.',
      },
    ],
  },
  ko: {
    trust:
      '회원가입 없이 즉시 사용할 수 있으며, 입력하신 값은 브라우저 내에서만 처리되어 개인정보가 안전하게 보호됩니다.',
    featuredHeading: '많이 쓰는 계산기',
    browseAll: '모든 계산기 보기',
    featured: FEATURED_CALCULATORS,
    guidesHeading: '계산 가이드',
    allGuides: '모든 가이드 보기 →',
    faqHeading: '자주 묻는 질문',
    decideHeading: 'SeriesCalc로 숫자를 결정하는 법',
    decideIntro:
      'SeriesCalc는 금융·단위변환·생활·과학·공학·AI도구 계산기를 한곳에 모은 무료 계산 플랫폼입니다. 대출 상환액, 복리 성장, BMI, 배관 마찰 손실처럼 답이 하나로 정해지지 않는 문제일수록 먼저 수치로 시뮬레이션하고 배경지식을 확인하는 것이 손해를 줄이는 지름길입니다.',
    steps: [
      {
        t: '목적부터 정하세요',
        b: '대출 비교인지 예산 파악인지에 따라 볼 지표(월 상환액 vs 총이자)가 달라집니다.',
      },
      {
        t: '조건을 동일하게 맞추세요',
        b: '금리·기간·세금을 통일해야 계산기끼리 비교가 성립합니다.',
      },
      {
        t: '가이드를 함께 읽으세요',
        b: '숫자 뒤의 공식·가정·예외는 계산 가이드에 정리되어 있습니다.',
      },
    ],
    faq: [
      {
        q: 'SeriesCalc는 무료인가요? 회원가입이 필요한가요?',
        a: '네, 모든 계산기는 무료이며 회원가입 없이 사용할 수 있습니다. 입력값은 브라우저 안에서만 처리되어 서버에 저장되지 않습니다.',
      },
      {
        q: '계산 결과는 얼마나 정확한가요?',
        a: '각 계산기는 공식과 가정을 페이지 하단에 공개합니다. 다만 세율·요율 변동, 반올림, 개별 조건 차이로 실제와 다를 수 있어 중요한 결정 전에는 원천 자료를 확인하세요.',
      },
      {
        q: '어떤 계산기부터 써야 할지 모르겠어요.',
        a: '상단 검색창에 단어(예: 복리, BMI, 단위)를 입력하거나 아래 카테고리에서 목적별로 찾아보세요.',
      },
    ],
  },
  ja: {
    trust:
      '登録は不要です。入力した値はブラウザ内だけで処理され、サーバーには保存されません。',
    featuredHeading: 'よく使われる計算機',
    browseAll: '計算機をすべて見る',
    featured: FEATURED_CALCULATORS,
    guidesHeading: '計算ガイド',
    allGuides: 'すべてのガイドを見る →',
    faqHeading: 'よくある質問',
    decideHeading: 'SeriesCalc で数字から決める',
    decideIntro:
      'SeriesCalc は金融・単位変換・暮らし・科学・工学・AIツールの計算機をまとめた無料の計算サイトです。ローン返済額、複利の成長、BMI、配管の摩擦損失のように答えが1つに決まらない問題ほど、まず数字で試算し、背景を押さえることが遠回りに見えて一番の近道になります。',
    steps: [
      { t: '目的から決める', b: 'ローン比較か予算の把握かで、見るべき指標（毎月の返済額か総利息か）が変わります。' },
      { t: '条件をそろえる', b: '金利・期間・税を同じにしないと、計算機どうしの比較は意味を持ちません。' },
      { t: 'ガイドも一緒に読む', b: '数字の背景にある計算式・前提・例外は各ガイドにまとめています。' },
    ],
    faq: [
      {
        q: 'SeriesCalc は無料ですか。会員登録は必要ですか。',
        a: 'すべての計算機を無料でご利用いただけます。登録は不要で、入力した値はブラウザ内だけで処理され、サーバーには保存されません。',
      },
      {
        q: '計算結果はどの程度正確ですか。',
        a: '各計算機は計算式と前提をページ下部で公開しています。税率や料率の変更、端数処理、個別の条件によって実際と異なる場合があるため、重要な判断の前には原資料をご確認ください。',
      },
      {
        q: 'どの計算機から使えばよいか分かりません。',
        a: '上の検索欄に言葉（例：複利、BMI、単位）を入力するか、下のカテゴリーから目的別にお探しください。',
      },
    ],
  },
  es: {
    trust:
      'No necesitas registrarte: los valores se procesan solo en tu navegador y no se guardan en ningún servidor.',
    featuredHeading: 'Calculadoras más usadas',
    browseAll: 'Ver todas las calculadoras',
    featured: FEATURED_CALCULATORS,
    guidesHeading: 'Guías de cálculo',
    allGuides: 'Ver todas las guías →',
    faqHeading: 'Preguntas frecuentes',
    decideHeading: 'Decidir con números en SeriesCalc',
    decideIntro:
      'SeriesCalc reúne calculadoras de finanzas, conversión de unidades, vida diaria, ciencia, ingeniería y herramientas de IA en un solo sitio gratuito. Cuando la respuesta no es única —la cuota de un préstamo, el crecimiento compuesto, el IMC o la pérdida de carga en una tubería— simular primero los números y entender el contexto es el atajo para equivocarse menos.',
    steps: [
      { t: 'Empieza por el objetivo', b: 'Comparar préstamos o planificar un presupuesto cambia qué dato importa: la cuota mensual o el interés total.' },
      { t: 'Iguala las condiciones', b: 'Las comparaciones solo valen si el tipo, el plazo y los impuestos son los mismos.' },
      { t: 'Lee una guía a la vez', b: 'Las fórmulas, los supuestos y las excepciones de cada cifra están en las guías.' },
    ],
    faq: [
      {
        q: '¿SeriesCalc es gratis? ¿Hace falta una cuenta?',
        a: 'Todas las calculadoras son gratuitas y no requieren cuenta. Los datos se procesan en tu navegador y nunca se almacenan en un servidor.',
      },
      {
        q: '¿Qué precisión tienen los resultados?',
        a: 'Cada calculadora publica sus fórmulas y supuestos al pie de la página. Los tipos cambian y cada caso es distinto: verifica con la fuente oficial antes de una decisión importante.',
      },
      {
        q: '¿Por dónde empiezo?',
        a: 'Escribe una palabra (por ejemplo, interés compuesto, IMC, unidades) en el buscador o navega por las categorías de abajo.',
      },
    ],
  },
};

export default function Home({ params }: { params: { locale: string } }) {
  const locale: Locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const copy = COPY[locale];
  const calculatorsAvailable = isAvailable('/calculators', locale);
  const guidesAvailable = isAvailable('/guides', locale);
  const featured = copy.featured.filter((item) => isAvailable(`/calculators/${item.calculator}`, locale));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: copy.faq.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }).replace(/</g, '\\u003c'),
        }}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 break-keep">
        <section className="text-center">
          <AdUnit slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME} className="my-3" minHeight={100} />
          <div className="mt-4 mx-auto">
            <CalculatorSearch />
          </div>
        </section>

        <section className="text-center">
          <p className="mt-2 text-base leading-7 text-muted-foreground">{copy.trust}</p>
        </section>

        {featured.length > 0 && (
          <section aria-labelledby="featured-calculators" className="rounded-2xl border bg-card p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="featured-calculators" className="text-lg font-bold text-foreground sm:text-xl">
                {copy.featuredHeading}
              </h2>
              {calculatorsAvailable && (
                <Link
                  href={`/${locale}/calculators`}
                  className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {copy.browseAll} <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {featured.map((item) => (
                <li key={item.calculator} className="flex min-w-0 flex-col gap-1 rounded-lg border p-3">
                  <Link
                    href={`/${locale}/calculators/${item.calculator}`}
                    className="font-semibold text-foreground underline-offset-4 hover:underline"
                  >
                    {item[locale] ?? item.en}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <AllCalculators />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8 items-stretch">
          <div className="lg:col-span-3 h-full">
            <CombinedUnitConverter />
          </div>
          <div className="lg:col-span-2">
            <ScientificCalculator />
          </div>
        </div>
        <CalculatorCategories />

        <section className="w-full max-w-5xl mx-auto rounded-2xl border bg-card p-6 sm:p-8 space-y-4 mt-10 break-keep">
          <h2 className="text-xl sm:text-2xl font-extrabold text-foreground">{copy.decideHeading}</h2>
          <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">{copy.decideIntro}</p>
          <ul className="space-y-3">
            {copy.steps.map((s, i) => (
              <li key={i} className="flex gap-3 text-sm sm:text-base">
                <span className="shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-xs mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold text-foreground">{s.t}</p>
                  <p className="mt-0.5 text-muted-foreground">{s.b}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {guidesAvailable && (
          <section className="w-full max-w-5xl mx-auto mt-6 break-keep">
            <h2 className="text-xl sm:text-2xl font-extrabold text-foreground mb-4 text-center">
              {copy.guidesHeading}
            </h2>
            <ul className="grid w-full grid-cols-1 sm:grid-cols-2 gap-3 auto-rows-fr">
              {HOME_GUIDES.map((g) => (
                <li key={g.slug} className="w-full min-w-0">
                  <Link
                    href={`/${locale}/guides/${g.slug}`}
                    className="flex h-full w-full items-center rounded-xl border bg-card p-4 transition-colors hover:border-primary/40"
                  >
                    <span className="font-semibold text-foreground break-words [overflow-wrap:anywhere]">
                      {locale === 'ko' ? g.ko : g.en}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-center">
              <Link href={`/${locale}/guides`} className="text-sm font-medium text-primary hover:underline">
                {copy.allGuides}
              </Link>
            </p>
          </section>
        )}

        <section className="w-full max-w-5xl mx-auto rounded-2xl border bg-card p-6 sm:p-8 mt-6 break-keep">
          <h2 className="text-xl sm:text-2xl font-extrabold text-foreground mb-4">{copy.faqHeading}</h2>
          <div className="space-y-4">
            {copy.faq.map((f, i) => (
              <div key={i}>
                <p className="font-semibold text-foreground text-sm sm:text-base">{f.q}</p>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
