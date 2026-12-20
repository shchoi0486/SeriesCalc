import { BarChart, Waves, Factory, Droplets, Beaker, Atom, Dna, Leaf, Brain, TestTube, Calculator as CalculatorIcon, Anchor, Wind, Sun, Cloud, Zap, Flame, DraftingCompass, Ruler, Square, Triangle, Circle, Sigma, Percent, Divide, Plus, Minus, Gamepad2, MoreHorizontal, Sparkles, Bot, FileText, Image, Wand2, Languages, Code, Mic, QrCode, Lock, Palette, GitCompare, Keyboard, Timer, Coins, Dice5, Calendar, Wifi, FileJson, FileCode, FileText as FileTextIcon, FileType, Hash, Mail, Type, Notebook, Globe, Shield, Binary, Link2, Search, Minimize2, Maximize2, ArrowLeftRight, Car, TrendingUp, Receipt, Clock, Building2, Truck, HeartPulse, Scale, Activity } from 'lucide-react';

export type Locale = 'en' | 'ko' | 'ja' | 'es';

export const calculatorCategories = [
  {
    id: 'finance',
    name: '금융',
    icon: Percent,
    emoji: '💰',
    href: '/calculators/finance',
    subcategories: [
      {
        id: 'interest-loan',
        name: '이자 및 대출 계산기',
        calculators: [
          { emoji: '🚗',  id: 'loan-interest', name: '대출 이자 계산기', href: '/calculators/finance/loan-interest' },
          { emoji: '🔄',  id: 'early-repayment-fee', name: '중도상환수수료 계산기', href: '/calculators/finance/early-repayment-fee' },
          { emoji: '⚖️',  id: 'dti', name: 'DTI 계산기', href: '/calculators/finance/dti' },
          { emoji: '⚖️',  id: 'dsr-calculator', name: 'DSR 계산기', href: '/calculators/finance/dsr-calculator', locales: ['ko'] },
          { emoji: '💰',  id: 'installment-interest', name: '할부이자 계산기', href: '/calculators/finance/installment-interest' },
          { emoji: '📈',  id: 'compound-interest', name: '복리 계산기', href: '/calculators/finance/compound-interest' },
          { emoji: '🪙',  id: 'installment-savings-monthly-compound-interest', name: '적립식 월 복리 계산기', href: '/calculators/finance/installment-savings-monthly-compound-interest' },
          { emoji: '📅',  id: 'principal-equal-amortization', name: '원금 균등상환 계산기', href: '/calculators/finance/principal-equal-amortization' },
          { emoji: '📅',  id: 'principal-and-interest-equal-repayment', name: '원리금 균등상환 계산기', href: '/calculators/finance/principal-and-interest-equal-repayment' },
          { emoji: '📅',  id: 'amortization-schedule', name: '상환 스케줄 계산기', href: '/calculators/finance/amortization-schedule' },
          { emoji: '💳',  id: 'credit-card-installment-fee', name: '신용카드 할부 수수료 계산기', href: '/calculators/finance/credit-card-installment-fee' },
          { emoji: '🚗',  id: 'auto-loan-calculator', name: '자동차 대출 계산기', href: '/calculators/finance/auto-loan-calculator', locales: ['en'] },
          { emoji: '💳',  id: 'credit-card-payoff', name: 'Credit Card Payoff Calculator', href: '/calculators/finance/credit-card-payoff', locales: ['en'] },
        ],
      },
      {
        id: 'real-estate',
        name: '부동산 계산기',
        calculators: [
          { emoji: '🏠',  id: 'mortgage-calculator', name: '주택담보대출 계산기', href: '/calculators/finance/mortgage-calculator' },
          { emoji: '🏠',  id: 'property-tax-calculator', name: '부동산세 계산기', href: '/calculators/finance/property-tax-calculator' },
          { emoji: '🏠',  id: 'jeonse-deposit-calculator', name: '전세보증금 대출 한도', href: '/calculators/finance/jeonse-deposit-calculator', locales: ['ko'] },
          { emoji: '🏠',  id: 'charter-loan-calculator', name: '전세자금대출 계산기', href: '/calculators/finance/charter-loan-calculator', locales: ['ko'] },
          { emoji: '🏠',  id: 'mortgage-piti', name: 'Mortgage PITI & PMI Calculator', href: '/calculators/finance/mortgage-piti', locales: ['en'] },
          { emoji: '🏠',  id: 'jeonse-vs-wolse', name: '전세 vs 월세 비교 계산기', href: '/calculators/finance/jeonse-vs-wolse', locales: ['ko'] },
          { emoji: '🏠',  id: 'acquisition-tax', name: '주택 취득세 계산기', href: '/calculators/finance/acquisition-tax', locales: ['ko'] },
        ],
      },
      {
        id: 'business-income',
        name: '사업소득 계산기',
        calculators: [
          { emoji: '💸',  id: 'vat-calculator', name: '부가가치세 계산기', href: '/calculators/finance/vat', locales: ['ko'] },
        ],
      },
      {
        id: 'self-employment',
        name: '자영업·1099 세금',
        calculators: [
          { emoji: '🇺🇸',  id: '1099-tax-calculator', name: '1099 Tax Calculator (US, 2026)', href: '/calculators/finance/1099-tax-calculator', locales: ['en'] },
        ],
      },
      {
        id: 'salary-income',
        name: '급여 및 소득',
        calculators: [
          { emoji: '💼',  id: 'ordinary-wage', name: '통상임금 계산기', href: '/calculators/finance/ordinary-wage', locales: ['ko'] },
          { emoji: '🛡️',  id: 'insurance', name: '4대보험 계산기', href: '/calculators/finance/insurance', locales: ['ko'] },
          { emoji: '🐖',  id: 'retirement', name: '퇴직금 계산기', href: '/calculators/finance/retirement', locales: ['ko'] },
          { emoji: '💼',  id: 'annual-leave', name: '연차 계산기', href: '/calculators/finance/annual-leave', locales: ['ko'] },
          { emoji: '💼',  id: 'net-salary-calculator', name: '급여명세서 대조 계산기', href: '/calculators/finance/net-salary-calculator', locales: ['ko'] },
          { emoji: '💼',  id: 'salary-calculator', name: '세전 연봉·월급 환산 계산기', href: '/calculators/finance/salary-calculator', locales: ['ko'] },
          { emoji: '📊',  id: 'income-tax-calculator', name: '소득세 계산기', href: '/calculators/finance/income-tax-calculator', locales: ['ko'] },
          { emoji: '📊',  id: 'rsu-tax', name: 'RSU / Equity Tax Calculator', href: '/calculators/finance/rsu-tax', locales: ['en'] },
        ],
      },
      {
        id: 'investment',
        name: '투자',
        calculators: [
          { emoji: '📈',  id: 'stock-compound-interest', name: '주식 복리 계산기', href: '/calculators/finance/stock-compound-interest' },
          { emoji: '📈',  id: 'cagr', name: 'CAGR 계산기', href: '/calculators/finance/cagr' },
          { emoji: '🪙',  id: '401k', name: '401(k) / Roth IRA Calculator', href: '/calculators/finance/401k', locales: ['en'] },
          { emoji: '💵',  id: 'dividend-calculator', name: '배당·DRIP 계산기', href: '/calculators/finance/dividend-calculator' },
          { emoji: '🔥',  id: 'dividend-fire', name: '배당 FIRE 계산기', href: '/calculators/finance/dividend-fire' },
          { emoji: '📉',  id: 'stock-average-calculator', name: '주식 물타기·본전 계산기', href: '/calculators/finance/stock-average-calculator' },
          { emoji: '🧾',  id: 'capital-gains-tax', name: '미국 양도소득세 계산기 (2026)', href: '/calculators/finance/capital-gains-tax' },
        ],
      },
      {
        id: 'savings',
        name: '예/적금',
        calculators: [
          { emoji: '🪙',  id: 'deposit-interest', name: '정기예금 이자 계산기', href: '/calculators/finance/deposit-interest' },
          { emoji: '🪙',  id: 'regular-installment-savings', name: '정기적금 계산기', href: '/calculators/finance/regular-installment-savings' },
          { emoji: '🪙',  id: 'free-installment-savings', name: '자유적금 계산기', href: '/calculators/finance/free-installment-savings' },
          { emoji: '🪙',  id: 'isa', name: 'ISA / 청년도약계좌 계산기', href: '/calculators/finance/isa', locales: ['ko'] },
        ],
      },
      {
        id: 'economic-indicators',
        name: '경제 지표',
        calculators: [
          { emoji: '📈',  id: 'inflation-calculator', name: '물가상승률 계산기', href: '/calculators/finance/inflation-calculator' },
          { emoji: '📊',  id: 'interest-rate-calculator', name: '이자율 변환 계산기', href: '/calculators/finance/interest-rate-calculator' },
        ],
      },
    ],
  },
  {
    id: 'conversion',
    name: '변환',
    icon: Ruler,
    emoji: '🔄',
    href: '/calculators/conversion',
    subcategories: [
      {
        id: 'unit-converters',
        name: '단위 변환',
        calculators: [
          { emoji: '🔄',  id: 'unit-converter', name: '통합 단위 변환기', href: '/calculators/conversion/unit-converter' },
          { emoji: '🔄',  id: 'conversion-page', name: '빠른 단위 변환', href: '/calculators/conversion' },
          { emoji: '💾',  id: 'data-size-converter', name: '데이터 크기 변환', href: '/calculators/conversion/data-size-converter' },
          { emoji: '📏',  id: 'distance-converter', name: '거리 변환', href: '/calculators/conversion/distance-converter' },
          { emoji: '💨',  id: 'speed-converter', name: '속도 변환', href: '/calculators/conversion/speed-converter' },
          { emoji: '⚖️',  id: 'weight-converter', name: '무게 변환', href: '/calculators/conversion/weight-converter' },
          { emoji: '🪣',  id: 'volume-converter', name: '부피 변환', href: '/calculators/conversion/volume-converter' },
          { emoji: '⚡',  id: 'energy-converter', name: '에너지 변환', href: '/calculators/conversion/energy-converter' },
          { emoji: '🔌',  id: 'power-converter', name: '전력 변환', href: '/calculators/conversion/power-converter' },
          { emoji: '👟',  id: 'korean-shoe-size-converter', name: '한국 신발 사이즈 변환', href: '/calculators/conversion/korean-shoe-size-converter', locales: ['ko'] },
          { emoji: '👕',  id: 'korean-clothing-size-converter', name: '한국 의류 사이즈 변환', href: '/calculators/conversion/korean-clothing-size-converter', locales: ['ko'] },
        ],
      },
      {
        id: 'special-converters',
        name: '특수 변환',
        calculators: [
          { emoji: '💱',  id: 'currency-converter', name: '환율 변환', href: '/calculators/conversion/currency-converter' },
          { emoji: '🕐',  id: 'timezone-converter', name: '시간대 변환', href: '/calculators/conversion/timezone-converter' },
        ],
      },
    ],
  },
  {
    id: 'life',
    name: '일상',
    icon: Sun,
    emoji: '🧺',
    href: '/calculators/life',
    subcategories: [
      {
        id: 'health',
        name: '건강 계산기',
        calculators: [
          { emoji: '🧍',  id: 'bmi-calculator', name: 'BMI 계산기', href: '/calculators/life/bmi-calculator' },
          { emoji: '🔥',  id: 'bmr-calculator', name: '기초대사량 계산기', href: '/calculators/life/bmr-calculator' },
          { emoji: '⚖️',  id: 'weight-loss-calculator', name: '체중 감량 계산기', href: '/calculators/life/weight-loss' },
          { emoji: '🔥',  id: 'calorie-calculator', name: '칼로리 계산기', href: '/calculators/life/calorie-calculator' },
          { emoji: '📊',  id: 'body-fat-calculator', name: '체지방율 계산기', href: '/calculators/life/body-fat-calculator' },
          { emoji: '⚖️',  id: 'ideal-weight-calculator', name: '이상체중 계산기', href: '/calculators/life/ideal-weight-calculator' },
          { emoji: '⏱️',  id: 'pace-calculator', name: '페이스 계산기', href: '/calculators/life/pace-calculator' },
          { emoji: '🤰',  id: 'due-date-calculator', name: '출산 예정일 계산기', href: '/calculators/life/due-date-calculator' },
        ],
      },
      {
        id: 'date-time',
        name: '날짜/시간 계산기',
        calculators: [
          { emoji: '🎂',  id: 'korean-age-calculator', name: '한국 나이 계산기', href: '/calculators/life/korean-age' },
          { emoji: '💗',  id: 'anniversary-calculator', name: '기념일 계산기', href: '/calculators/life/anniversary' },
          { emoji: '📆',  id: 'date-difference-calculator', name: '날짜 차이 계산기', href: '/calculators/life/date-difference' },
          { emoji: '⏳',  id: 'countdown-timer', name: '카운트다운 타이머', href: '/calculators/life/countdown-timer' },
          { emoji: '🎉',  id: 'holiday-calendar', name: '휴일 캘린더', href: '/calculators/life/holiday-calendar' },
          { emoji: '⏰',  id: 'time-calculator', name: '시간 덧셈/뺄셈', href: '/calculators/life/time-calculator' },
          { emoji: '⏰',  id: 'hours-calculator', name: '근무시간 계산기', href: '/calculators/life/hours-calculator', locales: ['ko'] },
        ],
      },
      {
        id: 'shopping',
        name: '쇼핑 계산기',
        calculators: [
          { emoji: '🏷️',  id: 'discount-calculator', name: '할인율 계산기', href: '/calculators/life/discount-calculator' },
          { emoji: '💸',  id: 'sales-tax-calculator', name: '부가세 포함 가격 계산기', href: '/calculators/life/sales-tax-calculator', locales: ['ko'] },
        ],
      },
      {
        id: 'logistics',
        name: '물류',
        icon: Anchor,
        calculators: [
          { emoji: '📦',  id: 'cbm-calculator', name: 'CBM 계산기', href: '/calculators/life/logistics/cbm-calculator' },
          { emoji: '🚚',  id: 'moving-cost-calculator', name: '이사 비용 계산기', href: '/calculators/life/moving-cost-calculator', locales: ['ko'] },
        ],
      },
      {
        id: 'utility-tools',
        name: '유틸리티 도구',
        calculators: [
          { emoji: '📲',  id: 'qr-generator', name: 'QR 코드 생성기', href: '/calculators/life/qr-generator' },
          { emoji: '🔐',  id: 'password-generator', name: '비밀번호 생성기', href: '/calculators/life/password-generator' },
          { emoji: '🎨',  id: 'color-picker', name: '색상 선택기', href: '/calculators/life/color-picker' },
          { emoji: '📝',  id: 'text-difference', name: '텍스트 차이 비교', href: '/calculators/life/text-difference' },
          { emoji: '💨',  id: 'typing-speed', name: '타이핑 속도 테스트', href: '/calculators/life/typing-speed' },
          { emoji: '🪙',  id: 'coin-flip', name: '동전 던지기', href: '/calculators/life/coin-flip' },
          { emoji: '🎲',  id: 'virtual-dice', name: '가상 주사위', href: '/calculators/life/virtual-dice' },
          { emoji: '🗒️',  id: 'notepad', name: '메모장', href: '/calculators/life/notepad' },
        ],
      },
    ],
  },
  {
    id: 'science',
    name: '과학',
    icon: Atom,
    emoji: '🔬',
    href: '/calculators/science',
    subcategories: [
      {
        id: 'physics',
        name: '물리 계산기',
        calculators: [
          { emoji: '💨',  id: 'velocity-calculator', name: '속도 계산기', href: '/calculators/science/velocity-calculator' },
          { emoji: '⚡',  id: 'kinetic-energy-calculator', name: '운동 에너지 계산기', href: '/calculators/science/kinetic-energy-calculator' },
          { emoji: '🔧',  id: 'torque-calculator', name: '토크 계산기', href: '/calculators/science/torque-calculator' },
          { emoji: '💪',  id: 'force-calculator', name: '힘 계산기', href: '/calculators/science/force-calculator' },
        ],
      },
      {
        id: 'chemistry',
        name: '화학 계산기',
        calculators: [
          { emoji: '🧪',  id: 'molarity-calculator', name: '몰농도 계산기', href: '/calculators/science/molarity-calculator' },
        ],
      },
      {
        id: 'math',
        name: '수학 계산기',
        calculators: [
          { emoji: '📊',  id: 'percentage-calculator', name: '퍼센트 계산기', href: '/calculators/science/percentage-calculator' },
          { emoji: '➗',  id: 'fraction-calculator', name: '분수 계산기', href: '/calculators/science/fraction-calculator' },
          { emoji: '📐',  id: 'triangle-calculator', name: '삼각형 계산기', href: '/calculators/science/triangle-calculator' },
          { emoji: '📊',  id: 'standard-deviation-calculator', name: '표준편차 계산기', href: '/calculators/science/standard-deviation-calculator' },
        ],
      },
    ],
  },
  {
    id: 'engineering',
    name: '엔지니어링',
    icon: DraftingCompass,
    emoji: '👷',
    href: '/calculators/engineering',
    subcategories: [
      {
        id: 'mechanical',
        name: '기계 공학',
        calculators: [
          { emoji: '🪂',  id: 'free-fall', name: '자유 낙하 계산기', href: '/calculators/engineering/free-fall' },
          { emoji: '📐',  id: 'beam-deflection', name: '빔 처짐 계산기', href: '/calculators/engineering/beam-deflection' },
          { emoji: '🌀',  id: 'spring-rate', name: '스프링 상수 계산기', href: '/calculators/engineering/spring-rate' },
          { emoji: '⚙️',  id: 'gear-ratio', name: '기어비 계산기', href: '/calculators/engineering/gear-ratio' },
          { emoji: '🛞',  id: 'bearing-life', name: '베어링 수명 (L10) 계산기', href: '/calculators/engineering/bearing-life' },
          { emoji: '🔌',  id: 'torque-power', name: '토크 및 동력 계산기', href: '/calculators/engineering/torque-power' },
          { emoji: '🌀',  id: 'centrifuge', name: '원심 분리기 (RCF) 계산기', href: '/calculators/engineering/centrifuge' },
        ],
      },
      {
        id: 'civil-structural',
        name: '토목 및 구조 공학',
        calculators: [
          { emoji: '🌬️',  id: 'asce7-wind-load', name: 'ASCE 7 풍하중 계산기', href: '/calculators/engineering/asce7-wind-load' },
          { emoji: '🌬️',  id: 'korean-wind-load', name: '한국 풍하중 계산기 (KDS)', href: '/calculators/engineering/korean-wind-load', locales: ['ko'] },
          { emoji: '🔩',  id: 'stress-strain', name: '응력 및 변형률 계산기', href: '/calculators/engineering/stress-strain' },
          { emoji: '🏗️',  id: 'euler-buckling', name: '오일러 좌굴 하중 계산기', href: '/calculators/engineering/euler-buckling' },
          { emoji: '🌊',  id: 'mannings-equation', name: '매닝의 방정식 (개수로 유동)', href: '/calculators/engineering/mannings-equation' },
          { emoji: '🌊',  id: 'hydraulic-jump', name: '수력 도약 계산기', href: '/calculators/engineering/hydraulic-jump' },
          { emoji: '📐',  id: 'moment-of-inertia', name: '단면 2차 모멘트 계산기', href: '/calculators/engineering/moment-of-inertia' },
        ],
      },
      {
        id: 'fluid-mechanics',
        name: '유체 역학',
        calculators: [
          { emoji: '💧',  id: 'npsh', name: 'NPSH 계산기', href: '/calculators/engineering/npsh' },
          { emoji: '🔌',  id: 'pump-power', name: '펌프 동력 계산기', href: '/calculators/engineering/pump-power' },
          { emoji: '💧',  id: 'pump-affinity', name: '펌프 상사법칙 계산기', href: '/calculators/engineering/pump-affinity' },
          { emoji: '💨',  id: 'specific-speed', name: '펌프 비속도 (Ns) 계산기', href: '/calculators/engineering/specific-speed' },
          { emoji: '🪣',  id: 'tank-volume', name: '탱크 용량 계산기', href: '/calculators/engineering/tank' },
          { emoji: '🛠️',  id: 'pipe-friction', name: '파이프 마찰 손실 계산기', href: '/calculators/engineering/pipe-friction' },
          { emoji: '🌊',  id: 'reynolds-number', name: '레이놀즈 수 계산기', href: '/calculators/engineering/reynolds-number' },
          { emoji: '🌊',  id: 'bernoulli', name: '베르누이 방정식 계산기', href: '/calculators/engineering/bernoulli' },
          { emoji: '💥',  id: 'water-hammer', name: '수격 현상 (Water Hammer) 계산기', href: '/calculators/engineering/water-hammer' },
          { emoji: '💧',  id: 'orifice-flow', name: '오리피스 유량 계산기', href: '/calculators/engineering/orifice-flow' },
          { emoji: '🌀',  id: 'cyclone-efficiency', name: '사이클론 분리기 효율 계산기', href: '/calculators/engineering/cyclone-efficiency' },
          { emoji: '🌍',  id: 'iso-2533-atmosphere', name: 'ISO 2533 표준 대기 계산기', href: '/calculators/engineering/iso-2533-atmosphere' },
          { emoji: '🌡️',  id: 'pressure-converter', name: '압력 단위 변환기', href: '/calculators/engineering/pressure-converter' },
          { emoji: '💧',  id: 'flow-rate-converter', name: '유량 단위 변환기', href: '/calculators/engineering/flow-rate-converter' },
          { emoji: '💧',  id: 'water-density', name: '물 밀도 계산기 (온도 의존)', href: '/calculators/engineering/water-density' },
          { emoji: '⚖️',  id: 'specific-gravity', name: '비중 계산기', href: '/calculators/engineering/specific-gravity' },
        ],
      },
      {
        id: 'piping',
        name: '배관 및 압력용기',
        calculators: [
          { emoji: '🛠️',  id: 'iso-1127-pipe', name: 'ISO 1127 스텐레스 배관 계산기', href: '/calculators/engineering/iso-1127-pipe' },
          { emoji: '🌡️',  id: 'din-10220-pipe', name: 'DIN EN 10220 강관 파열 압력 계산기', href: '/calculators/engineering/din-10220-pipe' },
          { emoji: '🌡️',  id: 'asme-b313', name: 'ASME B31.3 배관 두께/압력 계산기', href: '/calculators/engineering/asme-b313' },
          { emoji: '🛠️',  id: 'barlows-formula', name: '바를로 공식 계산기', href: '/calculators/engineering/barlows-formula' },
          { emoji: '🌡️',  id: 'asme-section-viii', name: 'ASME Sec VIII 압력용기 계산기', href: '/calculators/engineering/asme-section-viii' },
          { emoji: '🛢️',  id: 'api-650-tank', name: 'API 650 탱크 두께 계산기', href: '/calculators/engineering/api-650-tank' },
          { emoji: '🛠️',  id: 'pipe-sizing', name: '배관 사이즈 계산기', href: '/calculators/engineering/pipe-sizing' },
        ],
      },
      {
        id: 'thermodynamics',
        name: '열역학',
        icon: Flame,
        calculators: [
          { emoji: '🔥',  id: 'heat-transfer', name: '열전도 계산기', href: '/calculators/engineering/heat-transfer' },
          { emoji: '🔥',  id: 'radiation-heat', name: '복사 열전달 계산기', href: '/calculators/engineering/radiation-heat' },
          { emoji: '🔥',  id: 'carnot-efficiency', name: '카르노 효율 계산기', href: '/calculators/engineering/carnot-efficiency' },
          { emoji: '🔥',  id: 'u-value', name: '열관류율 (U-Value) 계산기', href: '/calculators/engineering/u-value' },
          { emoji: '🌡️',  id: 'lmtd', name: '대수평균온도차 (LMTD) 계산기', href: '/calculators/engineering/lmtd' },
          { emoji: '🌡️',  id: 'tube-pressure-drop', name: '열교환기 튜브 압력 강하 계산기', href: '/calculators/engineering/tube-pressure-drop' },
          { emoji: '🔥',  id: 'heat-capacity', name: '열용량 계산기', href: '/calculators/engineering/heat-capacity' },
          { emoji: '💧',  id: 'dew-point', name: '이슬점 계산기', href: '/calculators/engineering/dew-point' },
          { emoji: '🔥',  id: 'convection-heat-transfer', name: '대류 열전달 계수 계산기', href: '/calculators/engineering/convection-heat-transfer' },
        ],
      },
      {
        id: 'acoustics',
        name: '음향 및 진동',
        calculators: [
          { emoji: '📏',  id: 'sound-pressure', name: '음압 레벨 (SPL) 거리 계산기', href: '/calculators/engineering/sound-pressure' },
        ],
      },
      {
        id: 'hvac',
        name: '공기조화 (HVAC)',
        icon: Wind,
        calculators: [
          { emoji: '🔥',  id: 'sensible-heat', name: '현열 부하 계산기', href: '/calculators/engineering/sensible-heat' },
          { emoji: '💧',  id: 'psychrometric', name: '사이크로메트릭 (공기선도) 계산기', href: '/calculators/engineering/psychrometric' },
          { emoji: '💧',  id: 'cooling-tower', name: '쿨링타워 (냉각탑) 설계 계산기', href: '/calculators/engineering/cooling-tower' },
          { emoji: '🌬️',  id: 'duct-friction', name: '공기 덕트 마찰 손실 계산기', href: '/calculators/engineering/duct-friction' },
        ],
      },
      {
        id: 'electrical',
        name: '전기 공학',
        calculators: [
          { emoji: '🔌',  id: 'ohms-law', name: '옴의 법칙 계산기', href: '/calculators/engineering/ohms-law' },
          { emoji: '🔋',  id: 'voltage-drop', name: '전압 강하 계산기', href: '/calculators/engineering/voltage-drop' },
          { emoji: '🔌',  id: 'rc-circuit', name: 'RC 회로 시정수 계산기', href: '/calculators/engineering/rc-circuit' },
          { emoji: '🔌',  id: 'ac-power', name: '교류 전력 계산기', href: '/calculators/engineering/ac-power' },
          { emoji: '🔌',  id: 'wire-gauge', name: '와이어 게이지 (AWG) 계산기', href: '/calculators/engineering/wire-gauge' },
        ],
      },
      {
        id: 'chemical',
        name: '화학 공학',
        calculators: [
          { emoji: '💨',  id: 'ideal-gas', name: '이상기체 상태방정식 계산기', href: '/calculators/engineering/ideal-gas' },
          { emoji: '⚖️',  id: 'api-gravity', name: 'API 비중 계산기', href: '/calculators/engineering/api-gravity' },
        ],
      },
      {
        id: 'material',
        name: '재질',
        icon: Beaker,
        calculators: [
          { emoji: '⚖️',  id: 'comparison', name: '재질 물성 비교', href: '/calculators/engineering/material-comparison' },
          { emoji: '🧪',  id: 'corrosion-compatibility', name: '부식성 호환성 비교', href: '/calculators/engineering/corrosion-compatibility' },
          { emoji: '🔥',  id: 'thermal-expansion', name: '열팽창 계산기', href: '/calculators/engineering/thermal-expansion' },
        ],
      },
    ],
  },
  {
    id: 'ai-tools',
    name: 'AI 도구',
    icon: Sparkles,
    emoji: '🤖',
    href: '/calculators/ai-tools',
    subcategories: [
      {
        id: 'text-tools',
        name: '텍스트 도구',
        calculators: [
          { emoji: '✂️',  id: 'text-summarizer', name: '텍스트 요약 도구', href: '/calculators/ai-tools/text-summarizer' },
          { emoji: '📄',  id: 'lorem-ipsum-generator', name: '로렘 Ipsum 생성기', href: '/calculators/ai-tools/lorem-ipsum-generator' },
        ],
      },
      {
        id: 'image-tools',
        name: '이미지 도구',
        calculators: [
          { emoji: '🖼️',  id: 'image-resizer', name: '이미지 리사이저', href: '/calculators/ai-tools/image-resizer' },
          { emoji: '🖼️',  id: 'image-converter', name: '이미지 변환', href: '/calculators/ai-tools/image-converter' },
        ],
      },
      {
        id: 'code-tools',
        name: '코드 도구',
        calculators: [
          { emoji: '📋',  id: 'json-generator', name: 'JSON 생성기', href: '/calculators/ai-tools/json-generator' },
          { emoji: '📋',  id: 'xml-generator', name: 'XML 생성기', href: '/calculators/ai-tools/xml-generator' },
          { emoji: '📋',  id: 'yaml-generator', name: 'YAML 생성기', href: '/calculators/ai-tools/yaml-generator' },
          { emoji: '✨',  id: 'json-prettifier', name: 'JSON 예쁘게', href: '/calculators/ai-tools/json-prettifier' },
          { emoji: '🗜️',  id: 'json-minifier', name: 'JSON 축소', href: '/calculators/ai-tools/json-minifier' },
          { emoji: '🔡',  id: 'base64-encoder', name: 'Base64 인코더', href: '/calculators/ai-tools/base64-encoder' },
          { emoji: '🔡',  id: 'base64-decoder', name: 'Base64 디코더', href: '/calculators/ai-tools/base64-decoder' },
          { emoji: '🔗',  id: 'url-encoder', name: 'URL 인코더', href: '/calculators/ai-tools/url-encoder' },
          { emoji: '🔗',  id: 'url-decoder', name: 'URL 디코더', href: '/calculators/ai-tools/url-decoder' },
          { emoji: '📻',  id: 'morse-code', name: '모스 부호 변환', href: '/calculators/ai-tools/morse-code' },
        ],
      },
      {
        id: 'productivity',
        name: '생산성 도구',
        calculators: [
          { emoji: '🤖',  id: 'prompt-generator', name: '프롬프트 생성기', href: '/calculators/ai-tools/prompt-generator' },
          { emoji: '💻',  id: 'code-explainer', name: '코드 설명기', href: '/calculators/ai-tools/code-explainer' },
          { emoji: '🗒️',  id: 'meeting-notes', name: '회의록 작성기', href: '/calculators/ai-tools/meeting-notes' },
        ],
      },
    ],
  },
  {
    id: 'game',
    name: '게임',
    icon: Gamepad2,
    emoji: '🎮',
    href: '/calculators/game',
    subcategories: [
      {
        id: 'rpg',
        name: 'RPG 도우미',
        calculators: [
          { emoji: '⚔️',  id: 'dps-calculator', name: 'DPS 계산기', href: '/calculators/game/dps-calculator' },
        ],
      },
    ],
  },
  {
    id: 'others',
    name: '기타',
    icon: MoreHorizontal,
    emoji: '📦',
    href: '/calculators/others',
    subcategories: [
      {
        id: 'generators',
        name: '생성기',
        calculators: [
          { emoji: '🔢',  id: 'random-number-generator', name: '랜덤 숫자 생성기', href: '/calculators/others/random-number-generator' },
          { emoji: '🔥',  id: 'random-string-generator', name: '랜덤 문자열 생성기', href: '/calculators/others/random-string-generator' },
          { emoji: '📧',  id: 'random-email-generator', name: '랜덤 이메일 생성기', href: '/calculators/others/random-email-generator' },
          { emoji: '🧾',  id: 'invoice-generator', name: '인보이스 생성기', href: '/calculators/others/invoice-generator' },
        ],
      },
      {
        id: 'network',
        name: '네트워크',
        calculators: [
          { emoji: '💨',  id: 'internet-speed-test', name: '인터넷 속도 테스트', href: '/calculators/others/internet-speed-test' },
          { emoji: '🌐',  id: 'ip-lookup', name: 'IP 주소 조회', href: '/calculators/others/ip-lookup' },
          { emoji: '🕸️',  id: 'subnet-calculator', name: '서브넷 계산기', href: '/calculators/others/subnet-calculator' },
        ],
      },
    ],
  },
];

