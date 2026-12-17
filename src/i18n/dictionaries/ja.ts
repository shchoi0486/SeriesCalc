import { en, type Dictionary } from './en';
import { deepMerge } from './merge';
import { jaCalculatorSections } from './ja.calculators';
import { jaCalculatorSectionsBatch2 } from './ja.calculators.batch2';
import { jaCalculatorSectionsBatch3 } from './ja.calculators.batch3';

/**
 * 日本語 辞書（1차 롤아웃）
 *
 * 여기 없는 키는 영어 원문을 쓴다. 단, 번역이 끝나지 않은 페이지는
 * URL 자체를 만들지 않으므로(translatedPages.ts) 노출 품질에는 영향이 없다.
 */
const overrides: Record<string, unknown> = {
  common: {
    searchPlaceholder: '計算機を検索…',
    language: '言語',
    selectLanguage: '言語を選択',
    theme: 'テーマを切り替え',
    calculate: '計算する',
    calculating: '計算中…',
    result: '計算結果',
    error: '有効な数値を入力してください',
    calculated: '計算しました。',
    enterValues: '計算する値を入力してください。',
    clear: 'クリア',
    home: 'ホーム',
    back: '戻る',
    unitSystem: '単位系',
    unitSystemMetric: 'メートル法（SI）',
    unitSystemImperial: 'ヤード・ポンド法（米）',
    categories: 'カテゴリー',
    moreTopics: 'その他のテーマ',
    basicUnits: '基本単位',
    engineeringUnits: '工学単位',
    // 計算機の入力・結果パネルで共通に使う見出し（各コンポーネントが参照する）
    calcUi: {
      inputs: '入力',
      results: '計算結果',
      calculate: '計算する',
      reset: 'リセット',
      details: '詳細',
      note: 'メモ',
    },
    unitCategories: {
      length: '長さ',
      area: '面積',
      volume: '体積',
      temperature: '温度',
      energy: 'エネルギー',
      flow: '流量',
      pressure: '圧力',
      mass: '質量',
      enthalpy: 'エンタルピー',
    },
  },
  nav: {
    finance: '金融',
    conversion: '単位変換',
    life: '生活',
    science: '科学',
    engineering: '工学',
    aiTools: 'AIツール',
    game: 'ゲーム',
    others: 'その他',
  },
  home: {
    title: '必要な計算機を、ここにまとめて',
    subtitle: '金融・健康・暮らし・工学などの計算機をまとめて見られます。',
    press: 'プレス',
    about: 'SeriesCalcについて',
  },
  footer: {
    press: 'プレス',
    editorialPolicy: '編集ポリシー',
    partnership: '提携',
    about: 'SeriesCalcについて',
    privacyPolicy: 'プライバシーポリシー',
    termsOfService: '利用規約',
    resources: 'リソース',
    intro: '紹介',
    library: 'ライブラリ',
    affiliate: 'アフィリエイト',
    contact: 'お問い合わせ',
    blog: 'ブログ',
    copyright: '無断転載を禁じます。',
  },
  categories: {
    searchPlaceholder: '計算機を検索…',
    titleSuffix: '計算機',
    notFound: 'カテゴリーが見つかりません。',
    loading: '読み込み中…',
    totalCalculators: '利用できる計算機は {count} 件です。',
    finance: {
      name: '金融',
      description:
        '投資計画や金利計算、貯蓄額の見積もりに使える金融計算機です。各計算機には計算式と背景の説明も掲載しています。',
    },
    conversion: {
      name: '単位変換',
      description:
        '長さ・重さ・体積・エネルギー・電力・通貨・タイムゾーンなど、さまざまな単位をすばやく正確に換算できます。',
    },
    life: {
      name: '生活',
      description:
        '健康・時間・買い物など、毎日の暮らしに役立つ計算機です。生活習慣の見直しや時間の管理、買い物の判断に。',
    },
    science: {
      name: '科学',
      description:
        '物理・化学などの科学計算機です。複雑な計算をすばやく正確に処理し、学習や研究に役立てられます。',
    },
    engineering: {
      name: '工学',
      description:
        '流体力学・材料・熱力学など、設計や解析の現場で使う工学計算機です。複雑な計算を整理して素早く確認できます。',
    },
    'ai-tools': {
      name: 'AIツール',
      description:
        '文章の要約・整形、コード整形、画像処理など、作業を効率化するツールをまとめています。',
    },
    game: {
      name: 'ゲーム',
      description: 'RPG などのゲームで使える計算機です。キャラクターの DPS 計算や攻略の計画に。',
    },
    others: {
      name: 'その他',
      description: 'どのカテゴリーにも当てはまらない便利な計算機・ツールをまとめています。',
    },
  },
  subcategoryNames: {
    'interest-loan': '利息・ローン計算',
    'real-estate': '不動産計算',
    'business-income': '事業所得計算',
    'self-employment': '自営業・1099税',
    'salary-income': '給与・所得',
    investment: '投資',
    savings: '貯蓄',
    'unit-converters': '単位変換',
    'special-converters': '特殊な換算',
    health: '健康計算',
    'date-time': '日付・時間計算',
    shopping: '買い物計算',
    logistics: '物流',
    'utility-tools': '便利ツール',
    physics: '物理計算',
    chemistry: '化学計算',
    'fluid-mechanics': '流体力学',
    piping: '配管・圧力容器',
    thermodynamics: '熱力学',
    hvac: '空調・換気',
    mechanical: '機械工学',
    electrical: '電気工学',
    chemical: '化学工学',
    material: '材料',
    acoustics: '音響・振動',
    'civil-structural': '土木・構造',
    'text-tools': 'テキストツール',
    'image-tools': '画像ツール',
    'code-tools': 'コードツール',
    productivity: '生産性ツール',
    rpg: 'RPG 補助',
    generators: '生成ツール',
    network: 'ネットワーク',
    'economic-indicators': '経済指標',
    education: '教育',
    math: '数学計算',
  },
  calculatorLayout: {
    inputInfo: '入力項目',
    result: '結果',
    description: '計算機の説明',
    howToUse: '使い方',
    examples: '計算例',
    formula: '計算式',
    tips: '活用のヒント',
    faq: 'よくある質問',
    related: '関連する計算機',
    sponsored: '広告',
  },
};

const jaSections = deepMerge(
  deepMerge(jaCalculatorSections, jaCalculatorSectionsBatch2),
  jaCalculatorSectionsBatch3,
) as Record<string, unknown>;

// 계산기 섹션(배치 1~3)을 먼저 얹고, 셸 공통 UI(overrides)를 마지막에 덮는다.
// 순서를 뒤집으면 batch3 의 common 이 overrides.common 을 통째로 가려
// 검색창·버튼 같은 공통 문구가 영어로 새어 나간다.
export const ja: Dictionary = deepMerge(deepMerge(en, jaSections), overrides) as Dictionary;
