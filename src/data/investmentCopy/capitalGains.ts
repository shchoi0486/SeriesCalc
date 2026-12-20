import type { FaqItem, LocalizedLinkItem, StockLocale } from './common';

export interface ToolCopy {
  slug: string;
  name: string;
  badge?: string;
  bestFor: string;
  features: string[];
}

export interface CapitalGainsCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  lede2: string;
  inputsTitle: string;
  saleLabel: string;
  saleHint: string;
  basisLabel: string;
  basisHint: string;
  holdingLabel: string;
  shortLabel: string;
  shortHint: string;
  longLabel: string;
  longHint: string;
  filingLabel: string;
  filingSingle: string;
  filingJoint: string;
  filingHead: string;
  incomeLabel: string;
  incomeHint: string;
  stateLabel: string;
  stateHint: string;
  headlineLabel: string;
  lossHeadline: string;
  netProceedsLabel: string;
  costBasisLabel: string;
  gainLabel: string;
  federalTaxLabel: string;
  niitLabel: string;
  stateTaxLabel: string;
  totalTaxLabel: string;
  netProfitLabel: string;
  effectiveRateLabel: string;
  ltcgAt0Label: string;
  ltcgAt15Label: string;
  ltcgAt20Label: string;
  shortRateNote: string;
  niitZeroNote: string;
  stateNoTaxNote: string;
  lossNote: string;
  compareTitle: string;
  compareShortLabel: string;
  compareLongLabel: string;
  compareSaveShort: string;
  compareSaveLong: string;
  compareHint: string;
  bracketsTitle: string;
  bracketsCaption: string;
  colStatus: string;
  colZero: string;
  colFifteen: string;
  colTwenty: string;
  niitTitle: string;
  niitBody: string;
  exampleTitle: string;
  exampleLede: string;
  howTitle: string;
  howBody: string[];
  formulaTitle: string;
  formulaBody: string;
  tipsTitle: string;
  tips: string[];
  faq: FaqItem[];
  toolsHeading: string;
  toolsIntro: string;
  toolsSponsored: string;
  toolsCta: string;
  toolsNote: string;
  tools: ToolCopy[];
  noteTitle: string;
  noteBody: string;
  relatedLinks: LocalizedLinkItem[];
  faqTitle: string;
}

