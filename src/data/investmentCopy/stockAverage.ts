import type { FaqItem, LocalizedLinkItem, StockLocale } from './common';

export interface StockAverageCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  lede2: string;
  inputsTitle: string;
  modeLabel: string;
  modeShares: string;
  modeAmount: string;
  currentSharesLabel: string;
  currentSharesHint: string;
  avgPriceLabel: string;
  avgPriceHint: string;
  addSharesLabel: string;
  addSharesHint: string;
  addPriceLabel: string;
  addPriceHint: string;
  addAmountLabel: string;
  addAmountHint: string;
  addComputedShares: string;
  currentPriceLabel: string;
  currentPriceHint: string;
  headlineLabel: string;
  newAvgLabel: string;
  totalSharesLabel: string;
  totalInvestedLabel: string;
  addedCostLabel: string;
  avgReductionLabel: string;
  breakEvenRiseLabel: string;
  breakEvenStatusUp: string;
  breakEvenStatusAbove: string;
  breakEvenStatusFlat: string;
  summaryTitle: string;
  colItem: string;
  colShares: string;
  colAvgPrice: string;
  colCost: string;
  rowCurrent: string;
  rowAdded: string;
  rowTotal: string;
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

export const STOCK_AVERAGE_COPY: Record<StockLocale, StockAverageCopy> = {
  en: {
    metaTitle: 'Stock Average Down Calculator — New Average Price & Break-even',
    metaDescription:
      'Free average down calculator. Enter your current shares and average price plus the shares or amount you want to add to see the new average price, total investment and the % rise needed to break even from the current price.',
    h1: 'Stock Average Down & Break-even Calculator',
    lede:
      'Buying more shares at a lower price pulls your average cost down and shortens the climb back to break-even. Enter your current position and your planned purchase — by share count or by dollar amount — to see the new average price, total investment and the rise needed from the current price to get back to even.',
    lede2:
      'Works for US stocks, ETFs and any position priced in dollars. Fees and taxes are not included.',
    inputsTitle: 'Your position',
    modeLabel: 'How do you want to add?',
    modeShares: 'By shares',
    modeAmount: 'By dollar amount',
    currentSharesLabel: 'Shares you own',
    currentSharesHint: 'Current number of shares.',
    avgPriceLabel: 'Your average price',
    avgPriceHint: 'Average cost per share (total cost ÷ shares).',
    addSharesLabel: 'Additional shares',
    addSharesHint: 'How many more shares you plan to buy.',
    addPriceLabel: 'Purchase price per share',
    addPriceHint: 'Price you would pay for the additional shares.',
    addAmountLabel: 'Additional investment',
    addAmountHint: 'Dollar amount you plan to add at the purchase price.',
    addComputedShares: '≈ {shares} shares at {price}',
    currentPriceLabel: 'Current market price',
    currentPriceHint: 'Used to calculate the break-even rise. Leave blank to use the new average.',
    headlineLabel: 'New average price per share',
    newAvgLabel: 'New average price',
    totalSharesLabel: 'Total shares',
    totalInvestedLabel: 'Total invested',
    addedCostLabel: 'Added investment',
    avgReductionLabel: 'Average price change',
    breakEvenRiseLabel: 'Rise needed to break even',
    breakEvenStatusUp: 'From {price}, the stock needs to rise {pct}% to reach your new average of {avg}.',
    breakEvenStatusAbove: 'At {price}, the stock is already {pct}% above your new average of {avg}.',
    breakEvenStatusFlat: 'At {price}, the stock is right at your new average of {avg}.',
    summaryTitle: 'Before and after',
    colItem: '',
    colShares: 'Shares',
    colAvgPrice: 'Average price',
    colCost: 'Total cost',
    rowCurrent: 'Current position',
    rowAdded: 'Additional purchase',
    rowTotal: 'After averaging down',
    noteTitle: 'Assumptions',
    noteBody:
      'Weighted-average cost, excluding commissions, taxes and exchange fees. The break-even rise is measured against the current market price you enter: (new average − current price) ÷ current price. Averaging down adds money to a losing position — it is a sizing decision, not a way to erase a loss.',
    howTitle: 'How averaging down changes your cost',
    howBody: [
      'Your average price is the total amount invested divided by the number of shares. Adding shares at any price blends into that weighted average — the order of purchases does not matter.',
      'Buying below your average lowers the average and reduces the percentage gain needed to get back to even. Buying above your average raises it.',
      'The break-even rise is calculated from the current market price, so you can see how far the stock has to climb from where it trades today — not from where you originally bought.',
    ],
    formulaTitle: 'Formulas used',
    formulaBody:
      'New average = (current shares × current average + added shares × purchase price) ÷ (current shares + added shares)\nAdded shares (dollar mode) = additional investment ÷ purchase price\nTotal invested = current shares × current average + added shares × purchase price\nRise to break even (%) = (new average − current price) ÷ current price × 100',
    tipsTitle: 'Before you average down',
    tips: [
      'Average down only if the reason you bought is still intact. Otherwise you are concentrating more money in a falling position.',
      'Decide the maximum you are willing to add before you buy, and write it down.',
      'Watch the break-even number: a small average reduction can still leave a long climb if the stock fell sharply.',
      'If you sell at a loss and repurchase within 30 days, the wash-sale rule can disallow the loss for tax purposes.',
    ],
    faq: [
      {
        q: 'How do I calculate my new average price after buying more shares?',
        a: 'Multiply your current shares by your average price, add the new shares times the purchase price, and divide by the total shares. Example: 100 shares at $150 plus 200 shares at $100 gives (15,000 + 20,000) ÷ 300 = $116.67 per share.',
      },
      {
        q: 'How much does the break-even price fall?',
        a: 'In the example above, the average falls from $150 to $116.67 — a drop of 22.2%. If the stock trades at $105, the rise needed to break even falls from 42.9% to 11.1%. Enter your own prices in the calculator to see the change.',
      },
      {
        q: 'Is averaging down a good idea?',
        a: 'It reduces your average cost but increases your exposure to a position that is already losing. It only makes sense if the investment case is intact and the position still fits your risk plan. It is never a way to guarantee a recovery.',
      },
      {
        q: 'Does the order of purchases matter?',
        a: 'No. The average price is a weighted average of all purchases, so buying 100 shares at $150 then 200 at $100 gives the same average as the reverse order.',
      },
      {
        q: 'What does the rise needed to break even mean?',
        a: 'It is the percentage increase from the current market price to your new average price: (new average − current price) ÷ current price. A negative number means the stock already trades above your new average.',
      },
    ],
    exampleTitle: 'Worked example: 100 shares at $150, adding 200 shares at $100',
    exampleLede:
      'The stock now trades at $105. Adding $20,000 cuts the average from $150 to $116.67 and the rise needed to break even from 42.9% to 11.1%.',
    relatedLinks: [
      { label: 'Dividend & DRIP Calculator', href: '/calculators/finance/dividend-calculator' },
      { label: 'Dividend FIRE Calculator', href: '/calculators/finance/dividend-fire' },
      { label: 'Capital Gains Tax Calculator (2026)', href: '/calculators/finance/capital-gains-tax' },
      { label: 'Stock Compound Interest Calculator', href: '/calculators/finance/stock-compound-interest' },
      { label: 'All finance calculators', href: '/calculators/finance' },
    ],
  },
  ko: {
    metaTitle: '주식 물타기 계산기 — 새 평단가와 본전까지 필요한 상승률',
    metaDescription:
      '무료 주식 물타기 계산기. 현재 보유 수량과 평단가, 추가 매수 수량 또는 투자금을 입력하면 새 평단가, 총 투자금, 현재가 대비 원금 회복에 필요한 상승률(%)을 계산합니다.',
    h1: '주식 물타기·본전 계산기',
    lede:
      '싼 가격에 주식을 더 사면 평단가가 내려가고 본전까지 가는 길이 짧아집니다. 현재 보유 수량과 평단가, 추가 매수 계획(수량 또는 금액)을 입력하면 새 평단가와 총 투자금, 현재가에서 본전까지 필요한 상승률을 보여 줍니다.',
    lede2:
      '미국 주식·ETF 등 달러로 거래되는 모든 종목에 쓸 수 있습니다. 수수료와 세금은 반영하지 않습니다.',
    inputsTitle: '보유·매수 조건',
    modeLabel: '추가 매수 입력 방식',
    modeShares: '수량으로',
    modeAmount: '금액으로',
    currentSharesLabel: '보유 수량',
    currentSharesHint: '현재 가지고 있는 주식 수.',
    avgPriceLabel: '보유 평단가',
    avgPriceHint: '주당 평균 취득가 (총 취득금 ÷ 수량).',
    addSharesLabel: '추가 매수 수량',
    addSharesHint: '더 살 주식 수.',
    addPriceLabel: '추가 매수 단가',
    addPriceHint: '추가로 살 때의 주당 가격.',
    addAmountLabel: '추가 투자금',
    addAmountHint: '이 가격에 더 넣을 금액.',
    addComputedShares: '{price} 기준 약 {shares}주',
    currentPriceLabel: '현재가',
    currentPriceHint: '본전 상승률 계산에 사용. 비워 두면 새 평단가 기준으로 계산합니다.',
    headlineLabel: '새 평단가',
    newAvgLabel: '새 평단가',
    totalSharesLabel: '총 보유 수량',
    totalInvestedLabel: '총 투자금',
    addedCostLabel: '추가 투자금',
    avgReductionLabel: '평단가 변화율',
    breakEvenRiseLabel: '본전까지 필요한 상승률',
    breakEvenStatusUp: '{price} 기준으로 새 평단가 {avg}까지 {pct}% 상승해야 본전입니다.',
    breakEvenStatusAbove: '{price} 기준으로 이미 새 평단가 {avg}보다 {pct}% 높습니다.',
    breakEvenStatusFlat: '{price} 기준으로 새 평단가 {avg}와 같습니다.',
    summaryTitle: '매수 전후 비교',
    colItem: '',
    colShares: '수량',
    colAvgPrice: '평단가',
    colCost: '총 취득금',
    rowCurrent: '기존 보유',
    rowAdded: '추가 매수',
    rowTotal: '물타기 후',
    noteTitle: '계산 가정',
    noteBody:
      '수수료·세금·거래소 비용을 제외한 가중평균 취득가입니다. 본전 상승률은 입력한 현재가 기준 (새 평단가 − 현재가) ÷ 현재가로 계산합니다. 물타기는 하락 중인 종목에 비중을 더하는 결정이며, 손실을 없애는 방법이 아닙니다.',
    howTitle: '물타기가 평단가를 바꾸는 방식',
    howBody: [
      '평단가는 총 투자금을 보유 수량으로 나눈 값입니다. 어떤 가격에 사든 가중평균에 섞이므로 매수 순서는 결과에 영향이 없습니다.',
      '평단가보다 낮은 가격에 사면 평단가가 내려가 본전까지 필요한 상승률이 줄어듭니다. 평단가보다 높은 가격에 사면 반대로 올라갑니다.',
      '본전 상승률은 오늘의 시장 가격에서 계산하므로, 처음 산 가격이 아니라 지금 위치에서 주가가 얼마나 더 올라야 하는지 보여 줍니다.',
    ],
    formulaTitle: '계산 공식',
    formulaBody:
      '새 평단가 = (기존 수량 × 기존 평단가 + 추가 수량 × 추가 매수 단가) ÷ (기존 수량 + 추가 수량)\n추가 수량 (금액 모드) = 추가 투자금 ÷ 추가 매수 단가\n총 투자금 = 기존 수량 × 기존 평단가 + 추가 수량 × 추가 매수 단가\n본전 상승률(%) = (새 평단가 − 현재가) ÷ 현재가 × 100',
    tipsTitle: '물타기 전에 확인할 것',
    tips: [
      '처음 산 이유가 아직 유효할 때만 물타기하세요. 아니면 하락 중인 종목에 돈을 더 쏟는 것입니다.',
      '얼마까지 더 넣을지 미리 정하고 적어 두세요.',
      '본전 숫자를 보세요. 평단가가 조금 내려가도 주가가 크게 빠졌다면 회복까지 거리가 멀 수 있습니다.',
      '손실 매도 후 30일 안에 다시 사면 워시세일 규정으로 손실 공제가 막힐 수 있습니다.',
    ],
    faq: [
      {
        q: '주식을 더 샀을 때 새 평단가는 어떻게 계산하나요?',
        a: '기존 수량 × 평단가에 추가 수량 × 매수 단가를 더한 뒤 총 수량으로 나눕니다. 예: 100주 $150 + 200주 $100이면 (15,000 + 20,000) ÷ 300 = 주당 $116.67입니다.',
      },
      {
        q: '본전 가격은 얼마나 내려가나요?',
        a: '위 예에서 평단가는 $150에서 $116.67로 22.2% 내려갑니다. 현재가가 $105라면 본전까지 필요한 상승률은 42.9%에서 11.1%로 줄어듭니다. 계산기에 내 가격을 넣어 확인하세요.',
      },
      {
        q: '물타기는 좋은 전략인가요?',
        a: '평단가는 낮아지지만 이미 손실 중인 종목의 비중이 커집니다. 투자 근거가 여전히 유효하고 전체 위험 한도 안에 있을 때만 의미가 있으며, 회복을 보장하는 방법은 아닙니다.',
      },
      {
        q: '매수 순서에 따라 결과가 달라지나요?',
        a: '아니요. 평단가는 모든 매수의 가중평균이므로 $150에 100주를 사고 $100에 200주를 산 것과 순서를 바꾼 것이 같은 평단가가 됩니다.',
      },
      {
        q: '본전까지 필요한 상승률은 무슨 뜻인가요?',
        a: '현재 시장 가격에서 새 평단가까지 오르는 비율입니다: (새 평단가 − 현재가) ÷ 현재가. 음수라면 현재가가 이미 새 평단가보다 높다는 뜻입니다.',
      },
    ],
    exampleTitle: '계산 예시: $150에 100주, $100에 200주 추가 매수',
    exampleLede:
      '현재가가 $105일 때 $20,000을 추가하면 평단가는 $150에서 $116.67로, 본전 상승률은 42.9%에서 11.1%로 줄어듭니다.',
    relatedLinks: [
      { label: '배당·DRIP 계산기', href: '/calculators/finance/dividend-calculator' },
      { label: '배당 FIRE 계산기', href: '/calculators/finance/dividend-fire' },
      { label: '미국 양도소득세 계산기 (2026)', href: '/calculators/finance/capital-gains-tax' },
      { label: '주식 복리 계산기', href: '/calculators/finance/stock-compound-interest' },
      { label: '금융 계산기 전체', href: '/calculators/finance' },
    ],
  },
  ja: {
    metaTitle: '株の買い増し（ナンピン）計算機 — 新しい平均取得単価と損益分岐点',
    metaDescription:
      '無料の買い増し計算機。現在の保有株数と平均取得単価、追加で買う株数または金額を入力すると、新しい平均取得単価、総投資額、現在値から損益分岐点までの上昇率（%）を計算します。',
    h1: '株の買い増し・損益分岐点計算機',
    lede:
      '安い価格で株を買い増すと平均取得単価が下がり、損益分岐点までの距離が縮まります。現在の保有株数と平均取得単価、追加購入の予定（株数または金額）を入力すると、新しい平均取得単価と総投資額、現在値から損益分岐点までの上昇率を表示します。',
    lede2:
      '米国株・ETFなどドル建ての銘柄に使えます。手数料と税金は含みません。',
    inputsTitle: '保有・購入条件',
    modeLabel: '追加購入の入力方法',
    modeShares: '株数で',
    modeAmount: '金額で',
    currentSharesLabel: '保有株数',
    currentSharesHint: '現在持っている株数。',
    avgPriceLabel: '平均取得単価',
    avgPriceHint: '1株あたりの平均取得価格（総取得額 ÷ 株数）。',
    addSharesLabel: '追加購入株数',
    addSharesHint: 'さらに買う株数。',
    addPriceLabel: '追加購入価格',
    addPriceHint: '追加で買うときの1株あたり価格。',
    addAmountLabel: '追加投資額',
    addAmountHint: 'この価格で追加する金額。',
    addComputedShares: '{price} で約 {shares} 株',
    currentPriceLabel: '現在価格',
    currentPriceHint: '損益分岐点の上昇率に使用。空欄なら新しい平均取得単価を使います。',
    headlineLabel: '新しい平均取得単価',
    newAvgLabel: '新しい平均取得単価',
    totalSharesLabel: '合計株数',
    totalInvestedLabel: '総投資額',
    addedCostLabel: '追加投資額',
    avgReductionLabel: '平均取得単価の変化率',
    breakEvenRiseLabel: '損益分岐点までの上昇率',
    breakEvenStatusUp: '{price} から新しい平均 {avg} まで {pct}% 上昇すると損益分岐点です。',
    breakEvenStatusAbove: '{price} はすでに新しい平均 {avg} を {pct}% 上回っています。',
    breakEvenStatusFlat: '{price} は新しい平均 {avg} と同じ水準です。',
    summaryTitle: '買い増し前後の比較',
    colItem: '',
    colShares: '株数',
    colAvgPrice: '平均取得単価',
    colCost: '総取得額',
    rowCurrent: '現在の保有',
    rowAdded: '追加購入',
    rowTotal: '買い増し後',
    noteTitle: '計算の前提',
    noteBody:
      '手数料・税金・取引所費用を除いた加重平均取得単価です。損益分岐点の上昇率は入力した現在価格を基準に (新しい平均 − 現在価格) ÷ 現在価格 で計算します。買い増しは下落中の銘柄への投資額を増やす判断であり、損失を消す方法ではありません。',
    howTitle: '買い増しが取得単価を変えるしくみ',
    howBody: [
      '平均取得単価は総投資額を保有株数で割った値です。どの価格で買っても加重平均に混ざるため、購入の順序は結果に影響しません。',
      '平均より安い価格で買うと平均が下がり、損益分岐点までの上昇率が縮みます。平均より高い価格で買うと逆に上がります。',
      '損益分岐点の上昇率は今日の市場価格から計算するので、最初に買った価格ではなく、今の位置から株価があと何%上がればよいかを示します。',
    ],
    formulaTitle: '計算式',
    formulaBody:
      '新しい平均 = (現在の株数 × 現在の平均 + 追加株数 × 追加購入価格) ÷ (現在の株数 + 追加株数)\n追加株数（金額モード）= 追加投資額 ÷ 追加購入価格\n総投資額 = 現在の株数 × 現在の平均 + 追加株数 × 追加購入価格\n損益分岐点の上昇率(%) = (新しい平均 − 現在価格) ÷ 現在価格 × 100',
    tipsTitle: '買い増しの前に',
    tips: [
      '買った理由がまだ有効なときだけ買い増しましょう。そうでなければ下落中の銘柄への集中を強めるだけです。',
      '追加してよい上限金額を先に決めて、書き留めておきましょう。',
      '損益分岐点を確認しましょう。平均が少し下がっても、株価が大きく下がっていれば回復まで遠いことがあります。',
      '損失確定の売却から30日以内に買い戻すと、ウォッシュセールの規則で損失控除が認められないことがあります。',
    ],
    faq: [
      {
        q: '株を買い増した後の新しい平均取得単価はどう計算しますか？',
        a: '現在の株数 × 平均に、追加株数 × 購入価格を足し、合計株数で割ります。例：100株 $150 + 200株 $100 なら (15,000 + 20,000) ÷ 300 = 1株 $116.67 です。',
      },
      {
        q: '損益分岐点の価格はどれだけ下がりますか？',
        a: '上の例では平均が $150 から $116.67 へ 22.2% 下がります。現在価格が $105 なら、損益分岐点までの上昇率は 42.9% から 11.1% に下がります。計算機に自分の価格を入れて確認してください。',
      },
      {
        q: '買い増しは良い戦略ですか？',
        a: '平均単価は下がりますが、すでに含み損の銘柄への投資比率が上がります。投資の根拠が残っていて、リスク計画の範囲内のときだけ意味があります。回復を保証する方法ではありません。',
      },
      {
        q: '購入の順序で結果は変わりますか？',
        a: 'いいえ。平均取得単価はすべての購入の加重平均なので、$150で100株のあと$100で200株買う場合と順序を逆にしても同じ平均になります。',
      },
      {
        q: '損益分岐点までの上昇率とは何ですか？',
        a: '現在の市場価格から新しい平均取得単価までの上昇率です：(新しい平均 − 現在価格) ÷ 現在価格。マイナスなら現在価格がすでに新しい平均を上回っています。',
      },
    ],
    exampleTitle: '計算例：$150 で100株、$100 で200株を追加購入',
    exampleLede:
      '現在価格が $105 のとき $20,000 を追加すると、平均は $150 から $116.67 に下がり、損益分岐点までの上昇率は 42.9% から 11.1% に下がります。',
    relatedLinks: [
      { label: '配当・DRIP計算機', href: '/calculators/finance/dividend-calculator' },
      { label: '配当FIRE計算機', href: '/calculators/finance/dividend-fire' },
      { label: '米国キャピタルゲイン税計算機（2026）', href: '/calculators/finance/capital-gains-tax' },
      { label: '株式の複利計算機', href: '/calculators/finance/stock-compound-interest' },
      { label: '金融計算機の一覧', href: '/calculators/finance' },
    ],
  },
  es: {
    metaTitle: 'Calculadora de promedio a la baja — Nuevo promedio y punto de equilibrio',
    metaDescription:
      'Calculadora gratuita para promediar a la baja. Ingresa tus acciones actuales y tu precio promedio, más las acciones o el monto que quieres añadir, para ver el nuevo precio promedio, la inversión total y el % de subida necesario para recuperar la inversión desde el precio actual.',
    h1: 'Calculadora de promedio a la baja y punto de equilibrio',
    lede:
      'Comprar más acciones a un precio menor baja tu costo promedio y acorta el camino de vuelta al punto de equilibrio. Ingresa tu posición actual y tu compra prevista — por número de acciones o por monto — para ver el nuevo precio promedio, la inversión total y la subida necesaria desde el precio actual.',
    lede2:
      'Sirve para acciones y ETF de EE. UU., o cualquier posición cotizada en dólares. No incluye comisiones ni impuestos.',
    inputsTitle: 'Tu posición',
    modeLabel: '¿Cómo quieres añadir?',
    modeShares: 'Por acciones',
    modeAmount: 'Por monto en dólares',
    currentSharesLabel: 'Acciones que tienes',
    currentSharesHint: 'Número actual de acciones.',
    avgPriceLabel: 'Tu precio promedio',
    avgPriceHint: 'Costo medio por acción (costo total ÷ acciones).',
    addSharesLabel: 'Acciones adicionales',
    addSharesHint: 'Cuántas acciones más planeas comprar.',
    addPriceLabel: 'Precio de compra por acción',
    addPriceHint: 'Precio que pagarías por las acciones adicionales.',
    addAmountLabel: 'Inversión adicional',
    addAmountHint: 'Monto que planeas añadir al precio de compra.',
    addComputedShares: '≈ {shares} acciones a {price}',
    currentPriceLabel: 'Precio actual de mercado',
    currentPriceHint: 'Se usa para calcular la subida hasta el punto de equilibrio. Déjalo en blanco para usar el nuevo promedio.',
    headlineLabel: 'Nuevo precio promedio por acción',
    newAvgLabel: 'Nuevo precio promedio',
    totalSharesLabel: 'Acciones totales',
    totalInvestedLabel: 'Total invertido',
    addedCostLabel: 'Inversión añadida',
    avgReductionLabel: 'Cambio del precio promedio',
    breakEvenRiseLabel: 'Subida necesaria para el equilibrio',
    breakEvenStatusUp: 'Desde {price}, la acción necesita subir {pct}% para llegar a tu nuevo promedio de {avg}.',
    breakEvenStatusAbove: 'A {price}, la acción ya está {pct}% por encima de tu nuevo promedio de {avg}.',
    breakEvenStatusFlat: 'A {price}, la acción está justo en tu nuevo promedio de {avg}.',
    summaryTitle: 'Antes y después',
    colItem: '',
    colShares: 'Acciones',
    colAvgPrice: 'Precio promedio',
    colCost: 'Costo total',
    rowCurrent: 'Posición actual',
    rowAdded: 'Compra adicional',
    rowTotal: 'Tras promediar a la baja',
    noteTitle: 'Supuestos',
    noteBody:
      'Costo promedio ponderado, sin comisiones, impuestos ni tasas de bolsa. La subida hasta el equilibrio se mide contra el precio actual que ingreses: (nuevo promedio − precio actual) ÷ precio actual. Promediar a la baja añade dinero a una posición perdedora: es una decisión de tamaño, no una forma de borrar la pérdida.',
    howTitle: 'Cómo cambia tu costo al promediar a la baja',
    howBody: [
      'Tu precio promedio es el total invertido dividido por el número de acciones. Las compras a cualquier precio se mezclan en esa media ponderada; el orden de las compras no importa.',
      'Comprar por debajo de tu promedio lo baja y reduce el porcentaje de subida necesario para volver al equilibrio. Comprar por encima lo sube.',
      'La subida hasta el equilibrio se calcula desde el precio de mercado actual, así que ves cuánto tiene que subir la acción desde donde cotiza hoy, no desde tu precio original.',
    ],
    formulaTitle: 'Fórmulas usadas',
    formulaBody:
      'Nuevo promedio = (acciones actuales × promedio actual + acciones añadidas × precio de compra) ÷ (acciones actuales + acciones añadidas)\nAcciones añadidas (modo monto) = inversión adicional ÷ precio de compra\nTotal invertido = acciones actuales × promedio actual + acciones añadidas × precio de compra\nSubida hasta el equilibrio (%) = (nuevo promedio − precio actual) ÷ precio actual × 100',
    tipsTitle: 'Antes de promediar a la baja',
    tips: [
      'Promedia a la baja solo si la razón por la que compraste sigue intacta. Si no, estás concentrando más dinero en una posición que cae.',
      'Decide el máximo que estás dispuesto a añadir antes de comprar y anótalo.',
      'Mira la cifra del punto de equilibrio: una baja pequeña del promedio puede dejar una subida larga si la acción cayó mucho.',
      'Si vendes con pérdida y recompras en menos de 30 días, la regla wash sale puede impedir que deduzcas la pérdida.',
    ],
    faq: [
      {
        q: '¿Cómo calculo mi nuevo precio promedio tras comprar más acciones?',
        a: 'Multiplica tus acciones actuales por tu precio promedio, suma las nuevas acciones por el precio de compra y divide entre las acciones totales. Ejemplo: 100 acciones a $150 más 200 a $100 dan (15,000 + 20,000) ÷ 300 = $116.67 por acción.',
      },
      {
        q: '¿Cuánto baja el precio de equilibrio?',
        a: 'En el ejemplo anterior el promedio baja de $150 a $116.67, un 22.2%. Si la acción cotiza a $105, la subida necesaria para el equilibrio baja de 42.9% a 11.1%. Ingresa tus propios precios en la calculadora.',
      },
      {
        q: '¿Promediar a la baja es buena idea?',
        a: 'Baja tu costo promedio pero aumenta tu exposición a una posición que ya pierde. Solo tiene sentido si la tesis de inversión sigue vigente y la posición cabe en tu plan de riesgo. No garantiza ninguna recuperación.',
      },
      {
        q: '¿Importa el orden de las compras?',
        a: 'No. El precio promedio es una media ponderada de todas las compras: 100 acciones a $150 y luego 200 a $100 dan el mismo promedio que en orden inverso.',
      },
      {
        q: '¿Qué significa la subida necesaria para el equilibrio?',
        a: 'Es el porcentaje de aumento desde el precio actual hasta tu nuevo precio promedio: (nuevo promedio − precio actual) ÷ precio actual. Un número negativo significa que la acción ya cotiza por encima de tu nuevo promedio.',
      },
    ],
    exampleTitle: 'Ejemplo: 100 acciones a $150 y 200 más a $100',
    exampleLede:
      'La acción cotiza ahora a $105. Añadir $20,000 baja el promedio de $150 a $116.67 y la subida necesaria para el equilibrio de 42.9% a 11.1%.',
    relatedLinks: [
      { label: 'Calculadora de dividendos y DRIP', href: '/calculators/finance/dividend-calculator' },
      { label: 'Calculadora FIRE de dividendos', href: '/calculators/finance/dividend-fire' },
      { label: 'Calculadora de impuesto sobre ganancias de capital (2026)', href: '/calculators/finance/capital-gains-tax' },
      { label: 'Calculadora de interés compuesto en bolsa', href: '/calculators/finance/stock-compound-interest' },
      { label: 'Todas las calculadoras de finanzas', href: '/calculators/finance' },
    ],
  },
};