export const calculators = {
  engineering: [
    {
      id: 'tank',
      name: 'Tank 계산기',
      description: '탱크의 부피, 용량 및 관련 수치를 계산합니다.',
      href: '/calculators/engineering/tank',
      icon: '🛢️',
      popular: true,
    },
    {
      id: 'npsh',
      name: 'NPSH 계산기',
      description: '펌프의 유효흡입수두(NPSH)를 계산하여 캐비테이션을 방지합니다.',
      href: '/calculators/engineering/npsh',
      icon: '💧',
      popular: true,
    },
    {
      id: 'pump-power',
      name: '펌프 동력 계산기',
      description: '펌프 작동에 필요한 동력을 계산합니다.',
      href: '/calculators/engineering/pump-power',
      icon: '⚡',
      popular: true,
    },
    { emoji: '🪵', 
      id: 'lumber-calculator',
      name: '목재 계산기',
      description: '보드 피트, 선형 피트 등 목재 수량을 계산합니다.',
      href: '/lumber-calculator',
    },
    {
      id: 'pipe-friction',
      name: '파이프 마찰 손실 계산기',
      description: 'Darcy-Weisbach 공식을 사용하여 배관 내 유체의 마찰 손실 수두를 계산합니다.',
      href: '/calculators/engineering/pipe-friction',
      icon: '🚰',
    },
    {
      id: 'beam-deflection',
      name: '빔 처짐 계산기',
      description: '외팔보(Cantilever)의 하중에 따른 처짐량과 굽힘 모멘트를 계산합니다.',
      href: '/calculators/engineering/beam-deflection',
      icon: '🏗️',
    },
  ],
  finance: [
    {
      id: 'vat',
      name: '부가가치세 계산기',
      description: '공급가액과 합계금액을 기준으로 부가세를 계산합니다.',
      href: '/calculators/finance/vat',
      icon: '🧾',
      popular: true,
    },
  ],
  // 다른 카테고리 및 계산기들...
};

export const popularCalculators = Object.values(calculators)
  .flat()
  .filter(calc => calc.popular)
  .slice(0, 8);