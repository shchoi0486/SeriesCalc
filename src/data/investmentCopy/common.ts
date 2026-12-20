import type { DividendAssetType, SectorKey } from '@/data/stockCalculators';

export type StockLocale = 'en' | 'ko' | 'ja' | 'es';

export interface FaqItem {
  q: string;
  a: string;
}

export interface LocalizedLinkItem {
  label: string;
  href: string;
}

export interface ShellCopy {
  home: string;
  calculators: string;
  finance: string;
  updated: string;
  faqTitle: string;
  relatedTitle: string;
  methodologyTitle: string;
  disclaimerTitle: string;
  disclaimer: string;
}

export interface AssetTypeCopy {
  labels: Record<DividendAssetType, string>;
  blurbs: Record<DividendAssetType, string>;
  sectors: Record<SectorKey, string>;
}

export function toStockLocale(locale: string): StockLocale {
  return locale === 'ko' || locale === 'ja' || locale === 'es' ? locale : 'en';
}

/** Replace {token} placeholders in a copy template. */
export function fillTemplate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (m, key: string) => (key in vars ? vars[key] : m));
}

export const SHELL_COPY: Record<StockLocale, ShellCopy> = {
  en: {
    home: 'Home',
    calculators: 'Calculators',
    finance: 'Finance',
    updated: 'Updated December 2026',
    faqTitle: 'Frequently asked questions',
    relatedTitle: 'Related calculators',
    methodologyTitle: 'How this estimate is made',
    disclaimerTitle: 'Important',
    disclaimer:
      'This calculator is for educational and planning purposes only and is not investment, tax or legal advice. Market data are reference snapshots, not live quotes.',
  },
  ko: {
    home: '홈',
    calculators: '계산기',
    finance: '금융',
    updated: '2026년 12월 업데이트',
    faqTitle: '자주 묻는 질문',
    relatedTitle: '관련 계산기',
    methodologyTitle: '계산 기준과 가정',
    disclaimerTitle: '꼭 확인하세요',
    disclaimer:
      '이 계산기는 참고·계획용이며 투자·세무·법률 자문이 아닙니다. 시세·배당 수치는 실시간 시세가 아닌 참고용 스냅샷입니다.',
  },
  ja: {
    home: 'ホーム',
    calculators: '計算機',
    finance: '金融',
    updated: '2026年12月更新',
    faqTitle: 'よくある質問',
    relatedTitle: '関連する計算機',
    methodologyTitle: '計算の前提',
    disclaimerTitle: 'ご注意ください',
    disclaimer:
      'この計算機は学習・計画のための参考ツールで、投資・税務・法律の助言ではありません。相場・配当の数値はリアルタイムの株価ではなく参考値です。',
  },
  es: {
    home: 'Inicio',
    calculators: 'Calculadoras',
    finance: 'Finanzas',
    updated: 'Actualizado en diciembre de 2026',
    faqTitle: 'Preguntas frecuentes',
    relatedTitle: 'Calculadoras relacionadas',
    methodologyTitle: 'Cómo se calcula esta estimación',
    disclaimerTitle: 'Importante',
    disclaimer:
      'Esta calculadora es una herramienta educativa y de planificación; no es asesoramiento financiero, fiscal ni legal. Los datos de mercado son referencias aproximadas, no cotizaciones en tiempo real.',
  },
};

