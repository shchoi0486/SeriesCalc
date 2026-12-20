import type { FaqItem, LocalizedLinkItem, StockLocale } from './common';

export interface DividendFireCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  lede2: string;
  inputsTitle: string;
  targetLabel: string;
  targetHint: string;
  yieldLabel: string;
  yieldHint: string;
  taxLabel: string;
  taxHint: string;
  currentLabel: string;
  currentHint: string;
  monthlyLabel: string;
  monthlyHint: string;
  growthLabel: string;
  growthHint: string;
  headlineLabel: string;
  requiredAssetsLabel: string;
  requiredAssetsNote: string;
  yearsLabelResult: string;
  targetYearLabel: string;
  progressLabel: string;
  gapLabel: string;
  currentMonthlyLabel: string;
  alreadyReachedLabel: string;
  yesLabel: string;
  noLabel: string;
  yearsUnit: string;
  monthsUnit: string;
  invalidYieldLabel: string;
  chartTitle: string;
  chartRequiredLabel: string;
  chartValueLabel: string;
  chartAria: string;
  tableTitle: string;
  tableCaption: string;
  colYear: string;
  colValue: string;
  colMonthlyDividend: string;
  colProgress: string;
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
  relatedLinks: LocalizedLinkItem[];
}

export const DIVIDEND_FIRE_COPY: Record<StockLocale, DividendFireCopy> = {
  en: {
    metaTitle: 'Dividend FIRE Calculator — How Much You Need for Monthly Dividend Income',
    metaDescription:
      'Free dividend FIRE calculator. Enter the monthly after-tax dividend income you want, your expected dividend yield, tax rate, current portfolio and monthly contribution to see the portfolio you need and how many years it takes to get there.',
    h1: 'Dividend FIRE Calculator',
    lede:
      'Financial independence with dividends comes down to one number: the portfolio whose dividends cover your monthly spending. Enter your target monthly dividend, expected yield, tax rate, current portfolio and monthly contribution to see the portfolio you need and how many years it takes to reach it.',
    lede2:
      'The projection assumes dividends are reinvested until the goal is reached and takes dividend tax off every payout.',
    inputsTitle: 'Your goal',
    targetLabel: 'Target monthly dividend (after tax)',
    targetHint: 'The monthly income you want dividends to cover.',
    yieldLabel: 'Expected dividend yield (%)',
    yieldHint: 'A diversified US dividend portfolio has historically yielded about 3–4%.',
    taxLabel: 'Dividend tax rate (%)',
    taxHint: '15% matches the US qualified-dividend rate most investors pay.',
    currentLabel: 'Current portfolio value',
    currentHint: 'What you have invested for this goal today.',
    monthlyLabel: 'Monthly contribution',
    monthlyHint: 'Added to the portfolio every month.',
    growthLabel: 'Annual dividend growth (%, optional)',
    growthHint: 'Leave at 0 for a flat yield. 3–5% is typical for dividend growers.',
    headlineLabel: 'Portfolio needed for {amount} a month after tax',
    requiredAssetsLabel: 'Required portfolio',
    requiredAssetsNote: 'Target annual after-tax dividend ÷ after-tax yield.',
    yearsLabelResult: 'Time to reach the goal',
    targetYearLabel: 'Estimated target year',
    progressLabel: 'Progress today',
    gapLabel: 'Still needed',
    currentMonthlyLabel: 'Monthly dividend today (after tax)',
    alreadyReachedLabel: 'Goal already reached',
    yesLabel: 'Yes',
    noLabel: 'Not yet',
    yearsUnit: 'yr',
    monthsUnit: 'mo',
    invalidYieldLabel: 'Enter a dividend yield above 0% to calculate the required portfolio.',
    chartTitle: 'Projected portfolio vs. target line',
    chartRequiredLabel: 'Required portfolio',
    chartValueLabel: 'Projected portfolio',
    chartAria: 'Line chart of projected portfolio value against the required portfolio line',
    tableTitle: 'Milestones on the way to the goal',
    tableCaption: 'Projected portfolio value and monthly after-tax dividend by year',
    colYear: 'Year',
    colValue: 'Portfolio value',
    colMonthlyDividend: 'Monthly dividend (after tax)',
    colProgress: 'Share of the target',
    noteTitle: 'Assumptions',
    noteBody:
      'The portfolio grows at the dividend yield plus any dividend growth you enter, with dividends reinvested, and receives your monthly contribution. The target is the after-tax monthly dividend you entered. No fees, inflation, currency effects or dividend cuts are modeled; the required portfolio is held constant in the projection. Not investment or tax advice.',
    howTitle: 'How the dividend FIRE number is calculated',
    howBody: [
      'The portfolio you need is the annual after-tax income you want divided by your after-tax yield. At $3,000 a month, a 4% yield and a 15% tax rate, that is $36,000 ÷ (0.04 × 0.85) = about $1.06 million.',
      'From there the calculator simulates the portfolio month by month: reinvested dividends plus your monthly contribution and any dividend growth. The first month the value crosses the required portfolio is your target date.',
      'If the goal is far away, raise the monthly contribution or test a more conservative yield. A higher yield lowers the number but often comes with more risk.',
    ],
    formulaTitle: 'Formulas used',
    formulaBody:
      'Required portfolio = target monthly × 12 ÷ (dividend yield × (1 − tax rate))\nProjection: V(m+1) = V(m) × (1 + r_monthly) + monthly contribution\nr_annual = dividend yield + annual dividend growth (reinvested)\nMonthly after-tax dividend = portfolio × after-tax yield ÷ 12',
    tipsTitle: 'Tips before you rely on the number',
    tips: [
      'Yield is not free. A 7% covered-call yield often comes with flat or falling principal; planning around 3.5–4.5% is more durable.',
      'Do not forget tax. At a 15% dividend tax rate your $3,000 a month needs a $3,529 gross payout — the calculator already builds that in.',
      'Count other income. A pension or Social Security check lowers the dividend portfolio you need.',
      'Stress-test the plan: run 3% and 4% yields and 0% versus 3% dividend growth to see how fragile the date is.',
    ],
    faq: [
      {
        q: 'What is FIRE?',
        a: 'FIRE stands for Financial Independence, Retire Early — owning enough assets that investment income covers your living costs. The dividend version aims for a portfolio whose dividend payments cover your monthly budget without selling shares.',
      },
      {
        q: 'How much do I need for $3,000 a month in dividends?',
        a: 'At a 4% dividend yield and a 15% tax rate, $3,000 a month after tax needs about $1.06 million. At a 3.5% yield it is about $1.21 million, and at 5% it is about $847,000. Lower yields need a bigger portfolio; the calculator shows your exact number.',
      },
      {
        q: 'Should I use the 4% rule or a dividend yield?',
        a: 'The 4% rule applies to total returns and selling shares. A dividend FIRE plan relies on the dividend itself, so the relevant inputs are the current yield, dividend growth and the tax you pay. Yield-focused plans can feel safer because you do not sell shares, but the dividend can still be cut.',
      },
      {
        q: 'Is the dividend yield guaranteed?',
        a: 'No. Dividends are set by company boards and funds, and many companies cut them in recessions. Read the result as a scenario, not a promise, and prefer a diversified portfolio of dividend payers over a single stock.',
      },
      {
        q: 'Does the calculation include dividend growth?',
        a: 'Yes, if you enter it. The optional growth field adds annual dividend growth to the projection; leave it at 0 to model a flat yield. A 3% growth assumption shortens the timeline noticeably over long periods.',
      },
    ],
    exampleTitle: 'Worked example: $3,000 a month at a 4% yield',
    exampleLede:
      'Target $3,000 a month after tax (15% dividend tax), 4% yield, $50,000 invested today and $1,000 added every month. No dividend growth.',
    relatedLinks: [
      { label: 'Dividend & DRIP Calculator', href: '/calculators/finance/dividend-calculator' },
      { label: 'Stock Average Down & Break-even Calculator', href: '/calculators/finance/stock-average-calculator' },
      { label: 'Capital Gains Tax Calculator (2026)', href: '/calculators/finance/capital-gains-tax' },
      { label: 'Compound Interest Calculator', href: '/calculators/finance/compound-interest' },
      { label: 'All finance calculators', href: '/calculators/finance' },
    ],
  },
  ko: {
    metaTitle: '배당 FIRE 계산기 — 월 배당금 생활에 필요한 자산과 도달 연수',
    metaDescription:
      '무료 배당 FIRE 계산기. 목표 월 세후 배당금, 예상 배당수익률, 세율, 현재 투자금, 월 적립금을 입력하면 목표에 필요한 총 자산과 예상 도달 연수를 계산합니다.',
    h1: '배당 FIRE 계산기',
    lede:
      '배당으로 경제적 자유를 얻는 것은 결국 숫자 하나로 정리됩니다 — 월 생활비를 배당으로 채워 줄 포트폴리오의 크기입니다. 목표 월 배당금, 예상 배당수익률, 세율, 현재 투자금, 월 적립금을 입력하면 필요한 총 자산과 도달까지 걸리는 시간을 알려 줍니다.',
    lede2:
      '목표에 도달할 때까지 배당금을 재투자한다고 가정하고, 지급될 때마다 배당세를 뺍니다.',
    inputsTitle: '목표 조건',
    targetLabel: '목표 월 배당금 (세후)',
    targetHint: '배당으로 충당하고 싶은 월 소득.',
    yieldLabel: '예상 배당수익률 (%)',
    yieldHint: '분산된 미국 배당 포트폴리오는 역사적으로 3~4% 수준이었습니다.',
    taxLabel: '배당 세율 (%)',
    taxHint: '15%는 미국 적격배당에 흔히 적용되는 세율입니다.',
    currentLabel: '현재 투자금',
    currentHint: '이 목표를 위해 지금까지 모은 금액.',
    monthlyLabel: '월 적립금',
    monthlyHint: '매월 포트폴리오에 추가하는 금액.',
    growthLabel: '연 배당 성장률 (%, 선택)',
    growthHint: '0이면 고정 수익률. 배당 성장주는 보통 3~5%.',
    headlineLabel: '{amount}을(를) 세후 월 배당으로 받으려면 필요한 자산',
    requiredAssetsLabel: '필요 총 자산',
    requiredAssetsNote: '목표 연간 세후 배당금 ÷ 세후 배당수익률.',
    yearsLabelResult: '목표 도달까지',
    targetYearLabel: '예상 도달 연도',
    progressLabel: '현재 달성률',
    gapLabel: '남은 필요 금액',
    currentMonthlyLabel: '현재 세후 월 배당금',
    alreadyReachedLabel: '이미 목표 달성',
    yesLabel: '예',
    noLabel: '아직',
    yearsUnit: '년',
    monthsUnit: '개월',
    invalidYieldLabel: '필요 자산을 계산하려면 0%보다 큰 배당수익률을 입력하세요.',
    chartTitle: '예상 포트폴리오 가치와 목표선',
    chartRequiredLabel: '필요 자산',
    chartValueLabel: '예상 포트폴리오',
    chartAria: '필요 자산선과 예상 포트폴리오 가치 선 그래프',
    tableTitle: '목표까지의 주요 시점',
    tableCaption: '연도별 예상 포트폴리오 가치와 세후 월 배당금',
    colYear: '연도',
    colValue: '포트폴리오 가치',
    colMonthlyDividend: '월 배당금 (세후)',
    colProgress: '목표 대비 비율',
    noteTitle: '계산 가정',
    noteBody:
      '포트폴리오는 배당수익률에 입력한 배당 성장률을 더한 속도로 성장하며(배당 재투자), 매월 적립금이 더해집니다. 목표는 입력한 세후 월 배당금입니다. 수수료·물가·환율·배당 삭감은 반영하지 않으며, 필요 자산은 추정 기간 동안 일정하다고 봅니다. 투자·세무 자문이 아닙니다.',
    howTitle: '배당 FIRE 숫자 계산 원리',
    howBody: [
      '필요 자산은 원하는 연간 세후 소득을 세후 배당수익률로 나눈 값입니다. 월 $3,000, 배당수익률 4%, 세율 15%라면 $36,000 ÷ (0.04 × 0.85) = 약 $1,058,824입니다.',
      '여기서부터는 월 단위로 시뮬레이션합니다. 재투자되는 배당과 매월 적립금, 배당 성장률을 더해 포트폴리오가 필요 자산을 넘어서는 첫 달이 목표 도달 시점입니다.',
      '목표가 멀다면 월 적립금을 늘리거나 더 보수적인 수익률을 넣어 보세요. 수익률을 높이면 필요 자산은 줄지만 위험은 커집니다.',
    ],
    formulaTitle: '계산 공식',
    formulaBody:
      '필요 자산 = 목표 월 배당금 × 12 ÷ (배당수익률 × (1 − 세율))\n시뮬레이션: V(m+1) = V(m) × (1 + 월 수익률) + 월 적립금\n연 수익률 = 배당수익률 + 연 배당 성장률 (재투자 가정)\n월 세후 배당금 = 포트폴리오 × 세후 배당수익률 ÷ 12',
    tipsTitle: '숫자를 믿기 전에 확인할 것',
    tips: [
      '수익률에는 대가가 있습니다. 커버드콜 7% 수익률은 원금이 제자리이거나 줄어드는 경우가 많습니다. 3.5~4.5%로 계획하는 편이 오래갑니다.',
      '세금을 빼놓지 마세요. 배당 세율 15%라면 세후 월 $3,000을 받으려면 세전 $3,529가 필요하며 계산기에 이미 반영되어 있습니다.',
      '다른 소득을 함께 보세요. 연금이나 국민연금이 있으면 필요한 배당 포트폴리오가 줄어듭니다.',
      '수익률 3%와 4%, 배당 성장률 0%와 3%를 각각 넣어 도달 연도가 얼마나 달라지는지 확인하세요.',
    ],
    faq: [
      {
        q: 'FIRE란 무엇인가요?',
        a: 'Financial Independence, Retire Early의 약자로, 투자 소득이 생활비를 충당할 만큼 자산을 모아 일찍 은퇴하는 것입니다. 배당 FIRE는 주식을 팔지 않고도 배당금으로 매월 생활비를 충당하는 것을 목표로 합니다.',
      },
      {
        q: '월 $3,000 배당을 받으려면 얼마가 필요한가요?',
        a: '배당수익률 4%, 세율 15%라면 세후 월 $3,000에 약 $1,058,824가 필요합니다. 수익률 3.5%면 약 $1,210,084, 5%면 약 $847,059입니다. 수익률이 낮을수록 더 큰 포트폴리오가 필요하며, 계산기에서 내 조건의 정확한 숫자를 확인할 수 있습니다.',
      },
      {
        q: '4% 룰과 배당수익률 중 어느 것을 써야 하나요?',
        a: '4% 룰은 자산을 팔아 생활하는 총수익 기준입니다. 배당 FIRE는 배당 자체에 의존하므로 현재 배당수익률, 배당 성장률, 세율이 핵심 입력값입니다. 주식을 팔지 않아 심리적으로 안정적이지만 배당 삭감 위험은 남아 있습니다.',
      },
      {
        q: '배당수익률은 보장되나요?',
        a: '아니요. 배당은 기업 이사회와 펀드가 정하며 불황기에는 많은 기업이 배당을 줄입니다. 결과는 약속이 아닌 시나리오로 보고, 한 종목보다는 분산된 배당 포트폴리오를 선호하세요.',
      },
      {
        q: '배당 성장률도 반영되나요?',
        a: '입력하면 반영됩니다. 선택 항목인 성장률은 추정에 연간 배당 성장을 더하며, 0으로 두면 고정 수익률이 됩니다. 장기적으로 3% 성장만 가정해도 도달 시점이 눈에 띄게 앞당겨집니다.',
      },
    ],
    exampleTitle: '계산 예시: 수익률 4%로 월 $3,000',
    exampleLede:
      '목표 세후 월 $3,000(배당세 15%), 배당수익률 4%, 현재 투자금 $50,000, 월 적립금 $1,000, 배당 성장률 0% 기준입니다.',
    relatedLinks: [
      { label: '배당·DRIP 계산기', href: '/calculators/finance/dividend-calculator' },
      { label: '주식 물타기·본전 계산기', href: '/calculators/finance/stock-average-calculator' },
      { label: '미국 양도소득세 계산기 (2026)', href: '/calculators/finance/capital-gains-tax' },
      { label: '복리 계산기', href: '/calculators/finance/compound-interest' },
      { label: '금융 계산기 전체', href: '/calculators/finance' },
    ],
  },
  ja: {
    metaTitle: '配当FIRE計算機 — 毎月の配当収入に必要な資産と到達年数',
    metaDescription:
      '無料の配当FIRE計算機。目標の月額税引後配当、想定配当利回り、税率、現在の投資額、毎月の積立額を入力すると、目標に必要な資産総額と到達までの年数を計算します。',
    h1: '配当FIRE計算機',
    lede:
      '配当で経済的自由を得る話は、結局ひとつの数字に集約されます — 毎月の生活費を配当でまかなえるポートフォリオの大きさです。目標の月額配当、想定利回り、税率、現在の投資額、毎月の積立額を入力すると、必要な資産と到達までの年数を表示します。',
    lede2:
      '目標に到達するまで配当を再投資すると仮定し、支払いごとに配当税を差し引きます。',
    inputsTitle: '目標条件',
    targetLabel: '目標の月額配当（税引後）',
    targetHint: '配当でまかないたい毎月の収入。',
    yieldLabel: '想定配当利回り（%）',
    yieldHint: '分散された米国配当ポートフォリオは歴史的に3〜4%程度でした。',
    taxLabel: '配当の税率（%）',
    taxHint: '米国の適格配当では15%が一般的です。',
    currentLabel: '現在の投資額',
    currentHint: 'この目標のために今ある金額。',
    monthlyLabel: '毎月の積立額',
    monthlyHint: '毎月ポートフォリオに追加する金額。',
    growthLabel: '年間配当成長率（%・任意）',
    growthHint: '0なら固定利回り。増配株は通常3〜5%。',
    headlineLabel: '{amount} を税引後で毎月受け取るのに必要な資産',
    requiredAssetsLabel: '必要資産総額',
    requiredAssetsNote: '目標の年間税引後配当 ÷ 税引後利回り。',
    yearsLabelResult: '目標到達まで',
    targetYearLabel: '到達予定年',
    progressLabel: '現在の達成率',
    gapLabel: '残りの必要額',
    currentMonthlyLabel: '現在の月額配当（税引後）',
    alreadyReachedLabel: 'すでに目標達成',
    yesLabel: 'はい',
    noLabel: 'まだ',
    yearsUnit: '年',
    monthsUnit: 'か月',
    invalidYieldLabel: '必要資産を計算するには、0%より大きい配当利回りを入力してください。',
    chartTitle: '予想ポートフォリオと目標ライン',
    chartRequiredLabel: '必要資産',
    chartValueLabel: '予想ポートフォリオ',
    chartAria: '必要資産ラインと予想ポートフォリオの折れ線グラフ',
    tableTitle: '目標までの主な節目',
    tableCaption: '年ごとの予想ポートフォリオと月額税引後配当',
    colYear: '年',
    colValue: 'ポートフォリオ評価額',
    colMonthlyDividend: '月額配当（税引後）',
    colProgress: '目標に対する割合',
    noteTitle: '計算の前提',
    noteBody:
      'ポートフォリオは配当利回りに入力した配当成長率を加えた速度で成長し（配当再投資）、毎月の積立額が加わります。目標は入力した税引後の月額配当です。手数料・インフレ・為替・減配は考慮せず、必要資産は試算期間中一定とします。投資・税務の助言ではありません。',
    howTitle: '配当FIREの数字の求め方',
    howBody: [
      '必要資産は、欲しい年間税引後収入を税引後利回りで割った値です。月 $3,000、利回り4%、税率15%なら $36,000 ÷ (0.04 × 0.85) = 約 $1,058,824 です。',
      'そこから毎月シミュレーションします。再投資される配当と毎月の積立、配当成長率を足して、評価額が必要資産を初めて超えた月が到達時期です。',
      '目標が遠い場合は毎月の積立を増やすか、より保守的な利回りで試してください。利回りを上げると必要資産は減りますが、リスクも大きくなります。',
    ],
    formulaTitle: '計算式',
    formulaBody:
      '必要資産 = 目標月額 × 12 ÷ (配当利回り × (1 − 税率))\n試算：V(m+1) = V(m) × (1 + 月次利回り) + 毎月の積立\n年次リターン = 配当利回り + 年間配当成長率（再投資前提）\n月額税引後配当 = ポートフォリオ × 税引後利回り ÷ 12',
    tipsTitle: '数字を信じる前に確認すること',
    tips: [
      '利回りには代償があります。カバードコールの7%は元本が横ばいか減ることも多いです。3.5〜4.5%で計画するほうが長持ちします。',
      '税金を忘れずに。配当税率15%なら、税引後で月 $3,000 を受けるには税引前 $3,529 が必要で、計算機にはすでに反映されています。',
      '他の収入も数える。年金や社会保障があれば必要な配当ポートフォリオは小さくなります。',
      '利回り3%と4%、配当成長0%と3%を入れて、到達年がどれだけ変わるか確認しましょう。',
    ],
    faq: [
      {
        q: 'FIREとは何ですか？',
        a: 'Financial Independence, Retire Early の略で、投資収入が生活費をまかなえるだけの資産を持ち早めに退職することです。配当FIREは、株を売らずに配当で毎月の生活費をまかなうことを目指します。',
      },
      {
        q: '毎月 $3,000 の配当を受けるにはいくら必要ですか？',
        a: '配当利回り4%、税率15%なら、税引後で月 $3,000 には約 $1,058,824 が必要です。利回り3.5%なら約 $1,210,084、5%なら約 $847,059 です。利回りが低いほど大きなポートフォリオが必要で、計算機で自分の数字を確認できます。',
      },
      {
        q: '4%ルールと配当利回り、どちらを使うべきですか？',
        a: '4%ルールは資産を取り崩すトータルリターン基準です。配当FIREは配当そのものに頼るので、現在の配当利回り、配当成長率、税が重要な入力です。株を売らない分、心理的には安定しますが、減配リスクは残ります。',
      },
      {
        q: '配当利回りは保証されていますか？',
        a: 'いいえ。配当は企業の取締役会やファンドが決め、不況時には多くの企業が減配します。結果は約束ではなくシナリオとして読み、1銘柄より分散された配当ポートフォリオを選びましょう。',
      },
      {
        q: '配当成長率も反映されますか？',
        a: '入力すれば反映されます。任意の成長率は試算に年間配当成長を加え、0なら固定利回りになります。長期では3%の成長を仮定するだけでも到達時期が目に見えて早まります。',
      },
    ],
    exampleTitle: '計算例：利回り4%で毎月 $3,000',
    exampleLede:
      '目標は税引後で月 $3,000（配当税率15%）、利回り4%、現在の投資額 $50,000、毎月 $1,000 の積立、配当成長率0%の場合です。',
    relatedLinks: [
      { label: '配当・DRIP計算機', href: '/calculators/finance/dividend-calculator' },
      { label: '株の買い増し・損益分岐点計算機', href: '/calculators/finance/stock-average-calculator' },
      { label: '米国キャピタルゲイン税計算機（2026）', href: '/calculators/finance/capital-gains-tax' },
      { label: '複利計算機', href: '/calculators/finance/compound-interest' },
      { label: '金融計算機の一覧', href: '/calculators/finance' },
    ],
  },
  es: {
    metaTitle: 'Calculadora FIRE de dividendos — Cuánto necesitas para vivir de dividendos',
    metaDescription:
      'Calculadora FIRE de dividendos gratuita. Ingresa el dividendo mensual neto que quieres, el rendimiento esperado, la tasa de impuesto, tu cartera actual y el aporte mensual para ver el patrimonio necesario y cuántos años faltan para lograrlo.',
    h1: 'Calculadora FIRE de dividendos',
    lede:
      'La independencia financiera con dividendos se reduce a un número: el tamaño de la cartera cuyos dividendos cubren tus gastos mensuales. Ingresa tu dividendo mensual objetivo, el rendimiento esperado, la tasa de impuesto, la cartera actual y el aporte mensual para ver el patrimonio que necesitas y en cuántos años lo alcanzas.',
    lede2:
      'La proyección supone que reinviertes los dividendos hasta llegar a la meta y descuenta el impuesto de cada pago.',
    inputsTitle: 'Tu meta',
    targetLabel: 'Dividendo mensual objetivo (neto)',
    targetHint: 'El ingreso mensual que quieres cubrir con dividendos.',
    yieldLabel: 'Rendimiento por dividendo esperado (%)',
    yieldHint: 'Una cartera diversificada de dividendos de EE. UU. ha rendido históricamente alrededor de 3–4%.',
    taxLabel: 'Tasa de impuesto del dividendo (%)',
    taxHint: '15% es la tasa de dividendo cualificado más habitual en EE. UU.',
    currentLabel: 'Valor actual de la cartera',
    currentHint: 'Lo que ya tienes invertido para esta meta.',
    monthlyLabel: 'Aporte mensual',
    monthlyHint: 'Se agrega a la cartera cada mes.',
    growthLabel: 'Crecimiento anual del dividendo (%, opcional)',
    growthHint: 'Deja 0 para rendimiento fijo. 3–5% es lo habitual en empresas que suben dividendos.',
    headlineLabel: 'Cartera necesaria para {amount} al mes netos',
    requiredAssetsLabel: 'Cartera necesaria',
    requiredAssetsNote: 'Dividendo anual neto objetivo ÷ rendimiento neto.',
    yearsLabelResult: 'Tiempo para alcanzar la meta',
    targetYearLabel: 'Año estimado',
    progressLabel: 'Progreso hoy',
    gapLabel: 'Todavía falta',
    currentMonthlyLabel: 'Dividendo mensual actual (neto)',
    alreadyReachedLabel: 'Meta ya alcanzada',
    yesLabel: 'Sí',
    noLabel: 'Aún no',
    yearsUnit: 'años',
    monthsUnit: 'meses',
    invalidYieldLabel: 'Ingresa un rendimiento por dividendo mayor que 0% para calcular la cartera necesaria.',
    chartTitle: 'Cartera proyectada frente a la línea de meta',
    chartRequiredLabel: 'Cartera necesaria',
    chartValueLabel: 'Cartera proyectada',
    chartAria: 'Gráfico de líneas de la cartera proyectada frente a la cartera necesaria',
    tableTitle: 'Hitos en el camino a la meta',
    tableCaption: 'Valor proyectado de la cartera y dividendo mensual neto por año',
    colYear: 'Año',
    colValue: 'Valor de la cartera',
    colMonthlyDividend: 'Dividendo mensual (neto)',
    colProgress: 'Parte de la meta',
    noteTitle: 'Supuestos',
    noteBody:
      'La cartera crece al rendimiento por dividendo más el crecimiento que ingreses, con dividendos reinvertidos, y recibe tu aporte mensual. La meta es el dividendo mensual neto que indicaste. No se modelan comisiones, inflación, divisas ni recortes de dividendos; la cartera necesaria se mantiene constante en la proyección. No es asesoramiento financiero ni fiscal.',
    howTitle: 'Cómo se calcula el número FIRE de dividendos',
    howBody: [
      'La cartera que necesitas es el ingreso anual neto que quieres dividido por tu rendimiento neto. Con $3,000 al mes, un rendimiento del 4% y una tasa del 15%, son $36,000 ÷ (0.04 × 0.85) = unos $1.06 millones.',
      'A partir de ahí la calculadora simula mes a mes: dividendos reinvertidos más tu aporte mensual y el crecimiento del dividendo. El primer mes en que el valor supera la cartera necesaria es tu fecha objetivo.',
      'Si la meta está lejos, sube el aporte mensual o prueba un rendimiento más conservador. Un rendimiento más alto reduce la cifra pero suele traer más riesgo.',
    ],
    formulaTitle: 'Fórmulas usadas',
    formulaBody:
      'Cartera necesaria = objetivo mensual × 12 ÷ (rendimiento × (1 − tasa de impuesto))\nProyección: V(m+1) = V(m) × (1 + r_mensual) + aporte mensual\nr_anual = rendimiento por dividendo + crecimiento anual del dividendo (reinvertido)\nDividendo mensual neto = cartera × rendimiento neto ÷ 12',
    tipsTitle: 'Antes de fiarte del número',
    tips: [
      'El rendimiento no es gratis. Un 7% de covered call suele venir con principal plano o a la baja; planificar con 3.5–4.5% es más sostenible.',
      'No olvides el impuesto. Con una tasa del 15%, tus $3,000 netos al mes necesitan un pago bruto de $3,529; la calculadora ya lo incluye.',
      'Cuenta otros ingresos. Una pensión o la jubilación pública reduce la cartera de dividendos que necesitas.',
      'Pon a prueba el plan: prueba 3% y 4% de rendimiento y 0% frente a 3% de crecimiento para ver cuán frágil es la fecha.',
    ],
    faq: [
      {
        q: '¿Qué es FIRE?',
        a: 'FIRE significa Financial Independence, Retire Early: tener activos suficientes para que los ingresos de las inversiones cubran tus gastos. La versión de dividendos busca una cartera cuyos dividendos cubran tu presupuesto mensual sin vender acciones.',
      },
      {
        q: '¿Cuánto necesito para $3,000 al mes en dividendos?',
        a: 'Con un rendimiento del 4% y una tasa del 15%, $3,000 netos al mes necesitan unos $1.06 millones. Con 3.5% son unos $1.21 millones y con 5% unos $847,000. Rendimientos más bajos exigen una cartera mayor; la calculadora muestra tu cifra exacta.',
      },
      {
        q: '¿Debo usar la regla del 4% o el rendimiento por dividendo?',
        a: 'La regla del 4% se aplica al rendimiento total vendiendo activos. Un plan FIRE de dividendos depende del dividendo en sí, así que los datos clave son el rendimiento actual, el crecimiento del dividendo y el impuesto. No vender acciones tranquiliza, pero el dividendo puede recortarse.',
      },
      {
        q: '¿El rendimiento por dividendo está garantizado?',
        a: 'No. Los dividendos los fijan los consejos de las empresas y los fondos, y muchas empresas los recortan en recesión. Lee el resultado como un escenario, no como una promesa, y prefiere una cartera diversificada a una sola acción.',
      },
      {
        q: '¿El cálculo incluye el crecimiento del dividendo?',
        a: 'Sí, si lo ingresas. El campo opcional de crecimiento añade el crecimiento anual del dividendo a la proyección; déjalo en 0 para modelar un rendimiento fijo. Asumir un 3% acorta la fecha de forma notable en periodos largos.',
      },
    ],
    exampleTitle: 'Ejemplo: $3,000 al mes con un rendimiento del 4%',
    exampleLede:
      'Meta de $3,000 netos al mes (impuesto del 15%), rendimiento del 4%, $50,000 invertidos hoy y $1,000 añadidos cada mes. Sin crecimiento del dividendo.',
    relatedLinks: [
      { label: 'Calculadora de dividendos y DRIP', href: '/calculators/finance/dividend-calculator' },
      { label: 'Calculadora de promedio a la baja y punto de equilibrio', href: '/calculators/finance/stock-average-calculator' },
      { label: 'Calculadora de impuesto sobre ganancias de capital (2026)', href: '/calculators/finance/capital-gains-tax' },
      { label: 'Calculadora de interés compuesto', href: '/calculators/finance/compound-interest' },
      { label: 'Todas las calculadoras de finanzas', href: '/calculators/finance' },
    ],
  },
};