export const CAPITAL_GAINS_COPY: Record<StockLocale, CapitalGainsCopy> = {
  en: {
    metaTitle: 'Capital Gains Tax Calculator 2026 — Short-Term, Long-Term, NIIT & State Tax',
    metaDescription:
      'Free 2026 US capital gains tax calculator. Enter sale price, cost basis, holding period, taxable income, filing status and state to see federal short-term or long-term tax (0/15/20%), the 3.8% NIIT and your state tax estimate.',
    h1: 'US Capital Gains Tax Calculator (2026)',
    lede:
      'Selling an investment is a tax event. Enter what you sold for, what you paid, how long you held it, your other taxable income and your state to see the 2026 federal tax — ordinary rates for short-term gains or 0%, 15% or 20% for long-term gains — plus the 3.8% NIIT and an estimate of state tax.',
    lede2:
      'Built on IRS Rev. Proc. 2025-32: 2026 long-term brackets, ordinary brackets and the standard deduction, with state brackets as of January 1, 2026.',
    inputsTitle: 'Your sale',
    saleLabel: 'Sale price (total proceeds)',
    saleHint: 'Shares sold × sale price per share. Example: 100 shares × $250 = $25,000.',
    basisLabel: 'Purchase price / cost basis (total)',
    basisHint: 'What you paid for those shares, including reinvested dividends if tracked.',
    holdingLabel: 'Holding period',
    shortLabel: '1 year or less (short-term)',
    shortHint: 'Taxed as ordinary income at your federal bracket.',
    longLabel: 'More than 1 year (long-term)',
    longHint: 'Taxed at 0%, 15% or 20% on top of your ordinary income.',
    filingLabel: 'Filing status',
    filingSingle: 'Single',
    filingJoint: 'Married filing jointly',
    filingHead: 'Head of household',
    incomeLabel: 'Other taxable income (after deductions)',
    incomeHint: 'Your taxable income for 2026 excluding this sale. It fills the brackets the gain stacks on.',
    stateLabel: 'State',
    stateHint: 'State income tax is estimated from the same 2026 brackets used by the 1099 calculator.',
    headlineLabel: 'Estimated tax on your gain',
    lossHeadline: 'Capital loss — no federal tax on this sale',
    netProceedsLabel: 'Sale proceeds',
    costBasisLabel: 'Cost basis',
    gainLabel: 'Capital gain',
    federalTaxLabel: 'Federal capital gains tax',
    niitLabel: 'Net investment income tax (3.8%)',
    stateTaxLabel: 'State tax (estimate)',
    totalTaxLabel: 'Total estimated tax',
    netProfitLabel: 'Profit after tax',
    effectiveRateLabel: 'Effective tax rate on the gain',
    ltcgAt0Label: 'Long-term portion taxed at 0%',
    ltcgAt15Label: 'Long-term portion taxed at 15%',
    ltcgAt20Label: 'Long-term portion taxed at 20%',
    shortRateNote: 'Short-term gain taxed as ordinary income at a {rate}% marginal federal rate.',
    niitZeroNote: 'Estimated MAGI stays below the NIIT threshold, so the 3.8% surtax does not apply.',
    stateNoTaxNote: '{state} has no individual income tax, so no state tax is added.',
    lossNote:
      'A capital loss is not taxed. Net capital losses can offset up to $3,000 of ordinary income per year and the rest carries forward.',
    compareTitle: 'Short-term vs. long-term on the same gain',
    compareShortLabel: 'If held 1 year or less',
    compareLongLabel: 'If held more than 1 year',
    compareSaveShort: 'Holding past one year saves {amount}',
    compareSaveLong: 'Long-term rates are already the cheaper option here',
    compareHint:
      'Same gain, same income and state; only the federal rate treatment changes. The NIIT is identical either way.',
    bracketsTitle: '2026 long-term capital gains brackets',
    bracketsCaption: 'Taxable income including the gain. Long-term gains stack on top of ordinary income.',
    colStatus: 'Filing status',
    colZero: '0% up to',
    colFifteen: '15% up to',
    colTwenty: '20% above',
    niitTitle: 'The 3.8% net investment income tax (NIIT)',
    niitBody:
      'The NIIT adds 3.8% on the smaller of your net investment income (including this gain) or the amount your modified AGI exceeds $200,000 (single or head of household) or $250,000 (married filing jointly). It applies to short-term and long-term gains alike. Those thresholds are fixed by law and are not indexed for inflation.',
    exampleTitle: 'Worked example: $15,000 gain, single filer in California',
    exampleLede:
      'Bought for $10,000, sold for $25,000, with $110,000 of other taxable income. Both holding periods shown below.',
    howTitle: 'How capital gains are taxed in 2026',
    howBody: [
      'Short-term gains come from assets held one year or less. They are added to your ordinary taxable income and taxed at your regular federal brackets — 10% up to 37%.',
      'Long-term gains come from assets held more than one year. They stack on top of your ordinary income and fall into three bands: 0%, 15% and 20%. Only the part of the gain that lands above your top ordinary-dollar level is tested against those thresholds.',
      'The 3.8% NIIT is a surtax on investment income for higher earners: it applies to the smaller of your net investment income or MAGI above $200,000 (single / head of household) or $250,000 (joint).',
      'Most states tax capital gains as ordinary income; this estimate adds the incremental state tax from your existing state taxable income. Nine states have no income tax, and special state rules (such as Washington’s excise tax on large gains) are not included.',
    ],
    formulaTitle: 'Formulas used',
    formulaBody:
      'Capital gain = sale proceeds − cost basis\nShort-term federal tax = Tax(ordinary income + gain) − Tax(ordinary income)\nLong-term federal tax = 0% × gain in 0% band + 15% × gain in 15% band + 20% × gain above\nNIIT = 3.8% × min(gain, MAGI − threshold)\nTotal = federal tax + NIIT + incremental state tax',
    tipsTitle: 'Ways to keep more of the gain',
    tips: [
      'Hold more than one year. Moving a gain from the 24%–37% ordinary brackets to 15% (or 0%) is the biggest lever most investors have.',
      'Long-term gains stack on top of ordinary income. In 2026 a single filer pays 0% on gains that fit below $49,450 of taxable income (including the gain), and a joint filer below $98,900.',
      'Harvest losses deliberately: capital losses offset gains first and up to $3,000 of ordinary income per year, with the rest carried forward.',
      'Check state rules before you sell. Some states have their own capital gains rates, Washington levies an excise tax on large gains, and nine states add nothing.',
    ],
    faq: [
      {
        q: 'How much tax do I pay on a $15,000 long-term gain?',
        a: 'It depends on your other income. With $110,000 of ordinary taxable income in 2026, a single filer is already above the 0% band, so the whole $15,000 is taxed at 15% — about $2,250 federal — plus NIIT only if MAGI exceeds $200,000, plus state tax. In California with no NIIT that is roughly $3,600 in total. Use the calculator above for your exact numbers.',
      },
      {
        q: 'What is the difference between short-term and long-term capital gains?',
        a: 'Short-term means the asset was held for one year or less; the gain is taxed at ordinary income rates up to 37%. Long-term means more than one year; the gain is taxed at 0%, 15% or 20% depending on your taxable income. The difference can easily be 10–20 percentage points.',
      },
      {
        q: 'Does the 3.8% NIIT apply to my sale?',
        a: 'The NIIT applies if your modified AGI exceeds $200,000 (single or head of household) or $250,000 (married filing jointly). It is 3.8% of the smaller of your net investment income — including this gain — or the excess over the threshold. The calculator estimates MAGI from your other taxable income plus the standard deduction and the gain.',
      },
      {
        q: 'How does the 0% capital gains bracket work in 2026?',
        a: 'For 2026 the 0% band runs up to $49,450 of taxable income for single filers, $98,900 for married filing jointly and $66,200 for head of household — including the gain. Long-term gains sit on top of ordinary income, so only the portion below the top of the band is tax-free. Above the band, gains are taxed at 15% up to $545,500 / $613,700 / $579,600 and 20% above that.',
      },
      {
        q: 'Do states tax capital gains?',
        a: 'Most states with an income tax tax capital gains like ordinary income. This calculator estimates the extra state tax using your state’s 2026 brackets and standard deduction, starting from federal AGI less the state deduction. Local city taxes and special regimes such as Washington’s 7% capital gains excise tax are not included.',
      },
      {
        q: 'Can I deduct a capital loss?',
        a: 'Yes. Capital losses first offset capital gains. Up to $3,000 of remaining net loss ($1,500 if married filing separately) can be deducted against ordinary income each year and any unused loss carries forward. This calculator shows a loss as $0 tax and does not compute the deduction.',
      },
    ],
    toolsHeading: 'Software that handles capital gains on your return',
    toolsIntro:
      'If this gain means a Schedule D and Form 8949, the arithmetic is easy to get wrong — especially with multiple lots. These tools import brokerage data and compute the gain for you.',
    toolsSponsored: 'Sponsored',
    toolsCta: 'Check current pricing →',
    toolsNote:
      'SeriesCalc may earn a commission if you sign up through these links; the price you pay does not change. Prices and features are set by each provider — confirm on the provider’s site before filing.',
    tools: [
      {
        slug: 'freetaxusa',
        name: 'FreeTaxUSA',
        badge: 'Best value',
        bestFor: 'Lowest cost for a straightforward capital gains return',
        features: [
          'Free federal filing, including Schedule D and Form 8949',
          'Imports brokerage gains and handles multiple lots',
          'State return costs extra and is filed in the same session',
        ],
      },
      {
        slug: 'turbotax',
        name: 'TurboTax',
        bestFor: 'Hand-holding through cost basis, wash sales and NIIT',
        features: [
          'Imports 1099-B data from major brokers',
          'Walks through adjustments and wash-sale rules',
          'Calculates the 3.8% NIIT on the return',
        ],
      },
      {
        slug: 'taxslayer',
        name: 'TaxSlayer',
        bestFor: 'Mid-priced guided filing with investment support',
        features: [
          'Capital gains and loss carryover handling',
          'Prior-year import and refund tracking',
          'Phone and chat support on paid tiers',
        ],
      },
      {
        slug: 'quickbooks',
        name: 'QuickBooks Solopreneur',
        bestFor: 'Tracking business income alongside investment gains',
        features: [
          'Separates business and personal spending automatically',
          'Year-round bookkeeping that feeds your tax return',
          'Not a tax filer — it feeds numbers into the software above',
        ],
      },
    ],
    noteTitle: 'How this estimate is made',
    noteBody:
      'Figures use 2026 federal law: IRS Rev. Proc. 2025-32 brackets, the 2026 standard deduction ($16,100 single / $32,200 joint / $24,150 head of household), the §1(h) 0% band ($49,450 / $98,900 / $66,200) and 15% cap ($545,500 / $613,700 / $579,600), and the 3.8% NIIT above $200,000 / $250,000. State tax uses each state’s 2026 brackets and standard deduction starting from federal AGI and assumes the standard deduction. Not included: collectibles (28%) and unrecaptured §1250 gain (25%), itemized deductions, local city taxes, loss carryovers, wash-sale basis adjustments, or state-specific capital gains surtaxes such as Washington’s excise tax. It is an estimate for planning — not tax advice.',
    relatedLinks: [
      { label: '1099 Tax Calculator (2026)', href: '/calculators/finance/1099-tax-calculator' },
      { label: 'RSU & Equity Tax Calculator', href: '/calculators/finance/rsu-tax' },
      { label: 'Dividend & DRIP Calculator', href: '/calculators/finance/dividend-calculator' },
      { label: '401(k) & Roth IRA Calculator', href: '/calculators/finance/401k' },
      { label: 'All finance calculators', href: '/calculators/finance' },
    ],
    faqTitle: 'Frequently asked questions',
  },
  ko: {
    metaTitle: '미국 주식 양도소득세 계산기 2026 — 단기·장기·NIIT·주세',
    metaDescription:
      '무료 2026 미국 양도소득세 계산기. 매도가, 취득가, 보유 기간, 과세표준 소득, 신고 유형, 주를 선택하면 연방 단기(일반세율)·장기(0/15/20%) 세금과 3.8% NIIT, 주세 추정액을 계산합니다.',
    h1: '미국 주식 양도소득세 계산기 (2026)',
    lede:
      '투자 상품을 팔면 세금이 붙습니다. 매도 금액, 취득가, 보유 기간, 다른 과세소득, 주를 입력하면 2026년 연방세 — 단기 이익은 일반소득세율, 장기 이익은 0%·15%·20% — 와 3.8% 순투자소득세(NIIT), 주세 추정액까지 한 번에 보여 줍니다.',
    lede2:
      'IRS Rev. Proc. 2025-32의 2026년 장기 양도소득 구간과 일반소득 구간·표준공제를 사용하고, 주세는 2026년 1월 1일 기준 주별 구간(1099 계산기와 동일)으로 추정합니다.',
    inputsTitle: '매도 정보',
    saleLabel: '매도가 (총 매도 금액)',
    saleHint: '매도 주식 수 × 주당 매도가. 예: 100주 × $250 = $25,000.',
    basisLabel: '매수가 / 취득가 (총액)',
    basisHint: '그 주식을 사기 위해 낸 금액. 배당 재투자분을 추적했다면 함께 포함하세요.',
    holdingLabel: '보유 기간',
    shortLabel: '1년 이하 (단기)',
    shortHint: '연방 일반소득세율 구간으로 과세됩니다.',
    longLabel: '1년 초과 (장기)',
    longHint: '일반소득 위에 0%, 15%, 20%로 과세됩니다.',
    filingLabel: '신고 유형',
    filingSingle: 'Single (미혼 단독)',
    filingJoint: 'Married filing jointly (부부 공동)',
    filingHead: 'Head of household (가구주)',
    incomeLabel: '기타 과세표준 소득 (공제 후)',
    incomeHint: '이번 매도 이익을 제외한 2026년 과세표준 소득. 양도차익이 얹히는 세율 구간을 결정합니다.',
    stateLabel: '주 (State)',
    stateHint: '주세는 1099 계산기와 같은 2026년 주별 구간으로 추정합니다.',
    headlineLabel: '이번 매도 이익에 대한 예상 세금',
    lossHeadline: '양도손실 — 이번 매도에는 세금이 없습니다',
    netProceedsLabel: '매도 금액',
    costBasisLabel: '취득가',
    gainLabel: '양도차익',
    federalTaxLabel: '연방 양도소득세',
    niitLabel: '순투자소득세 (3.8%)',
    stateTaxLabel: '주세 (추정)',
    totalTaxLabel: '총 예상 세금',
    netProfitLabel: '세후 순이익',
    effectiveRateLabel: '양도차익 대비 실효세율',
    ltcgAt0Label: '0% 구간 장기 양도차익',
    ltcgAt15Label: '15% 구간 장기 양도차익',
    ltcgAt20Label: '20% 구간 장기 양도차익',
    shortRateNote: '단기 양도차익은 연방 한계세율 {rate}%의 일반소득으로 과세됩니다.',
    niitZeroNote: '추정 MAGI가 NIIT 기준액보다 낮아 3.8% 추가세는 적용되지 않습니다.',
    stateNoTaxNote: '{state}은(는) 개인소득세가 없어 주세를 더하지 않습니다.',
    lossNote:
      '양도손실에는 세금이 없습니다. 순자본손실은 연 최대 $3,000까지 일반소득에서 공제되고 나머지는 이월됩니다.',
    compareTitle: '같은 차익을 단기 vs 장기로 팔면',
    compareShortLabel: '1년 이하 보유 시',
    compareLongLabel: '1년 초과 보유 시',
    compareSaveShort: '1년 넘겨 보유하면 {amount} 절약',
    compareSaveLong: '이 경우에는 장기 보유가 이미 유리합니다',
    compareHint:
      '같은 차익, 같은 소득·주 조건에서 연방 세율 처리만 바꿔 비교합니다. NIIT는 양쪽 동일합니다.',
    bracketsTitle: '2026년 장기 양도소득세 구간',
    bracketsCaption: '차익을 포함한 과세표준 소득 기준. 장기 양도차익은 일반소득 위에 얹힙니다.',
    colStatus: '신고 유형',
    colZero: '0% 상한',
    colFifteen: '15% 상한',
    colTwenty: '20% 구간',
    niitTitle: '3.8% 순투자소득세 (NIIT)',
    niitBody:
      'NIIT는 순투자소득(이번 양도차익 포함)과 수정 AGI가 기준액을 초과한 금액 중 작은 쪽에 3.8%를 부과합니다. 기준액은 Single·Head of household $200,000, Married filing jointly $250,000이며 물가연동되지 않습니다. 단기·장기 양도차익 모두에 적용됩니다.',
    exampleTitle: '계산 예시: 차익 $15,000, 캘리포니아 거주 Single',
    exampleLede:
      '취득가 $10,000, 매도가 $25,000, 기타 과세표준 소득 $110,000. 아래에 단기·장기 두 경우를 모두 계산했습니다.',
    howTitle: '2026년 양도소득세는 이렇게 붙습니다',
    howBody: [
      '단기 양도차익은 보유 기간 1년 이하인 자산에서 나옵니다. 일반 과세소득에 합산되어 연방 일반세율(10%~37%)로 과세됩니다.',
      '장기 양도차익은 1년을 넘겨 보유한 자산에서 나옵니다. 일반소득 위에 얹혀 0%, 15%, 20% 세 구간에 들어갑니다. 일반소득이 채운 지점부터 차익이 차지하는 부분만 각 구간 기준으로 판정합니다.',
      '3.8% NIIT는 고소득 투자소득에 붙는 추가세로, 순투자소득과 MAGI−기준액($200,000 Single·가구주 / $250,000 부부 공동) 중 작은 금액에 3.8%를 적용합니다.',
      '대부분의 주는 양도차익을 일반소득처럼 과세합니다. 이 계산기는 기존 주 과세소득에 차익을 더한 뒤 늘어나는 주세만 추정합니다. 소득세가 없는 주 9곳과 워싱턴주의 대규모 차익 소비세 같은 특례는 반영하지 않았습니다.',
    ],
    formulaTitle: '계산 공식',
    formulaBody:
      '양도차익 = 매도 금액 − 취득가\n단기 연방세 = Tax(일반소득 + 차익) − Tax(일반소득)\n장기 연방세 = 0% × 0% 구간 차익 + 15% × 15% 구간 차익 + 20% × 20% 구간 차익\nNIIT = 3.8% × min(차익, MAGI − 기준액)\n총세금 = 연방세 + NIIT + 주세 증가분',
    tipsTitle: '세금을 줄이는 방법',
    tips: [
      '1년을 넘겨 보유하세요. 24~37% 일반세율 구간에서 15%(또는 0%)로 넘어가는 것이 투자자에게 가장 큰 절세 수단입니다.',
      '장기 차익은 일반소득 위에 얹힙니다. 2026년 Single은 과세표준(차익 포함) $49,450 이하 구간, 부부 공동은 $98,900 이하 구간의 차익이 0%입니다.',
      '손실 수확을 계획하세요. 자본손실은 먼저 차익을 상계하고 연 최대 $3,000까지 일반소득에서 공제되며 나머지는 이월됩니다.',
      '팔기 전에 주 규정을 확인하세요. 주별 양도세율, 워싱턴주의 대규모 차익 소비세, 소득세 없는 주 9곳을 구분해야 합니다.',
    ],
    faq: [
      {
        q: '장기 차익 $15,000에는 세금이 얼마인가요?',
        a: '다른 소득에 따라 달라집니다. 2026년 과세표준 소득 $110,000인 Single은 이미 0% 구간을 지나 있어 $15,000 전액이 15% — 연방 약 $2,250 — 로 과세되고, MAGI가 $200,000을 넘을 때만 NIIT가 붙으며, 여기에 주세가 더해집니다. NIIT가 없는 캘리포니아 기준 총액은 약 $3,600입니다. 위 계산기에서 내 수치로 확인하세요.',
      },
      {
        q: '단기와 장기 양도소득의 차이는?',
        a: '단기는 1년 이하 보유로 일반소득세율(최대 37%)이 적용됩니다. 장기는 1년 초과 보유로 과세소득에 따라 0%, 15%, 20%가 적용됩니다. 차이는 쉽게 10~20%포인트가 납니다.',
      },
      {
        q: '3.8% NIIT가 내 매도에 적용되나요?',
        a: '수정 AGI가 $200,000(Single·가구주) 또는 $250,000(부부 공동)을 넘으면 적용됩니다. 순투자소득(이번 차익 포함)과 기준 초과액 중 작은 금액의 3.8%입니다. 계산기는 기타 과세표준 소득 + 표준공제 + 차익으로 MAGI를 추정합니다.',
      },
      {
        q: '2026년 0% 양도소득세 구간은 어떻게 적용되나요?',
        a: '2026년 0% 구간은 과세표준 소득(차익 포함) 기준 Single $49,450, 부부 공동 $98,900, 가구주 $66,200까지입니다. 장기 차익이 일반소득 위에 얹히므로 0% 구간 상한 아래에 들어가는 부분만 비과세입니다.',
      },
      {
        q: '주에서도 양도소득에 세금을 매기나요?',
        a: '소득세가 있는 대부분의 주는 양도차익을 일반소득처럼 과세합니다. 이 계산기는 연방 AGI에서 주 공제를 뺀 금액에 2026년 주별 구간을 적용해 늘어나는 주세를 추정합니다. 지역 도시세와 워싱턴주의 7% 양도소득 소비세 등 특례는 제외했습니다.',
      },
      {
        q: '양도손실도 공제되나요?',
        a: '네. 자본손실은 먼저 자본차익과 상계하고, 남은 순손실은 연 최대 $3,000(부부 별도 신고 $1,500)까지 일반소득에서 공제되며 초과분은 이월됩니다. 이 계산기는 손실을 세금 $0으로 표시하고 공제액은 계산하지 않습니다.',
      },
    ],
    toolsHeading: '양도소득 신고를 도와주는 세무 소프트웨어',
    toolsIntro:
      '이번 차익이 Schedule D와 Form 8949로 이어진다면, 특히 여러 매수 건이 섞였을 때 계산 실수가 나기 쉽습니다. 아래 도구들은 증권사 데이터를 불러와 차익을 자동으로 계산합니다.',
    toolsSponsored: '제휴',
    toolsCta: '최신 가격 보기 →',
    toolsNote:
      '이 링크를 통해 가입하면 SeriesCalc가 수수료를 받을 수 있으며, 고객이 내는 가격은 달라지지 않습니다. 가격·기능은 각 업체가 정하므로 신고 전에 업체 사이트에서 확인하세요.',
    tools: [
      {
        slug: 'freetaxusa',
        name: 'FreeTaxUSA',
        badge: '가성비',
        bestFor: '단순한 양도소득 신고를 가장 저렴하게',
        features: [
          '연방 신고 무료, Schedule D·Form 8949 포함',
          '증권사 양도 내역을 불러와 여러 매수 건 처리',
          '주 신고는 추가 비용, 같은 세션에서 제출',
        ],
      },
      {
        slug: 'turbotax',
        name: 'TurboTax',
        bestFor: '취득가·워시세일·NIIT까지 안내받고 싶을 때',
        features: [
          '주요 증권사 1099-B 데이터 불러오기',
          '조정 항목과 워시세일 규칙 안내',
          '신고서에서 3.8% NIIT 자동 계산',
        ],
      },
      {
        slug: 'taxslayer',
        name: 'TaxSlayer',
        bestFor: '투자 신고를 지원하는 중간 가격 안내형',
        features: [
          '양도차익·손실 이월 처리',
          '전년도 불러오기와 환급 추적',
          '유료 요금제 전화·채팅 지원',
        ],
      },
      {
        slug: 'quickbooks',
        name: 'QuickBooks Solopreneur',
        bestFor: '사업소득과 투자 손익을 함께 관리',
        features: [
          '사업·개인 지출 자동 분리',
          '연중 장부 정리로 세금 신고에 연결',
          '신고 프로그램은 아니며 위 소프트웨어에 수치를 전달',
        ],
      },
    ],
    noteTitle: '계산 기준',
    noteBody:
      '2026년 연방법(IRS Rev. Proc. 2025-32)의 세율 구간과 표준공제($16,100 Single / $32,200 부부 공동 / $24,150 가구주), §1(h) 0% 상한($49,450 / $98,900 / $66,200)과 15% 상한($545,500 / $613,700 / $579,600), $200,000·$250,000 초과 MAGI의 3.8% NIIT를 사용합니다. 주세는 연방 AGI에서 각 주의 2026년 표준공제·면세를 뺀 금액에 주별 구간을 적용하고 표준공제를 가정합니다. 수집품(28%)·§1250 환원(25%), 항목별 공제, 지역 도시세, 손실 이월, 워시세일 취득가 조정, 워싱턴주 소비세 같은 주별 특례는 포함하지 않습니다. 계획용 추정이며 세무 자문이 아닙니다.',
    relatedLinks: [
      { label: '1099 세금 계산기 (2026)', href: '/calculators/finance/1099-tax-calculator' },
      { label: 'RSU / 주식 보상 세금 계산기', href: '/calculators/finance/rsu-tax' },
      { label: '배당·DRIP 계산기', href: '/calculators/finance/dividend-calculator' },
      { label: '401(k) / Roth IRA 계산기', href: '/calculators/finance/401k' },
      { label: '금융 계산기 전체', href: '/calculators/finance' },
    ],
    faqTitle: '자주 묻는 질문',
  },
  ja: {
    metaTitle: '米国キャピタルゲイン税計算機 2026 — 短期・長期・NIIT・州税',
    metaDescription:
      '無料の2026年米国キャピタルゲイン税計算機。売却価格、取得価額、保有期間、課税所得、申告区分、州を入力すると、連邦の短期（普通所得税率）・長期（0/15/20%）税、3.8%のNIIT、州税の概算を計算します。',
    h1: '米国株式 キャピタルゲイン税計算機（2026）',
    lede:
      '投資を売却すると課税の対象になります。売却額、取得額、保有期間、他の課税所得、州を入力すると、2026年の連邦税 — 短期なら普通所得税率、長期なら0%、15%、20% — に加えて3.8%の純投資所得税（NIIT）と州税の概算を表示します。',
    lede2:
      'IRS Rev. Proc. 2025-32 に基づく2026年の長期キャピタルゲイン区分・普通所得区分・標準控除と、2026年1月1日時点の州別区分（1099計算機と同じ）を使っています。',
    inputsTitle: '売却の内容',
    saleLabel: '売却価格（売却総額）',
    saleHint: '売却株数 × 1株あたり売却価格。例：100株 × $250 = $25,000。',
    basisLabel: '取得価格 / 取得価額（総額）',
    basisHint: 'その株に支払った金額。配当再投資分を把握している場合は含めます。',
    holdingLabel: '保有期間',
    shortLabel: '1年以下（短期）',
    shortHint: '連邦の普通所得区分で課税されます。',
    longLabel: '1年超（長期）',
    longHint: '普通所得の上に0%、15%、20%で課税されます。',
    filingLabel: '申告区分',
    filingSingle: 'Single（単身）',
    filingJoint: 'Married filing jointly（夫婦合算）',
    filingHead: 'Head of household（世帯主）',
    incomeLabel: '他の課税対象所得（控除後）',
    incomeHint: '今回の売却益を除く2026年の課税所得。譲渡益が乗る税率区分を決めます。',
    stateLabel: '州',
    stateHint: '州税は1099計算機と同じ2026年の州別区分で概算します。',
    headlineLabel: '今回の譲渡益にかかる推定税額',
    lossHeadline: '譲渡損失 — この売却に連邦税はかかりません',
    netProceedsLabel: '売却金額',
    costBasisLabel: '取得価額',
    gainLabel: '譲渡益',
    federalTaxLabel: '連邦キャピタルゲイン税',
    niitLabel: '純投資所得税（3.8%）',
    stateTaxLabel: '州税（概算）',
    totalTaxLabel: '推定税額合計',
    netProfitLabel: '税引後の利益',
    effectiveRateLabel: '譲渡益に対する実効税率',
    ltcgAt0Label: '0%区分の長期譲渡益',
    ltcgAt15Label: '15%区分の長期譲渡益',
    ltcgAt20Label: '20%区分の長期譲渡益',
    shortRateNote: '短期譲渡益は限界連邦税率 {rate}% の普通所得として課税されます。',
    niitZeroNote: '推定MAGIがNIITのしきい値を下回るため、3.8%の追加税はかかりません。',
    stateNoTaxNote: '{state} は個人所得税がないため、州税は加えていません。',
    lossNote:
      '譲渡損失には課税されません。純資本損失は年間最大 $3,000 まで普通所得から控除でき、残りは繰り越されます。',
    compareTitle: '同じ譲渡益を短期・長期で売った場合',
    compareShortLabel: '1年以下保有の場合',
    compareLongLabel: '1年超保有の場合',
    compareSaveShort: '1年を超えて保有すると {amount} 節税',
    compareSaveLong: 'このケースでは長期保有がすでに有利です',
    compareHint:
      '同じ譲渡益・所得・州条件で、連邦の税率の扱いだけを変えて比較しています。NIITはどちらも同じです。',
    bracketsTitle: '2026年 長期キャピタルゲイン税率区分',
    bracketsCaption: '譲渡益を含む課税所得ベース。長期譲渡益は普通所得の上に乗ります。',
    colStatus: '申告区分',
    colZero: '0%の上限',
    colFifteen: '15%の上限',
    colTwenty: '20%の開始',
    niitTitle: '3.8%の純投資所得税（NIIT）',
    niitBody:
      'NIITは、純投資所得（今回の譲渡益を含む）と修正AGIがしきい値を超える額のうち小さい方に3.8%を課します。しきい値は Single・Head of household が $200,000、Married filing jointly が $250,000 で、物価に連動しません。短期・長期のどちらの譲渡益にも適用されます。',
    exampleTitle: '計算例：譲渡益 $15,000、カリフォルニア州・Single',
    exampleLede:
      '取得額 $10,000、売却額 $25,000、他の課税所得 $110,000。下に短期・長期の両方を示します。',
    howTitle: '2026年のキャピタルゲイン課税のしくみ',
    howBody: [
      '短期譲渡益は1年以下の保有から生じ、普通課税所得に加算されて連邦の通常税率（10%〜37%）で課税されます。',
      '長期譲渡益は1年を超える保有から生じ、普通所得の上に乗って0%、15%、20%の3区分に入ります。普通所得が埋めた位置から譲渡益が占める部分だけが各区分で判定されます。',
      '3.8%のNIITは高所得者の投資所得への追加税で、純投資所得と「MAGI − しきい値（$200,000 / $250,000）」の小さい方に3.8%がかかります。',
      'ほとんどの州は譲渡益を普通所得として課税します。この計算機は既存の州課税所得に譲渡益を加えたときの増加分だけを概算します。所得税がない9州や、ワシントン州の大口譲渡益に課す消費税などの特例は含みません。',
    ],
    formulaTitle: '計算式',
    formulaBody:
      '譲渡益 = 売却金額 − 取得価額\n短期の連邦税 = Tax(普通所得 + 譲渡益) − Tax(普通所得)\n長期の連邦税 = 0% × 0%区分 + 15% × 15%区分 + 20% × 20%区分\nNIIT = 3.8% × min(譲渡益, MAGI − しきい値)\n合計 = 連邦税 + NIIT + 州税の増加分',
    tipsTitle: '税金を抑えるポイント',
    tips: [
      '1年を超えて保有する。24〜37%の普通税率から15%（または0%）に移るのが、多くの投資家にとって最大の節税手段です。',
      '長期譲渡益は普通所得の上に乗ります。2026年は単身で課税所得（譲渡益込み）$49,450以下、夫婦合算で $98,900以下の部分が0%です。',
      '損益通算を計画的に。資本損失はまず譲渡益と相殺され、年最大 $3,000 まで普通所得から控除でき、残りは繰り越されます。',
      '売る前に州のルールを確認。州独自の譲渡益税率、ワシントン州の大口譲渡益消費税、所得税がない9州を区別しましょう。',
    ],
    faq: [
      {
        q: '長期譲渡益 $15,000 の税額はいくらですか？',
        a: '他の所得によります。2026年に課税所得 $110,000 の単身者はすでに0%区分を超えているため、$15,000 全額が15% — 連邦で約 $2,250 — となり、MAGIが $200,000 を超える場合のみNIITが加わり、さらに州税がかかります。カリフォルニア州でNIITなしなら合計約 $3,600 です。上の計算機で確認してください。',
      },
      {
        q: '短期と長期のキャピタルゲインの違いは？',
        a: '短期は1年以下の保有で、普通所得税率（最大37%）が適用されます。長期は1年超の保有で、課税所得に応じて0%、15%、20%が適用されます。差は10〜20ポイントになることも珍しくありません。',
      },
      {
        q: '3.8%のNIITは自分の売却に適用されますか？',
        a: '修正AGIが $200,000（単身・世帯主）または $250,000（夫婦合算）を超える場合に適用されます。純投資所得（今回の譲渡益を含む）としきい値超過額の小さい方の3.8%です。計算機は他の課税所得＋標準控除＋譲渡益からMAGIを推定します。',
      },
      {
        q: '2026年の0%キャピタルゲイン区分はどう使われますか？',
        a: '2026年の0%区分は課税所得（譲渡益込み）で単身 $49,450、夫婦合算 $98,900、世帯主 $66,200 までです。長期譲渡益は普通所得の上に乗るので、0%区分の上限以下に入る部分だけが非課税になります。',
      },
      {
        q: '州も譲渡益に課税しますか？',
        a: '所得税があるほとんどの州は譲渡益を普通所得として課税します。この計算機は連邦AGIから州の控除を引いた額に2026年の州別区分を当てて増加分を概算します。都市の地方税や、ワシントン州の7%譲渡益消費税などの特例は含みません。',
      },
      {
        q: '譲渡損失は控除できますか？',
        a: 'できます。資本損失はまず譲渡益と相殺され、残った純損失は年最大 $3,000（夫婦別申告は $1,500）まで普通所得から控除でき、未使用分は繰り越されます。この計算機は損失を税額 $0 と表示し、控除額は計算しません。',
      },
    ],
    toolsHeading: '譲渡益の申告を支える税務ソフト',
    toolsIntro:
      'この譲渡益が Schedule D と Form 8949 につながるなら、特に複数の取得ロットが混ざると計算ミスが起きやすくなります。以下のツールは証券会社のデータを取り込んで譲渡益を計算します。',
    toolsSponsored: '提携',
    toolsCta: '最新料金を見る →',
    toolsNote:
      'これらのリンクから登録すると SeriesCalc に手数料が入ることがありますが、支払う料金は変わりません。料金と機能は各社が決めるため、申告前に各社サイトで確認してください。',
    tools: [
      {
        slug: 'freetaxusa',
        name: 'FreeTaxUSA',
        badge: 'コスパ',
        bestFor: 'シンプルな譲渡益申告を最も安く',
        features: [
          '連邦申告は無料、Schedule D・Form 8949 対応',
          '証券会社の譲渡データを取り込み複数ロットに対応',
          '州申告は追加料金、同じセッションで提出',
        ],
      },
      {
        slug: 'turbotax',
        name: 'TurboTax',
        bestFor: '取得価額・ウォッシュセール・NIITまで案内してほしい人',
        features: [
          '主要証券会社の 1099-B データを取り込み',
          '調整項目とウォッシュセールのルールを案内',
          '申告書上で3.8%のNIITを自動計算',
        ],
      },
      {
        slug: 'taxslayer',
        name: 'TaxSlayer',
        bestFor: '投資申告に対応した中価格のガイド型',
        features: [
          '譲渡益・損失の繰越処理',
          '前年データの取り込みと還付追跡',
          '有料プランで電話・チャットサポート',
        ],
      },
      {
        slug: 'quickbooks',
        name: 'QuickBooks Solopreneur',
        bestFor: '事業所得と投資損益をまとめて管理',
        features: [
          '事業と個人の支出を自動で分離',
          '通年の帳簿が確定申告につながる',
          '申告ソフトではなく、上記ソフトへ数値を渡す役割',
        ],
      },
    ],
    noteTitle: '計算の前提',
    noteBody:
      '2026年の連邦法（IRS Rev. Proc. 2025-32）の税率区分、標準控除（$16,100 単身 / $32,200 夫婦合算 / $24,150 世帯主）、§1(h) の0%上限（$49,450 / $98,900 / $66,200）と15%上限（$545,500 / $613,700 / $579,600）、$200,000・$250,000 を超える MAGI への3.8% NIIT を使います。州税は連邦AGIから各州の2026年標準控除・控除額を引いた額に州別区分を当て、標準控除を前提としています。コレクティブル（28%）・§1250 戻し（25%）、項目別控除、地方都市税、損失繰越、ウォッシュセールの取得価額調整、ワシントン州の消費税のような州独自の上乗せは含みません。計画用の推定であり税務助言ではありません。',
    relatedLinks: [
      { label: '1099 税計算機（2026）', href: '/calculators/finance/1099-tax-calculator' },
      { label: 'RSU・株式報酬の税計算機', href: '/calculators/finance/rsu-tax' },
      { label: '配当・DRIP計算機', href: '/calculators/finance/dividend-calculator' },
      { label: '401(k)・Roth IRA 計算機', href: '/calculators/finance/401k' },
      { label: '金融計算機の一覧', href: '/calculators/finance' },
    ],
    faqTitle: 'よくある質問',
  },
  es: {
    metaTitle: 'Calculadora de impuesto sobre ganancias de capital 2026 — Corto, largo plazo, NIIT y estado',
    metaDescription:
      'Calculadora gratuita del impuesto sobre ganancias de capital de EE. UU. (2026). Ingresa precio de venta, base de costo, plazo de tenencia, renta imponible, estado civil y estado para ver el impuesto federal a corto plazo (tasa ordinaria) o largo plazo (0/15/20%), el NIIT del 3.8% y el impuesto estatal estimado.',
    h1: 'Calculadora de impuesto sobre ganancias de capital de EE. UU. (2026)',
    lede:
      'Vender una inversión es un hecho imponible. Ingresa el precio de venta, lo que pagaste, el tiempo que mantuviste la posición, tu otra renta imponible y tu estado para ver el impuesto federal de 2026 — tasas ordinarias para ganancias a corto plazo o 0%, 15% y 20% para largo plazo — más el NIIT del 3.8% y una estimación del impuesto estatal.',
    lede2:
      'Basada en la Rev. Proc. 2025-32 del IRS: tramos de largo plazo, tramos ordinarios y deducción estándar de 2026, con los tramos estatales vigentes a 1 de enero de 2026.',
    inputsTitle: 'Tu venta',
    saleLabel: 'Precio de venta (ingreso total)',
    saleHint: 'Acciones vendidas × precio por acción. Ejemplo: 100 acciones × $250 = $25,000.',
    basisLabel: 'Precio de compra / base de costo (total)',
    basisHint: 'Lo que pagaste por esas acciones, incluidos los dividendos reinvertidos si los registras.',
    holdingLabel: 'Plazo de tenencia',
    shortLabel: '1 año o menos (corto plazo)',
    shortHint: 'Tributa como renta ordinaria según tu tramo federal.',
    longLabel: 'Más de 1 año (largo plazo)',
    longHint: 'Tributa al 0%, 15% o 20% por encima de tu renta ordinaria.',
    filingLabel: 'Estado civil fiscal',
    filingSingle: 'Single (soltero)',
    filingJoint: 'Married filing jointly (casados conjunta)',
    filingHead: 'Head of household (cabeza de familia)',
    incomeLabel: 'Otra renta imponible (tras deducciones)',
    incomeHint: 'Tu renta imponible de 2026 sin esta venta. Determina el tramo donde se apila la ganancia.',
    stateLabel: 'Estado',
    stateHint: 'El impuesto estatal se estima con los mismos tramos de 2026 que usa la calculadora 1099.',
    headlineLabel: 'Impuesto estimado sobre tu ganancia',
    lossHeadline: 'Pérdida de capital — esta venta no genera impuesto federal',
    netProceedsLabel: 'Ingreso de la venta',
    costBasisLabel: 'Base de costo',
    gainLabel: 'Ganancia de capital',
    federalTaxLabel: 'Impuesto federal sobre ganancias de capital',
    niitLabel: 'Impuesto neto sobre la inversión (3.8%)',
    stateTaxLabel: 'Impuesto estatal (estimado)',
    totalTaxLabel: 'Impuesto total estimado',
    netProfitLabel: 'Ganancia después de impuestos',
    effectiveRateLabel: 'Tasa efectiva sobre la ganancia',
    ltcgAt0Label: 'Parte a largo plazo gravada al 0%',
    ltcgAt15Label: 'Parte a largo plazo gravada al 15%',
    ltcgAt20Label: 'Parte a largo plazo gravada al 20%',
    shortRateNote: 'La ganancia a corto plazo tributa como renta ordinaria a una tasa marginal federal del {rate}%.',
    niitZeroNote: 'El MAGI estimado queda por debajo del umbral del NIIT, así que no se aplica el recargo del 3.8%.',
    stateNoTaxNote: '{state} no tiene impuesto sobre la renta personal, así que no se suma impuesto estatal.',
    lossNote:
      'Una pérdida de capital no genera impuesto. Las pérdidas netas compensan hasta $3,000 de renta ordinaria al año y el resto se arrastra.',
    compareTitle: 'Corto plazo vs. largo plazo sobre la misma ganancia',
    compareShortLabel: 'Si se mantuvo 1 año o menos',
    compareLongLabel: 'Si se mantuvo más de 1 año',
    compareSaveShort: 'Mantener más de un año ahorra {amount}',
    compareSaveLong: 'Aquí la opción a largo plazo ya es la más barata',
    compareHint:
      'Misma ganancia, misma renta y estado; solo cambia el trato de la tasa federal. El NIIT es igual en ambos casos.',
    bracketsTitle: 'Tramos de ganancias de capital a largo plazo 2026',
    bracketsCaption: 'Renta imponible incluida la ganancia. Las ganancias a largo plazo se apilan sobre la renta ordinaria.',
    colStatus: 'Estado civil fiscal',
    colZero: '0% hasta',
    colFifteen: '15% hasta',
    colTwenty: '20% por encima de',
    niitTitle: 'El impuesto neto sobre la inversión del 3.8% (NIIT)',
    niitBody:
      'El NIIT añade un 3.8% sobre el menor entre tu ingreso neto de inversión (incluida esta ganancia) o el exceso de tu MAGI sobre $200,000 (soltero o cabeza de familia) o $250,000 (casados conjunta). Aplica tanto a ganancias a corto como a largo plazo. Esos umbrales están fijados por ley y no se indexan por inflación.',
    exampleTitle: 'Ejemplo: ganancia de $15,000, soltero en California',
    exampleLede:
      'Comprado por $10,000, vendido por $25,000, con $110,000 de otra renta imponible. Abajo se muestran ambos plazos.',
    howTitle: 'Cómo se gravan las ganancias de capital en 2026',
    howBody: [
      'Las ganancias a corto plazo provienen de activos mantenidos un año o menos. Se suman a tu renta imponible ordinaria y tributan a tus tramos federales normales, del 10% al 37%.',
      'Las ganancias a largo plazo provienen de activos mantenidos más de un año. Se apilan sobre tu renta ordinaria y caen en tres franjas: 0%, 15% y 20%. Solo la parte de la ganancia que queda por encima de tu renta ordinaria se compara con esos umbrales.',
      'El NIIT del 3.8% es un recargo sobre ingresos de inversión para rentas altas: se aplica al menor entre tu ingreso neto de inversión o tu MAGI por encima de $200,000 (soltero / cabeza de familia) o $250,000 (conjunta).',
      'La mayoría de los estados grava las ganancias de capital como renta ordinaria; esta estimación añade el impuesto estatal incremental desde tu renta estatal imponible actual. Nueve estados no tienen impuesto sobre la renta y las reglas especiales (como el impuesto al consumo de Washington sobre grandes ganancias) no están incluidas.',
    ],
    formulaTitle: 'Fórmulas usadas',
    formulaBody:
      'Ganancia = ingreso de venta − base de costo\nImpuesto federal a corto plazo = Impuesto(renta ordinaria + ganancia) − Impuesto(renta ordinaria)\nImpuesto federal a largo plazo = 0% × franja 0% + 15% × franja 15% + 20% × franja 20%\nNIIT = 3.8% × min(ganancia, MAGI − umbral)\nTotal = impuesto federal + NIIT + impuesto estatal incremental',
    tipsTitle: 'Cómo quedarte con más ganancia',
    tips: [
      'Mantén la posición más de un año. Pasar del tramo ordinario del 24%–37% al 15% (o 0%) es la palanca más potente para la mayoría de inversores.',
      'Las ganancias a largo plazo se apilan sobre la renta ordinaria. En 2026 un soltero paga 0% sobre ganancias que quepan hasta $49,450 de renta imponible (incluida la ganancia) y un contribuyente conjunto hasta $98,900.',
      'Cosecha pérdidas con criterio: las pérdidas de capital compensan primero las ganancias y hasta $3,000 de renta ordinaria al año, con el resto arrastrado.',
      'Revisa las reglas estatales antes de vender. Algunos estados tienen tasas propias, Washington grava las grandes ganancias con un impuesto especial y nueve estados no añaden nada.',
    ],
    faq: [
      {
        q: '¿Cuánto impuesto pago por una ganancia a largo plazo de $15,000?',
        a: 'Depende de tu otra renta. Con $110,000 de renta imponible ordinaria en 2026, un soltero ya supera la franja del 0%, así que los $15,000 tributan al 15% — unos $2,250 federales — más NIIT solo si el MAGI supera $200,000, más impuesto estatal. En California sin NIIT el total ronda los $3,600. Usa la calculadora de arriba con tus cifras.',
      },
      {
        q: '¿Cuál es la diferencia entre ganancias a corto y largo plazo?',
        a: 'A corto plazo significa que el activo se mantuvo un año o menos; la ganancia tributa a tasas ordinarias de hasta el 37%. A largo plazo significa más de un año; la ganancia tributa al 0%, 15% o 20% según tu renta imponible. La diferencia puede ser de 10 a 20 puntos porcentuales.',
      },
      {
        q: '¿Me aplica el NIIT del 3.8%?',
        a: 'Aplica si tu MAGI modificado supera $200,000 (soltero o cabeza de familia) o $250,000 (casados conjunta). Es el 3.8% del menor entre tu ingreso neto de inversión — incluida esta ganancia — o el exceso sobre el umbral. La calculadora estima el MAGI como tu otra renta imponible más la deducción estándar y la ganancia.',
      },
      {
        q: '¿Cómo funciona la franja del 0% en 2026?',
        a: 'En 2026 la franja del 0% llega hasta $49,450 de renta imponible para solteros, $98,900 para casados en conjunto y $66,200 para cabeza de familia, incluida la ganancia. Las ganancias a largo plazo se apilan sobre la renta ordinaria, así que solo la parte que queda por debajo del techo de la franja está libre de impuesto.',
      },
      {
        q: '¿Los estados gravan las ganancias de capital?',
        a: 'La mayoría de los estados con impuesto sobre la renta grava las ganancias de capital como renta ordinaria. Esta calculadora estima el impuesto adicional con los tramos y la deducción estándar de 2026 de tu estado, partiendo del AGI federal menos la deducción estatal. No incluye impuestos locales municipales ni regímenes especiales como el impuesto del 7% de Washington.',
      },
      {
        q: '¿Puedo deducir una pérdida de capital?',
        a: 'Sí. Las pérdidas compensan primero las ganancias. Hasta $3,000 de pérdida neta restante ($1,500 si estás casado y declaras por separado) pueden deducirse cada año de la renta ordinaria y el exceso se arrastra. Esta calculadora muestra una pérdida con $0 de impuesto y no calcula la deducción.',
      },
    ],
    toolsHeading: 'Software para declarar tus ganancias de capital',
    toolsIntro:
      'Si esta ganancia implica un Schedule D y un Form 8949, es fácil equivocarse con las cuentas, sobre todo con varios lotes. Estas herramientas importan los datos del bróker y calculan la ganancia por ti.',
    toolsSponsored: 'Patrocinado',
    toolsCta: 'Ver precio actual →',
    toolsNote:
      'SeriesCalc puede recibir una comisión si te registras por estos enlaces; el precio para ti no cambia. Precios y funciones los fija cada proveedor: confirma en su sitio antes de declarar.',
    tools: [
      {
        slug: 'freetaxusa',
        name: 'FreeTaxUSA',
        badge: 'Mejor precio',
        bestFor: 'El coste más bajo para una declaración sencilla con ganancias',
        features: [
          'Declaración federal gratis, incluido Schedule D y Form 8949',
          'Importa ganancias del bróker y gestiona varios lotes',
          'La declaración estatal cuesta aparte y se envía en la misma sesión',
        ],
      },
      {
        slug: 'turbotax',
        name: 'TurboTax',
        bestFor: 'Acompañamiento con base de costo, wash sales y NIIT',
        features: [
          'Importa los datos 1099-B de los principales brókers',
          'Guía ajustes y reglas de wash sale',
          'Calcula el NIIT del 3.8% en la declaración',
        ],
      },
      {
        slug: 'taxslayer',
        name: 'TaxSlayer',
        bestFor: 'Declaración guiada a precio medio con soporte de inversiones',
        features: [
          'Ganancias y arrastre de pérdidas de capital',
          'Importación del año anterior y seguimiento de reembolsos',
          'Soporte por teléfono y chat en planes de pago',
        ],
      },
      {
        slug: 'quickbooks',
        name: 'QuickBooks Solopreneur',
        bestFor: 'Llevar los ingresos del negocio junto con las ganancias de inversión',
        features: [
          'Separa automáticamente gastos del negocio y personales',
          'Contabilidad durante todo el año que alimenta tu declaración',
          'No declara impuestos: pasa cifras al software de arriba',
        ],
      },
    ],
    noteTitle: 'Cómo se hace esta estimación',
    noteBody:
      'Las cifras usan la ley federal de 2026: tramos del IRS Rev. Proc. 2025-32, deducción estándar 2026 ($16,100 soltero / $32,200 conjunta / $24,150 cabeza de familia), franja del 0% del §1(h) ($49,450 / $98,900 / $66,200) y tope del 15% ($545,500 / $613,700 / $579,600), y el NIIT del 3.8% por encima de $200,000 / $250,000. El impuesto estatal usa los tramos y la deducción estándar de 2026 de cada estado partiendo del AGI federal y asume la deducción estándar. No incluye: coleccionables (28%) y ganancia no recuperada del §1250 (25%), deducciones detalladas, impuestos locales municipales, arrastre de pérdidas, ajustes de base por wash sale ni recargos estatales como el impuesto de Washington. Es una estimación de planificación, no asesoramiento fiscal.',
    relatedLinks: [
      { label: 'Calculadora de impuestos 1099 (2026)', href: '/calculators/finance/1099-tax-calculator' },
      { label: 'Calculadora de impuestos RSU y acciones', href: '/calculators/finance/rsu-tax' },
      { label: 'Calculadora de dividendos y DRIP', href: '/calculators/finance/dividend-calculator' },
      { label: 'Calculadora de 401(k) y Roth IRA', href: '/calculators/finance/401k' },
      { label: 'Todas las calculadoras de finanzas', href: '/calculators/finance' },
    ],
    faqTitle: 'Preguntas frecuentes',
  },
};
