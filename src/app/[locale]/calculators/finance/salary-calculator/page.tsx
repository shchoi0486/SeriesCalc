import type { Metadata } from 'next';
import { buildCalculatorMetadata } from '@/lib/calculatorSeo';
import FaqItem from '@/components/calculators/FaqItem';
import CalculatorClient from './SalaryCalculatorClient';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return buildCalculatorMetadata(params.locale, '/calculators/finance/salary-calculator', 'finance', 'salary-calculator');
}

export default function SalaryConverterPage({ params }: { params: { locale: string } }) {
  const L = (ko: string, en: string) => params.locale === 'ko' ? ko : en;

  const faq = [
    {
      q: L('세후 실수령액도 알 수 있나요?', 'Does this show take-home pay after tax?'),
      a: L(
        '아니요. 이 계산기는 세전 금액끼리만 환산합니다. 세금과 4대보험을 뺀 실수령액은 급여 계산기에서 확인하고, 이미 받은 급여명세서와 비교하려면 급여명세서 대조 계산기를 사용하세요.',
        'No. This tool converts gross amounts only. For pay after tax and insurance, use the payroll calculator; to check an actual payslip, use the payslip reconciliation calculator.',
      ),
    },
    {
      q: L('왜 12로 나누나요?', 'Why divide by 12?'),
      a: L(
        '월 급여를 1년에 12번 지급하는 계약을 기준으로 하기 때문입니다. 상여금이나 성과급이 따로 지급되는 계약이라면 연봉을 12로 나눈 값은 평균일 뿐, 매달 받는 금액과는 다릅니다.',
        'The conversion assumes pay is made 12 times a year. If a bonus is paid separately, annual pay divided by 12 is only an average, not the amount paid each month.',
      ),
    },
    {
      q: L('만원 단위 소수점은 왜 입력할 수 있나요?', 'Why can I enter decimals in 10,000 KRW units?'),
      a: L(
        '연봉을 12로 나누면 4,166,667원처럼 원 단위 아래에 소수가 생깁니다. 이런 값을 416.6667만원처럼 그대로 넣을 수 있도록 소수 네 자리까지 입력을 받습니다. 소수 넷째 자리에서 반올림되므로 원 단위까지 정확히 맞지는 않을 수 있습니다.',
        'Dividing annual pay by 12 often produces fractions of a won. Four decimal places let you enter values such as 416.6667 (in 10,000 KRW units). The value is rounded at the fourth decimal, so it may differ from the exact won amount.',
      ),
    },
    {
      q: L('식대나 차량 지원금도 포함된 금액인가요?', 'Are meal or car allowances included?'),
      a: L(
        '이 도구는 입력한 숫자만 환산합니다. 어떤 항목이 연봉에 포함되어 있는지는 근로계약서와 회사 규정으로 확인해야 합니다.',
        'This tool converts the number you enter. Whether allowances are part of your annual pay is set by your employment contract and company policy.',
      ),
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <CalculatorClient infoSection={{
        calculatorDescription: (
          <>
            <p>{L(
              '세전 연봉과 세전 월급을 서로 바꿔 보는 도구입니다. 여기서 말하는 금액은 모두 세금과 4대보험을 빼기 전 금액이고, 월급으로 환산한 값은 1년 12회 지급을 가정한 평균입니다.',
              'Convert gross annual pay into gross monthly pay and back. Every amount here is before tax and insurance deductions, and the monthly figure assumes 12 payments a year.',
            )}</p>
            <p className="mt-3">{L(
              '실제로 통장에 들어오는 금액은 공제 후 금액이라 이 결과보다 적습니다. 세후 금액이 필요하면 급여 계산기를, 이미 받은 급여명세서와 맞춰 보려면 급여명세서 대조 계산기를 사용하세요.',
              'Take-home pay is lower because deductions are subtracted. Use the payroll calculator for pay after deductions, or the payslip reconciliation calculator to check an actual payslip.',
            )}</p>
          </>
        ),
        howToUse: (
          <ol className="list-decimal space-y-2 pl-5">
            <li>{L('위쪽에서 기준을 고릅니다. 연봉을 알고 있으면 연봉, 월급을 알고 있으면 월급을 선택합니다.', 'Choose the basis: annual pay if you know the yearly figure, monthly pay if you know the monthly figure.')}</li>
            <li>{L('금액을 만원 단위로 입력합니다. 예를 들어 연봉 5,000만원은 5000, 월급 400만원은 400입니다.', 'Enter the amount in 10,000 KRW units: 5000 for 50,000,000 KRW a year, 400 for 4,000,000 KRW a month.')}</li>
            <li>{L('환산하기를 누르면 반대쪽 금액이 원 단위까지 표시됩니다.', 'Press convert and the equivalent amount appears, rounded to the won.')}</li>
          </ol>
        ),
        calculationFormula: (
          <ul className="list-disc space-y-2 pl-5">
            <li>{L('세전 월급 = 세전 연봉 ÷ 12', 'Gross monthly pay = gross annual pay ÷ 12')}</li>
            <li>{L('세전 연봉 = 세전 월급 × 12', 'Gross annual pay = gross monthly pay × 12')}</li>
            <li>{L('표시 금액은 원 단위에서 반올림합니다. 50,000,000원 ÷ 12 = 4,166,666.67원이므로 4,166,667원으로 표시됩니다.', 'Displayed amounts are rounded to the nearest won: 50,000,000 ÷ 12 = 4,166,666.67, shown as 4,166,667.')}</li>
          </ul>
        ),
        workedExamples: (
          <ul className="list-disc space-y-2 pl-5">
            <li>{L('세전 연봉 5,000만원 → 50,000,000원 ÷ 12 = 4,166,666.67원 → 세전 월평균 4,166,667원', 'Gross annual 50,000,000 KRW → 50,000,000 ÷ 12 = 4,166,666.67 → 4,166,667 KRW a month')}</li>
            <li>{L('세전 월급 400만원 → 4,000,000원 × 12 = 세전 연봉 48,000,000원', 'Gross monthly 4,000,000 KRW → × 12 = 48,000,000 KRW a year')}</li>
            <li>{L('세전 연봉 3,600만원 → 36,000,000원 ÷ 12 = 세전 월평균 3,000,000원 (나누어떨어지는 경우)', 'Gross annual 36,000,000 KRW → ÷ 12 = 3,000,000 KRW a month (divides evenly)')}</li>
            <li>{L('세전 연봉 5,500만원 → 55,000,000원 ÷ 12 = 4,583,333.33원 → 세전 월평균 4,583,333원', 'Gross annual 55,000,000 KRW → ÷ 12 = 4,583,333.33 → 4,583,333 KRW a month')}</li>
          </ul>
        ),
        usefulTips: (
          <ul className="list-disc space-y-2 pl-5">
            <li>{L('상여금이 연봉에 포함되어 있다면 ÷12 결과는 평균입니다. 평소 월급을 비교할 때는 계약서에서 기본급과 상여금을 나눠서 확인하세요.', 'If a bonus is included in annual pay, dividing by 12 gives an average. Check base pay and bonus separately in your contract when comparing monthly pay.')}</li>
            <li>{L('계약이 "연봉 ÷ 12"인지, "월급 × 12 + 별도 상여"인지에 따라 같은 연봉이라도 매달 받는 금액이 달라집니다.', 'Whether the contract says "annual ÷ 12" or "monthly × 12 plus a separate bonus" changes the amount you actually receive each month.')}</li>
            <li>{L('세후 금액이 필요하면 급여 계산기(/ko/calculators/finance/salary)로, 명세서와 대조하려면 급여명세서 대조 계산기로 이어서 확인하세요.', 'For pay after deductions use the payroll calculator; to compare with a payslip use the payslip reconciliation calculator.')}</li>
            <li>{L('퇴직금·주휴수당·연차수당 등은 이 환산값이 아니라 별도 기준으로 계산합니다. 금액이 중요하다면 회사 규정과 관계 법령을 확인하세요.', 'Severance pay, weekly holiday allowance and leave allowances are calculated on their own basis, not from this conversion. Check company policy and the applicable rules when the amount matters.')}</li>
          </ul>
        ),
        faq: (<div className="space-y-4">{faq.map((f, i) => (<FaqItem key={i} q={f.q} a={f.a} />))}</div>),
      }} />
    </>
  );
}