export const ASSET_TYPE_COPY: Record<StockLocale, AssetTypeCopy> = {
  en: {
    labels: {
      'broad-etf': 'Broad market ETF',
      'dividend-etf': 'Dividend ETF',
      'covered-call': 'Covered-call income ETF',
      reit: 'REIT / real estate',
      bdc: 'BDC (business development company)',
      'bond-etf': 'Bond ETF',
      'dividend-stock': 'Dividend stock',
    },
    blurbs: {
      'broad-etf':
        'A low-cost index fund. The yield is modest, but dividend growth follows the whole market and fees are tiny.',
      'dividend-etf':
        'A basket of dividend payers screened for yield and/or dividend growth. Diversification lowers single-company risk.',
      'covered-call':
        'Holds a stock portfolio and sells options to turn volatility into monthly income. Distributions can swing with the market and option income.',
      reit:
        'A real estate investment trust that must distribute at least 90% of taxable income. Distributions are often ordinary income rather than qualified dividends.',
      bdc:
        'A business development company that lends to mid-sized firms and distributes most of its income. Yields run higher, with credit risk attached.',
      'bond-etf':
        'An interest-rate benchmark fund. Distributions are mostly interest taxed at ordinary rates, and principal moves with rates.',
      'dividend-stock':
        'A single company that pays a dividend. Check the payout ratio and the dividend history before projecting growth.',
    },
    sectors: {
      tech: 'Technology',
      healthcare: 'Healthcare',
      consumer: 'Consumer',
      energy: 'Energy',
      financials: 'Financials',
      industrials: 'Industrials',
      telecom: 'Telecom',
      reit: 'Real estate',
      bond: 'Bonds & cash',
      broad: 'Diversified',
    },
  },
  ko: {
    labels: {
      'broad-etf': '전체 시장 ETF',
      'dividend-etf': '배당 ETF',
      'covered-call': '커버드콜 인컴 ETF',
      reit: '리츠(부동산)',
      bdc: 'BDC(비즈니스 디벨롭먼트 회사)',
      'bond-etf': '채권 ETF',
      'dividend-stock': '배당주',
    },
    blurbs: {
      'broad-etf':
        '비용이 낮은 지수형 펀드입니다. 배당수익률은 크지 않지만 배당 성장이 시장 전체와 함께 움직이고 수수료가 적습니다.',
      'dividend-etf':
        '배당수익률과 배당 성장성으로 선별한 배당주 바스켓입니다. 분산 덕분에 개별 기업 위험이 낮습니다.',
      'covered-call':
        '주식 포트폴리오를 보유하면서 옵션을 팔아 변동성을 월 인컴으로 바꿉니다. 분배금은 시장과 옵션 수입에 따라 크게 달라질 수 있습니다.',
      reit:
        '과세소득의 90% 이상을 배분해야 하는 부동산 투자신탁입니다. 분배금은 적격배당이 아니라 일반소득으로 과세되는 경우가 많습니다.',
      bdc:
        '중견기업에 대출하고 수익 대부분을 배분하는 회사입니다. 수익률은 높지만 신용 위험이 따릅니다.',
      'bond-etf':
        '금리 벤치마크를 추종하는 채권 펀드입니다. 분배금은 주로 일반소득 세율로 과세되는 이자이고 원금은 금리에 따라 움직입니다.',
      'dividend-stock':
        '배당을 지급하는 개별 기업입니다. 성장률을 가정하기 전에 배당성향과 배당 이력을 확인하세요.',
    },
    sectors: {
      tech: '기술',
      healthcare: '헬스케어',
      consumer: '소비재',
      energy: '에너지',
      financials: '금융',
      industrials: '산업재',
      telecom: '통신',
      reit: '부동산',
      bond: '채권·현금',
      broad: '분산',
    },
  },
  ja: {
    labels: {
      'broad-etf': '市場全体のETF',
      'dividend-etf': '配当ETF',
      'covered-call': 'カバードコール型インカムETF',
      reit: 'REIT（不動産）',
      bdc: 'BDC（ビジネス・ディベロップメント・カンパニー）',
      'bond-etf': '債券ETF',
      'dividend-stock': '配当株',
    },
    blurbs: {
      'broad-etf':
        '低コストのインデックス型ファンドです。利回りは控えめですが、配当成長は市場全体に連動し、手数料もわずかです。',
      'dividend-etf':
        '利回りや配当成長で選んだ配当株の詰め合わせです。分散により個別企業のリスクを抑えられます。',
      'covered-call':
        '株式ポートフォリオを持ちながらオプションを売り、値動きを毎月の収入に変えます。分配金は相場やオプション収入で大きく変わります。',
      reit:
        '課税所得の90%以上を分配する必要がある不動産投資信託です。分配金は適格配当ではなく、通常の所得として課税されることが多いです。',
      bdc:
        '中堅企業に融資して収益の大部分を分配する会社です。利回りは高めですが、信用リスクがあります。',
      'bond-etf':
        '金利のベンチマークに連動する債券ファンドです。分配金は主に普通所得として課税される利息で、元本は金利に応じて変動します。',
      'dividend-stock':
        '配当を出す個別企業です。成長率を仮定する前に、配当性向と配当の履歴を確認してください。',
    },
    sectors: {
      tech: 'テクノロジー',
      healthcare: 'ヘルスケア',
      consumer: '消費財',
      energy: 'エネルギー',
      financials: '金融',
      industrials: '資本財',
      telecom: '通信',
      reit: '不動産',
      bond: '債券・現金',
      broad: '分散',
    },
  },
  es: {
    labels: {
      'broad-etf': 'ETF de mercado amplio',
      'dividend-etf': 'ETF de dividendos',
      'covered-call': 'ETF de income con covered call',
      reit: 'REIT / inmobiliario',
      bdc: 'BDC (sociedad de desarrollo empresarial)',
      'bond-etf': 'ETF de bonos',
      'dividend-stock': 'Acción con dividendo',
    },
    blurbs: {
      'broad-etf':
        'Un fondo indexado de bajo coste. El rendimiento es modesto, pero el crecimiento del dividendo sigue al mercado y las comisiones son mínimas.',
      'dividend-etf':
        'Una cesta de empresas que reparten dividendos, seleccionadas por rendimiento y/o crecimiento. La diversificación reduce el riesgo de una sola empresa.',
      'covered-call':
        'Mantiene una cartera de acciones y vende opciones para convertir la volatilidad en ingresos mensuales. Las distribuciones pueden variar mucho con el mercado.',
      reit:
        'Un fideicomiso inmobiliario que debe repartir al menos el 90% de su renta imponible. Las distribuciones suelen tributar como renta ordinaria y no como dividendo cualificado.',
      bdc:
        'Una sociedad que presta a empresas medianas y reparte la mayor parte de sus ingresos. Ofrece rendimientos más altos, con riesgo de crédito.',
      'bond-etf':
        'Un fondo de bonos ligado a un índice de tipos de interés. Las distribuciones son sobre todo intereses gravados como renta ordinaria y el principal varía con los tipos.',
      'dividend-stock':
        'Una sola empresa que paga dividendo. Revisa el payout y el historial de dividendos antes de proyectar su crecimiento.',
    },
    sectors: {
      tech: 'Tecnología',
      healthcare: 'Salud',
      consumer: 'Consumo',
      energy: 'Energía',
      financials: 'Financiero',
      industrials: 'Industrial',
      telecom: 'Telecomunicaciones',
      reit: 'Inmobiliario',
      bond: 'Bonos y efectivo',
      broad: 'Diversificado',
    },
  },
};
