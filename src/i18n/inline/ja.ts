// 日本語 인라인 문자열: { '<calculator-id>': { '<English>': '翻訳' } }
// 페이지 JSX 안에 직접 박힌 문구를 영어 원문 키로 찾는다(없으면 영어 폴백).
const jaInline: Record<string, Record<string, string>> = {
  'compound-interest': {
    'Monthly compound savings calculation complete.': '複利の計算が完了しました。',
    ' KRW': ' 円',
  },
  'deposit-interest': {
    ' KRW': ' 円',
  },
  'loan-interest': {
    'Calculation complete.': '計算が完了しました。',
    'Please check your input values.': '入力値を確認してください。',
    'Repayment type': '返済方式',
    'First month': '初回',
    'Last month': '最終回',
    'Total interest': '利息合計',
    'Equal payment': '元利均等',
    'Equal principal': '元金均等',
    'Bullet (interest paid monthly)': '元金一括（毎月利息のみ）',
    'Compare three repayment methods at the same rate': '同じ金利で3つの返済方式を比較',
    Sources: '出典',
    'Guide to equal-payment and equal-principal loans': '元利均等・元金均等の返済ガイド',
    '$506.69': '506.69 ドル',
    '$82,406.71': '82,406.71 ドル',
    '$652.78': '652.78 ドル',
    '$278.82': '278.82 ドル',
    '$67,687.50': '67,687.50 ドル',
    '$375.00': '375.00 ドル',
    '$100,375.00': '100,375.00 ドル',
    '$135,000.00': '135,000.00 ドル',
  },
  'date-difference': {
    ' yr': '年',
    ' mo': 'か月',
    ' d': '日',
    ' days': '日間',
    'Date Difference Calculator': '日付の差計算機',
    'Calculate the period between two dates.': '2つの日付の間の期間を計算します。',
  },
  anniversary: {
    days: '日',
    wks: '週',
    'Anniversary Calculator': '記念日計算機',
    'Calculate how much time has passed since your special day.': '大切な日からどれだけ経ったかを計算します。',
  },
  'bmi-calculator': {
    'Quickly check your current weight status with the Body Mass Index (BMI).': '身長と体重からBMIを計算し、現在の体格の目安を確認します。',
    'BMI Calculator': 'BMI計算機',
  },
  'bmr-calculator': {
    'Calculate your Basal Metabolic Rate (BMR) and daily energy expenditure (TDEE) by activity level using the Mifflin-St Jeor equation.': 'Mifflin-St Jeor 式で基礎代謝量（BMR）と、活動量別の1日推定消費カロリー（TDEE）を計算します。',
    'BMR Calculator': '基礎代謝（BMR）計算機',
  },
  'json-prettifier': {
    Indentation: 'インデント',
  },
  'json-minifier': {
    Minify: '圧縮',
    'Gzip Compression': 'gzip圧縮',
  },
  'json-generator': {
    'Key-Value Pair': 'キーと値の組',
  },
  'unit-converter': {
    'Select unit to convert from': '変換元の単位を選択',
  },
  'data-size-converter': {
    'What is the difference between binary (1024) and decimal (1000)?': '2進（1024）と10進（1000）の違いは何ですか。',
    'How do GB and GiB differ?': 'GBとGiBはどう違いますか。',
    'Why does storage show less capacity than advertised?': '記憶装置の容量が表示より少なく見えるのはなぜですか。',
    'What is the difference between a bit and a byte?': 'ビットとバイトの違いは何ですか。',
    'How do I convert between data units?': 'データの単位はどう換算しますか。',
    'Computers use powers of two, so 1 KB = 1,024 bytes (binary). In contrast, storage manufacturers often use 1 KB = 1,000 bytes (decimal), so the same capacity can be shown with different numbers.': 'コンピューターは2の累乗で計算するため 1 KB = 1,024 バイト（2進）です。一方、記憶装置の製造元は 1 KB = 1,000 バイト（10進）で表記することが多く、同じ容量でも数字が変わって見えます。',
    'GB is 1,000,000,000 bytes (decimal), while GiB is 1,073,741,824 bytes (binary). 1 GiB ≈ 1.074 GB, and operating systems often display GiB but call it GB.': 'GBは10進で10億バイト、GiBは2進で 1,073,741,824 バイトです。1 GiB ≈ 1.074 GB で、OSはGiBを表示しながらGBと呼ぶことがよくあります。',
    'Manufacturers list capacity in decimal (1 GB = 1,000 MB), but operating systems calculate and display in binary (1 GB = 1,024 MB), so the displayed capacity appears smaller than advertised.': '製造元は10進（1 GB = 1,000 MB）で表記しますが、OSは2進（1 GB = 1,024 MB）で計算・表示するため、実際の表示容量は広告より小さく見えます。',
    'A bit is the smallest unit of information representing 0 or 1, and a byte consists of 8 bits. File sizes are usually shown in bytes, while network speeds are often shown in bits (e.g., Mbps).': 'ビットは0か1を表す最小単位で、バイトは8ビットです。ファイルサイズはバイト、通信速度はビット（例：Mbps）で表すことが多いです。',
    'Divide by 1,024 to go to a larger unit and multiply by 1,024 to go to a smaller unit. For example, 2,048 MB divided by 1,024 equals 2 GB.': '大きい単位へは1,024で割り、小さい単位へは1,024を掛けます。例えば 2,048 MB ÷ 1,024 = 2 GB です。',
  },
};

export default jaInline;
