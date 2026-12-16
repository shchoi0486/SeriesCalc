import type { Metadata } from 'next';
import { buildCalculatorMetadata } from '@/lib/calculatorSeo';
import CalculatorClient from './SalaryCalculatorClient';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return buildCalculatorMetadata(params.locale, '/calculators/finance/salary-calculator', 'finance', 'salary-calculator');
}

export default function SalaryConverterPage({ params }: { params: { locale: string } }) {
  const L = (ko: string, en: string) => params.locale === 'ko' ? ko : en;
  return <CalculatorClient infoSection={{
    calculatorDescription: <p>{L('연봉과 월급을 모두 세전 기준으로 비교하는 도구입니다. 월급 환산값은 12개월 평균이며, 실제 지급일별 급여는 다를 수 있습니다.', 'Compare annual and monthly pay before deductions. The monthly figure is a 12-month average and can differ from individual paychecks.')}</p>,
    calculationFormula: <ul className="list-disc space-y-2 pl-5">
      <li>{L('세전 월급 = 세전 연봉 ÷ 12', 'Gross monthly pay = gross annual pay ÷ 12')}</li>
      <li>{L('세전 연봉 = 세전 월급 × 12', 'Gross annual pay = gross monthly pay × 12')}</li>
    </ul>,
    workedExamples: <ul className="list-disc space-y-2 pl-5">
      <li>{L('세전 연봉 5,000만원 → 세전 월평균 약 4,166,667원 (1원 단위 반올림)', 'KRW 50,000,000 annual gross → about KRW 4,166,667 monthly gross, rounded to the nearest won.')}</li>
      <li>{L('세전 월급 400만원 → 세전 연봉 48,000,000원', 'KRW 4,000,000 monthly gross → KRW 48,000,000 annual gross.')}</li>
    </ul>,
    usefulTips: <p>{L('연봉에 특정 달에만 받는 상여금이 포함된다면 이 결과는 평균입니다. 평소 월급을 비교할 때는 계약서에서 기본급과 상여금을 따로 확인하세요.', 'If annual pay includes a bonus paid in certain months, this result is an average. Check base pay and bonuses separately when comparing typical monthly pay.')}</p>,
  }} />;
}
