import type { FaqItem, LocalizedLinkItem, StockLocale } from './common';

export interface DividendCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  lede2: string;
  inputsTitle: string;
  presetLabel: string;
  presetCustom: string;
  presetNote: string;
  initialLabel: string;
  initialHint: string;
  monthlyLabel: string;
  monthlyHint: string;
  yieldLabel: string;
  yieldHint: string;
  growthLabel: string;
  growthHint: string;
  priceGrowthLabel: string;
  priceGrowthHint: string;
  yearsLabel: string;
  yearsHint: string;
  taxLabel: string;
  taxHint: string;
  dripLabel: string;
  dripOn: string;
  dripOff: string;
  dripHint: string;
  headlineLabel: string;
  finalValue: string;
  totalInvested: string;
  totalGrossDividends: string;
  totalNetDividends: string;
  annualDividendNow: string;
  monthlyDividendNow: string;
  yieldOnCostLabel: string;
  dripBonusValue: string;
  dripBonusDividends: string;
  noDripValue: string;
  dripBonusNote: string;
  chartValueTitle: string;
  chartDividendTitle: string;
  chartLegendDrip: string;
  chartLegendNoDrip: string;
  chartLegendNetDividend: string;
  chartAria: string;
  tableTitle: string;
  tableCaption: string;
  colYear: string;
  colInvested: string;
  colValue: string;
  colAnnualDividend: string;
  colYieldOnCost: string;
  colNoDripValue: string;
  noteTitle: string;
  noteBody: string;
  howTitle: string;
  howBody: string[];
  formulaTitle: string;
  formulaBody: string;
  tipsTitle: string;
  tips: string[];
  faq: FaqItem[];
  exampleTitle: string;
  exampleLede: string;
  assetsTitle: string;
  assetsLede: string;
  snapshotYield: string;
  snapshotGrowth: string;
  yieldShort: string;
  growthShort: string;
  tickerMetaTitle: string;
  tickerMetaDescription: string;
  tickerH1: string;
  tickerLede: string;
  tickerPresetNote: string;
  snapshotTitle: string;
  snapshotName: string;
  snapshotType: string;
  tickerIncomeTitle: string;
  tickerIncomeLede: string;
  colInvestment: string;
  colAnnualGross: string;
  colMonthlyGross: string;
  colAnnualAfterTax: string;
  tickerExampleTitle: string;
  tickerExampleLede: string;
  tickerFaq: FaqItem[];
  tickerRelatedTitle: string;
  tickerAllLink: string;
  tickerBackLink: string;
  relatedLinks: LocalizedLinkItem[];
}

