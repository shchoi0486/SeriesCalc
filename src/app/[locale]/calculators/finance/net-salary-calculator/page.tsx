import type { Metadata } from 'next';
import { buildCalculatorMetadata } from '@/lib/calculatorSeo';
import CalculatorClient from './NetSalaryCalculatorClient';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return buildCalculatorMetadata(params.locale, '/calculators/finance/net-salary-calculator', 'finance', 'net-salary-calculator');
}

export default function PayslipCheckerPage({ params }: { params: { locale: string } }) {
  const L = (ko: string, en: string) => params.locale === 'ko' ? ko : en;
  return <CalculatorClient infoSection={{
    calculatorDescription: <p>{L('이미 받은 급여명세서의 지급합계와 공제액을 사용합니다. 보험료율이나 세율을 가정하지 않으며, 계산한 실지급액을 명세서나 통장 금액과 비교할 수 있습니다.', 'Use the gross pay and deductions on a payslip you already have. The tool does not assume any premium or tax rates. Compare its result with your stated or deposited net pay.')}</p>,
    calculationFormula: <p>{L('계산한 실지급액 = 지급합계 − 입력한 공제액의 합계', 'Calculated net pay = gross pay minus the sum of deductions entered.')}</p>,
    workedExamples: <p>{L('예시: 지급합계 3,500,000원에서 공제 합계 429,000원을 빼면 3,071,000원입니다. 입력한 실지급액이 3,068,000원이라면 계산값보다 3,000원 적습니다.', 'Example: KRW 3,500,000 gross minus KRW 429,000 of deductions leaves KRW 3,071,000. A recorded net amount of KRW 3,068,000 is KRW 3,000 below the calculated amount.')}</p>,
    usefulTips: <p>{L('금액이 다르면 먼저 급여 기간, 빠진 공제, 정산·환급의 부호, 분할 입금 여부를 확인하세요. 개별 공제와 공제합계를 중복해서 입력하지 마세요.', 'If the amounts differ, check the pay period, missing deductions, the signs of adjustments or refunds, and whether pay was split across deposits. Do not enter the deduction total on top of its line items.')}</p>,
  }} />;
}