export const DIVIDEND_COPY: Record<StockLocale, DividendCopy> = {
  en: {
    metaTitle: 'Dividend Reinvestment (DRIP) Calculator — Project Dividend Income & Growth',
    metaDescription:
      'Free DRIP calculator for US dividend stocks and ETFs. Enter your investment, monthly contribution, dividend yield, growth rate and tax rate to project portfolio value, yearly dividends and yield on cost for up to 50 years.',
    h1: 'US Dividend & DRIP Calculator',
    lede:
      'See what a dividend portfolio turns into when every payout buys more shares. Enter your starting amount, monthly contribution, dividend yield, annual dividend growth and tax rate — the calculator projects portfolio value, annual dividends and yield on cost year by year.',
    lede2:
      'The DRIP toggle shows how much reinvesting dividends is worth: turn it off to compare the same plan with dividends taken as cash.',
    inputsTitle: 'Your plan',
    presetLabel: 'Load a ticker preset',
    presetCustom: 'Custom numbers',
    presetNote:
      'Reference presets only — not live quotes. Yields and growth rates are approximate snapshots you can edit directly.',
    initialLabel: 'Initial investment',
    initialHint: 'Lump sum you start with today.',
    monthlyLabel: 'Monthly contribution',
    monthlyHint: 'Added every month, before the year-end dividend.',
    yieldLabel: 'Dividend yield (%)',
    yieldHint: 'Current annual dividend divided by the share price.',
    growthLabel: 'Dividend growth (% / yr)',
    growthHint: 'Annual growth of the dividend per share.',
    priceGrowthLabel: 'Share price growth (% / yr, optional)',
    priceGrowthHint: 'Leave at 0 for the pure DRIP effect. 2–4% is a common long-run assumption.',
    yearsLabel: 'Investment period (years)',
    yearsHint: '1 to 50 years.',
    taxLabel: 'Dividend tax rate (%)',
    taxHint: '15% is the US qualified-dividend rate most investors pay. Use your own country rate if different.',
    dripLabel: 'Dividend reinvestment (DRIP)',
    dripOn: 'DRIP on',
    dripOff: 'DRIP off',
    dripHint: 'On: after-tax dividends buy more shares. Off: dividends are paid out as cash.',
    headlineLabel: 'Portfolio value after {years} years',
    finalValue: 'Portfolio value',
    totalInvested: 'Total invested',
    totalGrossDividends: 'Total dividends (gross)',
    totalNetDividends: 'Total dividends (after tax)',
    annualDividendNow: 'Annual dividend in final year',
    monthlyDividendNow: 'Monthly dividend in final year',
    yieldOnCostLabel: 'Yield on cost (final year)',
    dripBonusValue: 'DRIP bonus — extra portfolio value',
    dripBonusDividends: 'Extra lifetime dividends from DRIP',
    noDripValue: 'Portfolio value without DRIP',
    dripBonusNote:
      'DRIP bonus compares reinvesting dividends with taking them as cash under the same yield, growth and contribution assumptions.',
    chartValueTitle: 'Portfolio value by year: DRIP vs. no DRIP',
    chartDividendTitle: 'After-tax dividends received each year',
    chartLegendDrip: 'With DRIP',
    chartLegendNoDrip: 'Without DRIP',
    chartLegendNetDividend: 'After-tax dividend',
    chartAria: 'Bar chart of portfolio value and annual dividends by year',
    tableTitle: 'Year-by-year projection',
    tableCaption: 'Portfolio value, dividends and yield on cost for each year',
    colYear: 'Year',
    colInvested: 'Invested',
    colValue: 'Portfolio value',
    colAnnualDividend: 'Dividend (after tax)',
    colYieldOnCost: 'Yield on cost',
    colNoDripValue: 'No DRIP value',
    noteTitle: 'Assumptions',
    noteBody:
      'Dividends are paid once a year on the shares held at year end; with DRIP on, the after-tax dividend is reinvested at the year-end price. Contributions are added monthly. No fees, inflation, currency effects or dividend cuts are modeled. Yield on cost is the gross annual dividend divided by the money invested so far.',
    howTitle: 'How the DRIP projection works',
    howBody: [
      'Each year the dividend per share grows by your dividend growth rate. The dividend is paid on every share you own, and your tax rate is deducted at each payout.',
      'With DRIP on, the after-tax dividend buys more shares at the current price, so next year the dividend is paid on a larger share count. That snowball is what pushes yield on cost above the current yield.',
      'Yield on cost is the gross annual dividend divided by everything you have put in. A stock bought at a 3.7% yield can show a 7% or higher yield on cost a decade later if the dividend keeps growing.',
    ],
    formulaTitle: 'Formulas used',
    formulaBody:
      'Dividend per share in year y = current yield × share price at start × (1 + dividend growth)^(y − 1)\nAnnual dividend = shares held × dividend per share\nDRIP on: new shares = after-tax dividend ÷ year-end price\nYield on cost = gross annual dividend ÷ cumulative invested\nDRIP bonus = DRIP portfolio value − no-DRIP portfolio value',
    tipsTitle: 'Tips for reading the numbers',
    tips: [
      'Yield on cost is only as good as the growth rate behind it. A 3.7% yield growing 11% a year overtakes a 6% flat yield in about six years.',
      'Covered-call ETFs (JEPI, JEPQ) can distribute 7–10%, but the payout moves with volatility and option income. Do not project it like a bond coupon.',
      'Use a conservative price-growth assumption. At 0% the result shows the pure DRIP effect, with no help from rising share prices.',
      'Taxes matter: at a 15% dividend tax rate, roughly one out of every seven reinvested dollars goes to tax instead of buying shares.',
    ],
    faq: [
      {
        q: 'What is DRIP?',
        a: 'A dividend reinvestment plan (DRIP) automatically uses your dividend to buy more shares, usually without commission. With DRIP on, each payout increases your share count, so the next dividend is larger.',
      },
      {
        q: 'Are the ticker yields and growth rates live?',
        a: 'No. They are approximate reference snapshots, not real-time prices. Dividend yields move with the share price and distributions change over time, so check the fund issuer or the company investor-relations page and edit the fields to match what you see today.',
      },
      {
        q: 'How are dividends taxed?',
        a: 'For US taxpayers, qualified dividends are taxed at 0%, 15% or 20% depending on taxable income, plus a 3.8% net investment income tax above $200,000 (single) or $250,000 (joint). Many international investors pay a 15% US withholding rate under a tax treaty, and their home country may tax the dividend too. Use the tax rate field to model your combined rate.',
      },
      {
        q: 'Why is yield on cost different from the current yield?',
        a: 'Current yield compares the dividend with today’s share price. Yield on cost compares the dividend with what you paid and with every contribution you have made. As the dividend grows, yield on cost rises even if the share price does not move.',
      },
      {
        q: 'Does the calculator include fees, inflation or dividend cuts?',
        a: 'No. It is a clean projection of your inputs. Real results will be lower after fund fees and taxes on capital gains, and dividends are never guaranteed — many companies cut them in recessions.',
      },
    ],
    exampleTitle: 'Worked example: $10,000 plus $500 a month for 20 years',
    exampleLede:
      'A 3.7% starting yield, 11% annual dividend growth, 0% price growth and a 15% dividend tax rate. DRIP on. Values are rounded.',
    assetsTitle: 'Popular US dividend stocks and ETFs',
    assetsLede:
      'Choose any ticker to open its own DRIP calculator page with a reference preset, income table and FAQ. Reference yields and growth rates are approximate and editable.',
    snapshotYield: 'Reference yield',
    snapshotGrowth: 'Reference dividend growth',
    yieldShort: 'Yield',
    growthShort: 'Growth',
    tickerMetaTitle: '{ticker} Dividend Calculator & DRIP Projection (2026)',
    tickerMetaDescription:
      'Project {ticker} dividend income with DRIP. Reference yield {yield}% and dividend growth {growth}% — adjust the inputs and see yearly value, dividends and yield on cost for any amount or timeline.',
    tickerH1: '{ticker} Dividend Calculator & DRIP Projection',
    tickerLede:
      '{name} — {type}. At the reference yield of {yield}% with {growth}% annual dividend growth, $10,000 would pay about {annual10k} a year before tax. Change the investment, monthly amount, growth and tax rate below to build your own projection.',
    tickerPresetNote:
      'These are reference values, not live quotes. They are loaded for convenience and you can edit every field.',
    snapshotTitle: '{ticker} reference snapshot',
    snapshotName: 'Name',
    snapshotType: 'Type',
    tickerIncomeTitle: 'Income on common {ticker} positions (reference yield)',
    tickerIncomeLede:
      'Before-tax and after-tax income at the reference yield of {yield}%, assuming a 15% dividend tax rate. Reference only.',
    colInvestment: 'Investment',
    colAnnualGross: 'Annual dividend',
    colMonthlyGross: 'Monthly dividend',
    colAnnualAfterTax: 'After 15% tax',
    tickerExampleTitle: '$10,000 in {ticker} for 10 years with DRIP',
    tickerExampleLede:
      'At a {yield}% reference yield and {growth}% dividend growth, with dividends reinvested, a 15% tax rate and no share-price growth. Edit the calculator above for your own numbers.',
    tickerFaq: [
      {
        q: 'How much does {ticker} pay in dividends?',
        a: 'At the reference yield of {yield}%, a $10,000 position would pay about {annual10k} a year before tax, or roughly {monthly10k} a month. After a 15% dividend tax that is about {afterTax10k} a year. The yield is a reference snapshot, not a live quote.',
      },
      {
        q: 'How much would $10,000 in {ticker} grow in 10 years with DRIP?',
        a: 'With a {yield}% starting yield, {growth}% annual dividend growth and dividends reinvested at a 15% tax rate, a $10,000 position grows to about {v10} after 10 years and pays about {d10} of dividends in year 10 — a {yoc10} yield on cost. This assumes no share-price growth and no dividend cuts.',
      },
      {
        q: 'Is {ticker} a good dividend investment for income?',
        a: 'This page is a calculator, not investment advice. {typeBlurb} Compare the payout record, the payout ratio and the fund or company expenses before relying on the reference growth rate.',
      },
      {
        q: 'How is the {ticker} dividend taxed?',
        a: 'US qualified dividends are taxed at 0%, 15% or 20% depending on taxable income, plus the 3.8% NIIT above $200,000 (single) or $250,000 (joint). International investors usually face a 15% US withholding rate under a treaty, plus their own country’s tax. Change the tax rate field to match your situation.',
      },
    ],
    tickerRelatedTitle: 'Other {type} pages',
    tickerAllLink: 'See all 50 dividend stocks and ETFs',
    tickerBackLink: 'Open the full dividend & DRIP calculator',
    relatedLinks: [
      { label: 'Dividend FIRE Calculator', href: '/calculators/finance/dividend-fire' },
      { label: 'Stock Average Down & Break-even Calculator', href: '/calculators/finance/stock-average-calculator' },
      { label: 'Capital Gains Tax Calculator (2026)', href: '/calculators/finance/capital-gains-tax' },
      { label: 'Stock Compound Interest Calculator', href: '/calculators/finance/stock-compound-interest' },
      { label: 'All finance calculators', href: '/calculators/finance' },
    ],
  },
  ko: {
    metaTitle: '배당 재투자(DRIP) 계산기 — 배당금·포트폴리오 가치·배당수익률 추정',
    metaDescription:
      '미국 배당주·ETF용 무료 DRIP 계산기. 초기 투자금, 월 적립금, 배당수익률, 배당 성장률, 세율을 입력해 최대 50년의 포트폴리오 가치, 연도별 배당금, 원금 배당수익률(Yield on Cost)을 계산합니다.',
    h1: '미국 배당·DRIP 계산기',
    lede:
      '배당금을 다시 주식으로 사 모으면 포트폴리오가 어떻게 달라지는지 계산해 보세요. 초기 투자금, 월 적립금, 배당수익률, 연간 배당 성장률, 세율을 입력하면 연도별 포트폴리오 가치와 배당금, Yield on Cost를 보여 줍니다.',
    lede2:
      'DRIP 스위치를 끄면 같은 조건에서 배당금을 현금으로 받았을 때와 얼마나 차이가 나는지 바로 비교할 수 있습니다.',
    inputsTitle: '투자 조건',
    presetLabel: '종목 프리셋 불러오기',
    presetCustom: '직접 입력',
    presetNote:
      '프리셋은 실시간 시세가 아닌 참고용 수치이며, 모든 항목을 직접 수정할 수 있습니다.',
    initialLabel: '초기 투자금',
    initialHint: '오늘 한 번에 넣는 금액.',
    monthlyLabel: '월 적립금',
    monthlyHint: '매월 넣고, 연말 배당 기준 주식 수에 반영됩니다.',
    yieldLabel: '배당수익률 (%)',
    yieldHint: '현재 연간 배당금 ÷ 주가.',
    growthLabel: '배당 성장률 (%/연)',
    growthHint: '주당 배당금의 연간 성장률.',
    priceGrowthLabel: '주가 상승률 (%/연, 선택)',
    priceGrowthHint: '0으로 두면 순수 DRIP 효과만 봅니다. 장기 가정은 보통 2~4%.',
    yearsLabel: '투자 기간 (년)',
    yearsHint: '1~50년.',
    taxLabel: '배당 세율 (%)',
    taxHint: '미국 적격배당 기준 15%가 일반적입니다. 거주 국가 세율에 맞게 바꾸세요.',
    dripLabel: '배당 재투자 (DRIP)',
    dripOn: 'DRIP 켜짐',
    dripOff: 'DRIP 꺼짐',
    dripHint: '켜짐: 세후 배당으로 주식을 더 매수. 꺼짐: 배당을 현금으로 지급.',
    headlineLabel: '{years}년 후 포트폴리오 가치',
    finalValue: '포트폴리오 가치',
    totalInvested: '누적 투자금',
    totalGrossDividends: '누적 배당금 (세전)',
    totalNetDividends: '누적 배당금 (세후)',
    annualDividendNow: '마지막 해 연간 배당금',
    monthlyDividendNow: '마지막 해 월 배당금',
    yieldOnCostLabel: '원금 배당수익률 (마지막 해)',
    dripBonusValue: 'DRIP 보너스 — 추가 포트폴리오 가치',
    dripBonusDividends: 'DRIP로 늘어난 누적 배당금',
    noDripValue: 'DRIP 없을 때 포트폴리오 가치',
    dripBonusNote:
      'DRIP 보너스는 같은 수익률·성장률·적립금 조건에서 배당을 재투자했을 때와 현금으로 받았을 때의 차이입니다.',
    chartValueTitle: '연도별 포트폴리오 가치: DRIP vs DRIP 없음',
    chartDividendTitle: '연도별 세후 배당금',
    chartLegendDrip: 'DRIP 켜짐',
    chartLegendNoDrip: 'DRIP 꺼짐',
    chartLegendNetDividend: '세후 배당금',
    chartAria: '연도별 포트폴리오 가치와 배당금 막대 차트',
    tableTitle: '연도별 상세 표',
    tableCaption: '연도별 포트폴리오 가치, 배당금, 원금 배당수익률',
    colYear: '연도',
    colInvested: '누적 투자금',
    colValue: '포트폴리오 가치',
    colAnnualDividend: '배당금 (세후)',
    colYieldOnCost: '원금 배당수익률',
    colNoDripValue: 'DRIP 없음 가치',
    noteTitle: '계산 가정',
    noteBody:
      '배당은 연말 보유 주식 수 기준으로 1년에 한 번 지급되며, DRIP을 켜면 세후 배당금을 연말 주가로 재투자합니다. 적립금은 매월 납입되고 수수료·물가·환율·배당 삭감은 반영하지 않습니다. 원금 배당수익률은 세전 연간 배당금 ÷ 누적 투자금입니다.',
    howTitle: 'DRIP 계산 원리',
    howBody: [
      '매년 주당 배당금이 입력한 배당 성장률만큼 늘고, 보유한 모든 주식에 배당이 지급되며, 지급 때마다 세율을 뺍니다.',
      'DRIP을 켜면 세후 배당금이 현재 주가로 주식을 더 매수해 다음 해에는 더 많은 주식에서 배당을 받습니다. 이 눈덩이가 원금 배당수익률을 현재 배당수익률 위로 끌어올립니다.',
      '원금 배당수익률은 세전 연간 배당금을 지금까지 넣은 돈 전체로 나눈 값입니다. 3.7%에 매수한 주식도 배당이 계속 늘면 10년 뒤 7% 이상의 원금 배당수익률을 보일 수 있습니다.',
    ],
    formulaTitle: '계산 공식',
    formulaBody:
      'y년차 주당 배당금 = 현재 수익률 × 기초 주가 × (1 + 배당 성장률)^(y − 1)\n연간 배당금 = 보유 주식 수 × 주당 배당금\nDRIP 켜짐: 추가 주식 수 = 세후 배당금 ÷ 연말 주가\n원금 배당수익률 = 세전 연간 배당금 ÷ 누적 투자금\nDRIP 보너스 = DRIP 가치 − DRIP 없음 가치',
    tipsTitle: '결과를 읽는 팁',
    tips: [
      '원금 배당수익률은 그 뒤의 성장률이 받쳐 줄 때 의미가 있습니다. 3.7%에 매년 11% 성장하는 배당은 약 6년이면 6% 고정 배당을 앞지릅니다.',
      '커버드콜 ETF(JEPI, JEPQ)는 7~10%를 분배할 수 있지만 변동성과 옵션 수입에 따라 금액이 달라집니다. 채권 이자처럼 고정으로 가정하지 마세요.',
      '주가 상승률은 보수적으로 잡으세요. 0%로 두면 주가 상승 없이 DRIP만으로 만들어지는 효과를 볼 수 있습니다.',
      '세금을 빼놓지 마세요. 배당 세율 15%라면 재투자되는 배당 7달러 중 1달러가 세금으로 빠집니다.',
    ],
    faq: [
      {
        q: 'DRIP이란 무엇인가요?',
        a: '배당 재투자 제도(Dividend Reinvestment Plan)로, 받은 배당금으로 자동으로 주식을 더 매수합니다. 보통 수수료가 없으며 매번 배당이 나올수록 주식 수가 늘어 다음 배당이 커집니다.',
      },
      {
        q: '종목별 배당수익률·성장률은 실시간인가요?',
        a: '아닙니다. 실시간 시세가 아닌 참고용 근사치입니다. 배당수익률은 주가에 따라, 분배금은 운용에 따라 변하므로 운용사나 기업 투자자료 페이지에서 최신 수치를 확인하고 직접 입력하세요.',
      },
      {
        q: '배당에는 어떻게 세금이 붙나요?',
        a: '미국 납세자의 적격배당은 과세소득에 따라 0%, 15%, 20%로 과세되고, 단독 기준 MAGI 20만 달러(부부 25만 달러)를 넘으면 3.8% 순투자소득세가 더해집니다. 해외 투자자는 조세조약에 따라 보통 15% 미국 원천징수를 적용받고 거주 국가에서도 과세될 수 있으니 합산 세율을 세율 칸에 넣으세요.',
      },
      {
        q: '원금 배당수익률이 현재 배당수익률과 다른 이유는?',
        a: '현재 배당수익률은 오늘 주가와 배당금을 비교하고, 원금 배당수익률은 내가 산 가격과 지금까지 넣은 돈을 기준으로 합니다. 배당이 성장하면 주가가 그대로여도 원금 배당수익률은 올라갑니다.',
      },
      {
        q: '수수료·물가·배당 삭감도 반영되나요?',
        a: '아니요. 입력값만으로 계산한 깔끔한 추정치입니다. 실제 결과는 펀드 수수료와 양도세 등으로 더 낮을 수 있고, 배당은 보장되지 않습니다 — 불황기에는 많은 기업이 배당을 줄입니다.',
      },
    ],
    exampleTitle: '계산 예시: 초기 $10,000 + 매월 $500, 20년',
    exampleLede:
      '배당수익률 3.7%, 배당 성장률 연 11%, 주가 상승률 0%, 배당 세율 15%, DRIP 켜짐 기준입니다. 금액은 반올림했습니다.',
    assetsTitle: '인기 미국 배당주·ETF',
    assetsLede:
      '종목을 선택하면 참고 프리셋과 배당 수입 표, FAQ가 담긴 전용 DRIP 계산 페이지가 열립니다. 참고 수치는 근사치이며 직접 수정할 수 있습니다.',
    snapshotYield: '참고 배당수익률',
    snapshotGrowth: '참고 배당 성장률',
    yieldShort: '배당률',
    growthShort: '성장률',
    tickerMetaTitle: '{ticker} 배당 계산기 & DRIP 시뮬레이션 (2026)',
    tickerMetaDescription:
      '{ticker} 배당 수입을 DRIP으로 시뮬레이션하세요. 참고 배당수익률 {yield}%, 배당 성장률 {growth}% 프리셋에서 금액·기간을 바꿔 연도별 가치, 배당금, 원금 배당수익률을 확인할 수 있습니다.',
    tickerH1: '{ticker} 배당금 계산기 & DRIP 시뮬레이션',
    tickerLede:
      '{name} — {type}. 참고 배당수익률 {yield}%, 연간 배당 성장률 {growth}% 기준으로 $10,000을 투자하면 세전 연간 약 {annual10k}의 배당을 받습니다. 아래에서 투자금, 월 적립금, 성장률, 세율을 바꿔 내 조건으로 계산해 보세요.',
    tickerPresetNote:
      '실시간 시세가 아닌 참고용 프리셋입니다. 편의를 위해 불러왔으며 모든 항목을 수정할 수 있습니다.',
    snapshotTitle: '{ticker} 참고 스냅샷',
    snapshotName: '종목명',
    snapshotType: '유형',
    tickerIncomeTitle: '대표 투자금별 {ticker} 배당 수입 (참고 수익률 기준)',
    tickerIncomeLede:
      '참고 배당수익률 {yield}%와 배당 세율 15%를 가정한 세전·세후 수입입니다. 참고용입니다.',
    colInvestment: '투자금',
    colAnnualGross: '연간 배당금',
    colMonthlyGross: '월 배당금',
    colAnnualAfterTax: '세후 (15%)',
    tickerExampleTitle: '$10,000을 {ticker}에 10년 DRIP',
    tickerExampleLede:
      '참고 배당수익률 {yield}%, 배당 성장률 {growth}%, 배당 재투자, 세율 15%, 주가 상승 0% 가정입니다. 위 계산기에서 내 수치로 바꿔 보세요.',
    tickerFaq: [
      {
        q: '{ticker} 배당금은 얼마인가요?',
        a: '참고 배당수익률 {yield}% 기준으로 $10,000을 투자하면 세전 연간 약 {annual10k}, 월 약 {monthly10k}을 받습니다. 배당 세율 15%를 적용하면 세후 연간 약 {afterTax10k}입니다. 수익률은 실시간 시세가 아닌 참고 스냅샷입니다.',
      },
      {
        q: '{ticker}에 $10,000을 넣고 10년 DRIP하면 얼마가 되나요?',
        a: '배당수익률 {yield}%, 배당 성장률 {growth}%, 배당 재투자, 세율 15% 기준으로 10년 뒤 약 {v10}이 되고 10년차 배당금은 약 {d10}입니다. 원금 배당수익률은 {yoc10}입니다. 주가 상승과 배당 삭감은 없다고 가정했습니다.',
      },
      {
        q: '{ticker}는 배당 인컴용으로 좋은 종목인가요?',
        a: '이 페이지는 계산기이며 투자 자문이 아닙니다. {typeBlurb} 참고 성장률을 믿기 전에 배당 지급 이력, 배당성향, 펀드·회사 비용을 직접 확인하세요.',
      },
      {
        q: '{ticker} 배당에는 세금이 어떻게 붙나요?',
        a: '미국 적격배당은 과세소득에 따라 0%, 15%, 20%로 과세되고, 단독 20만 달러(부부 25만 달러) 초과 MAGI에는 3.8% NIIT가 더해집니다. 해외 투자자는 조세조약에 따라 보통 15% 미국 원천징수와 자국 세금을 함께 부담합니다. 세율 칸을 내 상황에 맞게 바꾸세요.',
      },
    ],
    tickerRelatedTitle: '같은 유형의 다른 {type} 페이지',
    tickerAllLink: '배당주·ETF 50종목 모두 보기',
    tickerBackLink: '전체 배당·DRIP 계산기 열기',
    relatedLinks: [
      { label: '배당 FIRE 계산기', href: '/calculators/finance/dividend-fire' },
      { label: '주식 물타기·본전 계산기', href: '/calculators/finance/stock-average-calculator' },
      { label: '미국 양도소득세 계산기 (2026)', href: '/calculators/finance/capital-gains-tax' },
      { label: '주식 복리 계산기', href: '/calculators/finance/stock-compound-interest' },
      { label: '금융 계산기 전체', href: '/calculators/finance' },
    ],
  },
  ja: {
    metaTitle: '配当再投資（DRIP）計算機 — 配当収入・評価額・利回りを試算',
    metaDescription:
      '米国株・ETF向けの無料DRIP計算機。初期投資額、毎月の積立額、配当利回り、配当成長率、税率を入力して、最大50年分の評価額・年間配当金・取得利回り（Yield on Cost）を試算します。',
    h1: '米国株 配当・DRIP計算機',
    lede:
      '配当金を再投資したら資産がどう変わるかを試算します。初期投資額、毎月の積立額、配当利回り、年間配当成長率、税率を入力すると、評価額と配当金、取得利回りを年ごとに表示します。',
    lede2:
      'DRIPをオフにすると、同じ条件で配当を現金で受け取った場合との差をすぐに比較できます。',
    inputsTitle: '投資条件',
    presetLabel: '銘柄プリセットを読み込む',
    presetCustom: '自分で入力',
    presetNote:
      'プリセットはリアルタイムの株価ではなく参考値です。すべての項目を直接編集できます。',
    initialLabel: '初期投資額',
    initialHint: '最初に一括で投じる金額。',
    monthlyLabel: '毎月の積立額',
    monthlyHint: '毎月追加し、年末時点の配当の対象株数に反映されます。',
    yieldLabel: '配当利回り（%）',
    yieldHint: '年間配当金 ÷ 株価。',
    growthLabel: '配当成長率（%/年）',
    growthHint: '1株あたり配当金の年間成長率。',
    priceGrowthLabel: '株価上昇率（%/年・任意）',
    priceGrowthHint: '0ならDRIPだけの効果を見ます。長期の想定は通常2〜4%。',
    yearsLabel: '投資期間（年）',
    yearsHint: '1〜50年。',
    taxLabel: '配当の税率（%）',
    taxHint: '米国の適格配当は15%が一般的。お住まいの国の税率に合わせて変更してください。',
    dripLabel: '配当再投資（DRIP）',
    dripOn: 'DRIPオン',
    dripOff: 'DRIPオフ',
    dripHint: 'オン：税引後の配当で追加購入。オフ：配当は現金で受け取り。',
    headlineLabel: '{years}年後の評価額',
    finalValue: '評価額',
    totalInvested: '累計投資額',
    totalGrossDividends: '累計配当金（税引前）',
    totalNetDividends: '累計配当金（税引後）',
    annualDividendNow: '最終年の年間配当金',
    monthlyDividendNow: '最終年の月間配当金',
    yieldOnCostLabel: '取得利回り（最終年）',
    dripBonusValue: 'DRIPボーナス — 評価額の上乗せ',
    dripBonusDividends: 'DRIPによる累計配当金の増加',
    noDripValue: 'DRIPなしの評価額',
    dripBonusNote:
      'DRIPボーナスは、同じ利回り・成長率・積立条件で配当を再投資した場合と現金で受け取った場合の差です。',
    chartValueTitle: '年ごとの評価額：DRIPあり vs なし',
    chartDividendTitle: '年ごとの税引後配当金',
    chartLegendDrip: 'DRIPあり',
    chartLegendNoDrip: 'DRIPなし',
    chartLegendNetDividend: '税引後配当金',
    chartAria: '年ごとの評価額と配当金の棒グラフ',
    tableTitle: '年ごとの明細',
    tableCaption: '年ごとの評価額・配当金・取得利回り',
    colYear: '年',
    colInvested: '累計投資額',
    colValue: '評価額',
    colAnnualDividend: '配当金（税引後）',
    colYieldOnCost: '取得利回り',
    colNoDripValue: 'DRIPなし評価額',
    noteTitle: '計算の前提',
    noteBody:
      '配当は年末時点の保有株数に対して年1回支払われ、DRIPオンの場合、税引後の配当金を年末の株価で再投資します。積立は毎月行い、手数料・インフレ・為替・減配は考慮しません。取得利回りは税引前の年間配当金 ÷ 累計投資額です。',
    howTitle: 'DRIP計算のしくみ',
    howBody: [
      '毎年、1株あたり配当金が入力した配当成長率だけ増え、保有するすべての株に配当が支払われ、支払いごとに税率が差し引かれます。',
      'DRIPをオンにすると、税引後の配当金が現在の株価で追加株を買うため、翌年はより多くの株で配当を受け取れます。この雪だるまが取得利回りを現在の利回りより押し上げます。',
      '取得利回りは、税引前の年間配当金をこれまでに投じた金額全体で割った値です。3.7%で買った株でも、配当が伸び続ければ10年後に7%を超えることがあります。',
    ],
    formulaTitle: '計算式',
    formulaBody:
      'y年目の1株あたり配当金 = 現在の利回り × 基準株価 × (1 + 配当成長率)^(y − 1)\n年間配当金 = 保有株数 × 1株あたり配当金\nDRIPオン：追加株数 = 税引後配当金 ÷ 年末株価\n取得利回り = 税引前年間配当金 ÷ 累計投資額\nDRIPボーナス = DRIPあり評価額 − DRIPなし評価額',
    tipsTitle: '結果の読み方',
    tips: [
      '取得利回りは、その背後の成長率があってこそ意味があります。3.7%で年11%成長する配当は、約6年で6%の固定配当を追い越します。',
      'カバードコールETF（JEPI、JEPQ）は7〜10%を分配できますが、相場の変動やオプション収入で金額が変わります。債券の利子のように固定で考えないでください。',
      '株価上昇率は控えめに。0%にすると株価上昇なしでDRIPだけが生む効果を見られます。',
      '税金を忘れずに。配当の税率が15%なら、再投資される7ドルのうち1ドルは税金に消えます。',
    ],
    faq: [
      {
        q: 'DRIPとは何ですか？',
        a: '配当再投資制度（Dividend Reinvestment Plan）のことで、受け取った配当金で自動的に株を追加購入します。通常は手数料無料で、配当のたびに保有株数が増えるため次の配当が大きくなります。',
      },
      {
        q: '銘柄ごとの利回り・成長率はリアルタイムですか？',
        a: 'いいえ。リアルタイムの株価ではなく参考の概算値です。利回りは株価で、分配金は運用状況で変わるため、運用会社や企業のIRページで最新の数値を確認し、直接入力してください。',
      },
      {
        q: '配当にはどのように課税されますか？',
        a: '米国の納税者では、適格配当が課税所得に応じて0%、15%、20%で課税され、単身でMAGI 20万ドル（夫婦25万ドル）を超えると3.8%の純投資所得税が加わります。海外投資家は租税条約により通常15%の米国源泉税が引かれ、居住国でも課税されることがあるので、合算税率を税率欄に入力してください。',
      },
      {
        q: '取得利回りが現在の利回りと違うのはなぜですか？',
        a: '現在の利回りは今日の株価と配当を比べ、取得利回りは買った価格とこれまでの投資額を基準にします。配当が成長すれば、株価が動かなくても取得利回りは上がります。',
      },
      {
        q: '手数料・インフレ・減配は含まれますか？',
        a: 'いいえ。入力値だけのシンプルな試算です。実際の結果はファンド手数料や譲渡税で下がりますし、配当は保証されません。不況時には多くの企業が減配します。',
      },
    ],
    exampleTitle: '計算例：初期 $10,000＋毎月 $500、20年',
    exampleLede:
      '配当利回り3.7%、配当成長率年11%、株価上昇率0%、配当税率15%、DRIPオンの場合です。金額は四捨五入しています。',
    assetsTitle: '人気の米国配当株・ETF',
    assetsLede:
      '銘柄を選ぶと、参考プリセット・配当収入表・FAQを備えた専用のDRIP計算ページが開きます。参考値は概算で、編集できます。',
    snapshotYield: '参考利回り',
    snapshotGrowth: '参考配当成長率',
    yieldShort: '利回り',
    growthShort: '成長率',
    tickerMetaTitle: '{ticker} 配当計算機＆DRIPシミュレーション（2026）',
    tickerMetaDescription:
      '{ticker}の配当収入をDRIPで試算。参考利回り {yield}%、配当成長率 {growth}% のプリセットから、金額や期間を変えて評価額・配当金・取得利回りを確認できます。',
    tickerH1: '{ticker} 配当計算機＆DRIPシミュレーション',
    tickerLede:
      '{name} — {type}。参考利回り {yield}%、年間配当成長率 {growth}% の場合、$10,000を投資すると税引前で年約 {annual10k} の配当が入ります。下の計算機で投資額・毎月の積立・成長率・税率を変えて試算してください。',
    tickerPresetNote:
      'リアルタイムの株価ではなく参考用のプリセットです。便宜上読み込んでおり、すべての項目を編集できます。',
    snapshotTitle: '{ticker} 参考スナップショット',
    snapshotName: '銘柄名',
    snapshotType: '種類',
    tickerIncomeTitle: '投資額別の {ticker} 配当収入（参考利回り）',
    tickerIncomeLede:
      '参考利回り {yield}%、配当税率15%を仮定した税引前・税引後の収入です。参考値です。',
    colInvestment: '投資額',
    colAnnualGross: '年間配当',
    colMonthlyGross: '月間配当',
    colAnnualAfterTax: '税引後（15%）',
    tickerExampleTitle: '$10,000を{ticker}に10年間DRIP',
    tickerExampleLede:
      '参考利回り {yield}%、配当成長率 {growth}%、配当再投資、税率15%、株価上昇0%の想定です。上の計算機で自分の数値に変えてください。',
    tickerFaq: [
      {
        q: '{ticker}の配当金はいくらですか？',
        a: '参考利回り {yield}% の場合、$10,000で税引前で年約 {annual10k}、月約 {monthly10k} を受け取れます。配当税率15%なら税引後で年約 {afterTax10k} です。利回りはリアルタイムの株価ではなく参考値です。',
      },
      {
        q: '{ticker}に$10,000を入れて10年DRIPするとどうなりますか？',
        a: '配当利回り {yield}%、配当成長率 {growth}%、配当再投資、税率15%で、10年後に約 {v10} になり、10年目の配当は約 {d10} です。取得利回りは {yoc10} です。株価上昇と減配はないものとします。',
      },
      {
        q: '{ticker}は配当インカムに向いていますか？',
        a: 'このページは計算機であり投資助言ではありません。{typeBlurb} 参考の成長率に頼る前に、配当の支払い履歴、配当性向、ファンド・企業の費用を確認してください。',
      },
      {
        q: '{ticker}の配当にはどう課税されますか？',
        a: '米国の適格配当は課税所得に応じて0%、15%、20%で課税され、単身20万ドル（夫婦25万ドル）超のMAGIには3.8%のNIITが加わります。海外投資家は租税条約により通常15%の米国源泉税に加え、自国の税もかかります。税率欄を自分の状況に合わせて変更してください。',
      },
    ],
    tickerRelatedTitle: '同じ種類の{type}ページ',
    tickerAllLink: '配当株・ETF 50銘柄をすべて見る',
    tickerBackLink: '配当・DRIP計算機の全体を開く',
    relatedLinks: [
      { label: '配当FIRE計算機', href: '/calculators/finance/dividend-fire' },
      { label: '株の買い増し・損益分岐点計算機', href: '/calculators/finance/stock-average-calculator' },
      { label: '米国キャピタルゲイン税計算機（2026）', href: '/calculators/finance/capital-gains-tax' },
      { label: '株式の複利計算機', href: '/calculators/finance/stock-compound-interest' },
      { label: '金融計算機の一覧', href: '/calculators/finance' },
    ],
  },
  es: {
    metaTitle: 'Calculadora de reinversión de dividendos (DRIP) — Proyecta ingresos y crecimiento',
    metaDescription:
      'Calculadora DRIP gratuita para acciones y ETF de dividendos de EE. UU. Ingresa inversión inicial, aporte mensual, rendimiento, crecimiento del dividendo y tasa de impuesto para proyectar valor, dividendos anuales y rendimiento sobre costo hasta 50 años.',
    h1: 'Calculadora de dividendos y DRIP de EE. UU.',
    lede:
      'Descubre en qué se convierte una cartera de dividendos cuando cada pago compra más acciones. Ingresa el monto inicial, el aporte mensual, el rendimiento por dividendo, el crecimiento anual del dividendo y la tasa de impuesto; la calculadora proyecta valor de la cartera, dividendos anuales y rendimiento sobre costo año a año.',
    lede2:
      'El interruptor DRIP muestra cuánto vale reinvertir: apágalo para comparar el mismo plan recibiendo los dividendos en efectivo.',
    inputsTitle: 'Tu plan',
    presetLabel: 'Cargar preset de un ticker',
    presetCustom: 'Números propios',
    presetNote:
      'Los presets son referencias aproximadas, no cotizaciones en tiempo real. Puedes editar todos los campos.',
    initialLabel: 'Inversión inicial',
    initialHint: 'Monto único con el que empiezas hoy.',
    monthlyLabel: 'Aporte mensual',
    monthlyHint: 'Se agrega cada mes, antes del dividendo de fin de año.',
    yieldLabel: 'Rendimiento por dividendo (%)',
    yieldHint: 'Dividendo anual actual dividido por el precio de la acción.',
    growthLabel: 'Crecimiento del dividendo (% / año)',
    growthHint: 'Crecimiento anual del dividendo por acción.',
    priceGrowthLabel: 'Crecimiento del precio (% / año, opcional)',
    priceGrowthHint: 'Deja 0 para ver solo el efecto del DRIP. 2–4% es un supuesto habitual a largo plazo.',
    yearsLabel: 'Periodo de inversión (años)',
    yearsHint: 'De 1 a 50 años.',
    taxLabel: 'Tasa de impuesto del dividendo (%)',
    taxHint: '15% es la tasa de dividendo cualificado de EE. UU. más habitual. Usa la de tu país si difiere.',
    dripLabel: 'Reinversión de dividendos (DRIP)',
    dripOn: 'DRIP activado',
    dripOff: 'DRIP desactivado',
    dripHint: 'Activado: los dividendos netos compran más acciones. Desactivado: se cobran en efectivo.',
    headlineLabel: 'Valor de la cartera tras {years} años',
    finalValue: 'Valor de la cartera',
    totalInvested: 'Total invertido',
    totalGrossDividends: 'Dividendos totales (brutos)',
    totalNetDividends: 'Dividendos totales (netos)',
    annualDividendNow: 'Dividendo anual del último año',
    monthlyDividendNow: 'Dividendo mensual del último año',
    yieldOnCostLabel: 'Rendimiento sobre costo (último año)',
    dripBonusValue: 'Bonus DRIP — valor extra de la cartera',
    dripBonusDividends: 'Dividendos extra de por vida por el DRIP',
    noDripValue: 'Valor de la cartera sin DRIP',
    dripBonusNote:
      'El bonus DRIP compara reinvertir los dividendos con cobrarlos en efectivo bajo el mismo rendimiento, crecimiento y aportes.',
    chartValueTitle: 'Valor de la cartera por año: con DRIP vs. sin DRIP',
    chartDividendTitle: 'Dividendos netos recibidos cada año',
    chartLegendDrip: 'Con DRIP',
    chartLegendNoDrip: 'Sin DRIP',
    chartLegendNetDividend: 'Dividendo neto',
    chartAria: 'Gráfico de barras del valor de la cartera y los dividendos anuales',
    tableTitle: 'Proyección año a año',
    tableCaption: 'Valor de la cartera, dividendos y rendimiento sobre costo de cada año',
    colYear: 'Año',
    colInvested: 'Invertido',
    colValue: 'Valor de la cartera',
    colAnnualDividend: 'Dividendo (neto)',
    colYieldOnCost: 'Rendimiento sobre costo',
    colNoDripValue: 'Valor sin DRIP',
    noteTitle: 'Supuestos',
    noteBody:
      'Los dividendos se pagan una vez al año sobre las acciones en posesión al cierre; con DRIP activado, el dividendo neto se reinvierte al precio de fin de año. Los aportes se agregan mensualmente. No se modelan comisiones, inflación, divisas ni recortes de dividendos. El rendimiento sobre costo es el dividendo bruto anual dividido por el dinero invertido hasta la fecha.',
    howTitle: 'Cómo funciona la proyección DRIP',
    howBody: [
      'Cada año el dividendo por acción crece según tu tasa de crecimiento. El dividendo se paga sobre todas las acciones que posees y la tasa de impuesto se descuenta en cada pago.',
      'Con DRIP activado, el dividendo neto compra más acciones al precio actual, de modo que el año siguiente el dividendo se paga sobre más acciones. Ese efecto bola de nieve hace subir el rendimiento sobre costo por encima del rendimiento actual.',
      'El rendimiento sobre costo es el dividendo bruto anual dividido por todo lo que has aportado. Una acción comprada con un rendimiento de 3.7% puede mostrar 7% o más una década después si el dividendo sigue creciendo.',
    ],
    formulaTitle: 'Fórmulas usadas',
    formulaBody:
      'Dividendo por acción en el año y = rendimiento actual × precio inicial × (1 + crecimiento del dividendo)^(y − 1)\nDividendo anual = acciones en posesión × dividendo por acción\nDRIP activado: acciones nuevas = dividendo neto ÷ precio de fin de año\nRendimiento sobre costo = dividendo bruto anual ÷ invertido acumulado\nBonus DRIP = valor con DRIP − valor sin DRIP',
    tipsTitle: 'Consejos para leer las cifras',
    tips: [
      'El rendimiento sobre costo vale lo que vale la tasa de crecimiento que lo respalda. Un rendimiento de 3.7% creciendo 11% al año supera a un 6% fijo en unos seis años.',
      'Los ETF de covered call (JEPI, JEPQ) pueden distribuir 7–10%, pero el pago varía con la volatilidad y los ingresos por opciones. No lo proyectes como un cupón de bono.',
      'Usa un supuesto de crecimiento del precio conservador. Con 0% ves el efecto puro del DRIP, sin ayuda de la subida de la acción.',
      'Los impuestos importan: con una tasa de 15%, cerca de uno de cada siete dólares reinvertidos se va en impuestos en lugar de comprar acciones.',
    ],
    faq: [
      {
        q: '¿Qué es el DRIP?',
        a: 'Un plan de reinversión de dividendos (Dividend Reinvestment Plan) usa automáticamente tu dividendo para comprar más acciones, normalmente sin comisión. Con el DRIP activado, cada pago aumenta el número de acciones y el siguiente dividendo es mayor.',
      },
      {
        q: '¿Los rendimientos y crecimientos de los tickers son en tiempo real?',
        a: 'No. Son referencias aproximadas, no precios en vivo. El rendimiento cambia con el precio de la acción y las distribuciones varían en el tiempo; consulta la gestora del fondo o la web de relación con inversores de la empresa y edita los campos con los datos actuales.',
      },
      {
        q: '¿Cómo se gravan los dividendos?',
        a: 'Para contribuyentes de EE. UU., los dividendos cualificados tributan al 0%, 15% o 20% según la renta imponible, más un 3.8% de impuesto neto sobre la inversión por encima de $200,000 (individual) o $250,000 (conjunta). Muchos inversores internacionales sufren una retención del 15% en EE. UU. por tratado y además el impuesto de su país. Usa el campo de tasa para modelar tu tasa combinada.',
      },
      {
        q: '¿Por qué el rendimiento sobre costo es distinto del rendimiento actual?',
        a: 'El rendimiento actual compara el dividendo con el precio de hoy. El rendimiento sobre costo lo compara con lo que pagaste y con todos tus aportes. A medida que el dividendo crece, el rendimiento sobre costo sube aunque la acción no se mueva.',
      },
      {
        q: '¿Incluye comisiones, inflación o recortes de dividendos?',
        a: 'No. Es una proyección limpia con tus datos. Los resultados reales serán menores tras comisiones e impuestos sobre ganancias, y los dividendos nunca están garantizados: muchas empresas los recortan en recesión.',
      },
    ],
    exampleTitle: 'Ejemplo: $10,000 más $500 al mes durante 20 años',
    exampleLede:
      'Rendimiento inicial de 3.7%, crecimiento anual del dividendo de 11%, crecimiento del precio de 0% y tasa de impuesto de 15%. DRIP activado. Cifras redondeadas.',
    assetsTitle: 'Acciones y ETF de dividendos populares en EE. UU.',
    assetsLede:
      'Elige cualquier ticker para abrir su página DRIP con preset de referencia, tabla de ingresos y preguntas frecuentes. Los valores de referencia son aproximados y editables.',
    snapshotYield: 'Rendimiento de referencia',
    snapshotGrowth: 'Crecimiento de referencia del dividendo',
    yieldShort: 'Rend.',
    growthShort: 'Crec.',
    tickerMetaTitle: 'Calculadora de dividendos {ticker} y proyección DRIP (2026)',
    tickerMetaDescription:
      'Proyecta los ingresos por dividendos de {ticker} con DRIP. Preset de referencia con rendimiento {yield}% y crecimiento {growth}%: cambia los datos y mira valor, dividendos y rendimiento sobre costo año a año.',
    tickerH1: 'Calculadora de dividendos {ticker} y proyección DRIP',
    tickerLede:
      '{name} — {type}. Con el rendimiento de referencia de {yield}% y un crecimiento anual del dividendo de {growth}%, $10,000 pagarían unos {annual10k} al año antes de impuestos. Cambia abajo la inversión, el aporte mensual, el crecimiento y la tasa de impuesto.',
    tickerPresetNote:
      'Son valores de referencia, no cotizaciones en tiempo real. Se cargan por comodidad y puedes editar todos los campos.',
    snapshotTitle: 'Instantánea de referencia de {ticker}',
    snapshotName: 'Nombre',
    snapshotType: 'Tipo',
    tickerIncomeTitle: 'Ingresos con posiciones habituales en {ticker} (rendimiento de referencia)',
    tickerIncomeLede:
      'Ingresos brutos y netos con el rendimiento de referencia de {yield}% y una tasa de impuesto del 15%. Solo referencia.',
    colInvestment: 'Inversión',
    colAnnualGross: 'Dividendo anual',
    colMonthlyGross: 'Dividendo mensual',
    colAnnualAfterTax: 'Tras 15% de impuesto',
    tickerExampleTitle: '$10,000 en {ticker} durante 10 años con DRIP',
    tickerExampleLede:
      'Con rendimiento de referencia {yield}%, crecimiento del dividendo {growth}%, reinversión, tasa de 15% y sin crecimiento del precio. Edita la calculadora de arriba con tus datos.',
    tickerFaq: [
      {
        q: '¿Cuánto paga {ticker} en dividendos?',
        a: 'Con el rendimiento de referencia de {yield}%, una posición de $10,000 pagaría unos {annual10k} al año antes de impuestos, o unos {monthly10k} al mes. Tras un 15% de impuesto quedarían unos {afterTax10k} al año. El rendimiento es una referencia, no una cotización en vivo.',
      },
      {
        q: '¿En cuánto crecerían $10,000 en {ticker} con DRIP en 10 años?',
        a: 'Con rendimiento inicial {yield}%, crecimiento anual del dividendo {growth}%, reinversión y tasa del 15%, una posición de $10,000 crece hasta unos {v10} en 10 años y paga unos {d10} de dividendos en el año 10, un rendimiento sobre costo de {yoc10}. Supone sin crecimiento del precio y sin recortes.',
      },
      {
        q: '¿Es {ticker} buena inversión de dividendos?',
        a: 'Esta página es una calculadora, no asesoramiento. {typeBlurb} Revisa el historial de pagos, el payout y los costes del fondo o la empresa antes de confiar en el crecimiento de referencia.',
      },
      {
        q: '¿Cómo tributa el dividendo de {ticker}?',
        a: 'Los dividendos cualificados de EE. UU. tributan al 0%, 15% o 20% según la renta imponible, más el NIIT del 3.8% por encima de $200,000 (individual) o $250,000 (conjunta). Los inversores internacionales suelen sufrir una retención estadounidense del 15% por tratado más el impuesto de su país. Ajusta la tasa a tu situación.',
      },
    ],
    tickerRelatedTitle: 'Otras páginas de tipo {type}',
    tickerAllLink: 'Ver las 50 acciones y ETF de dividendos',
    tickerBackLink: 'Abrir la calculadora completa de dividendos y DRIP',
    relatedLinks: [
      { label: 'Calculadora FIRE de dividendos', href: '/calculators/finance/dividend-fire' },
      { label: 'Calculadora de promedio a la baja y punto de equilibrio', href: '/calculators/finance/stock-average-calculator' },
      { label: 'Calculadora de impuesto sobre ganancias de capital (2026)', href: '/calculators/finance/capital-gains-tax' },
      { label: 'Calculadora de interés compuesto en bolsa', href: '/calculators/finance/stock-compound-interest' },
      { label: 'Todas las calculadoras de finanzas', href: '/calculators/finance' },
    ],
  },
};
