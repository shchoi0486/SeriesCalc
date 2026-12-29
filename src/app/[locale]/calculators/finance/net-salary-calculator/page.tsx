import type { Metadata } from 'next';
import { buildCalculatorMetadata } from '@/lib/calculatorSeo';
import FaqItem from '@/components/calculators/FaqItem';
import CalculatorClient from './NetSalaryCalculatorClient';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return buildCalculatorMetadata(params.locale, '/calculators/finance/net-salary-calculator', 'finance', 'net-salary-calculator');
}

export default function PayslipCheckerPage({ params }: { params: { locale: string } }) {
  const L = (ko: string, en: string) => params.locale === 'ko' ? ko : en;
  const faq = [
    { q: L('공제 합계와 개별 공제를 같이 입력해도 되나요?', 'Should I enter both the deduction total and each line?'), a: L('안 됩니다. 둘을 같이 넣으면 공제가 두 번 빠져서 실지급액이 작게 나옵니다. 개별 항목을 입력할 때는 합계 항목을 비워두세요.', 'No. Entering both subtracts the same money twice and understates net pay. Leave the total blank when you list the individual lines.') },
    { q: L('계산 결과와 통장 금액이 왜 다른가요?', 'Why does the deposit differ from the calculation?'), a: L('급여 기간이 다르거나(중도입사·퇴사), 정산·환급이 부호 반대로 들어갔거나, 상여가 다른 달에 지급됐거나, 회사가 별도 공제(식대·기숙사·대출상환)를 뺀 경우가 많습니다. 명세서의 공제 항목을 하나씩 대조해 보세요.', 'Common causes are a partial pay period (joining or leaving mid-month), a settlement or refund entered with the wrong sign, a bonus paid in a different month, or an extra deduction such as meals, dormitory or a loan repayment. Compare the payslip lines one by one.') },
    { q: L('세금·보험료를 직접 계산해 주나요?', 'Does it calculate taxes and insurance for me?'), a: L('아닙니다. 이 계산기는 이미 발급된 급여명세서의 숫자를 대조하는 도구입니다. 요율은 해마다 바뀌고 부양가족·비과세 항목에 따라 달라지므로, 명세서에 찍힌 금액을 그대로 넣고 합계가 맞는지만 확인합니다.', 'No. This tool reconciles the numbers on a payslip you already received. Rates change every year and depend on dependants and non-taxable items, so you enter the amounts printed on the statement and check that the arithmetic holds.') },
  ];
  return <CalculatorClient infoSection={{
    calculatorDescription: <div className="space-y-3">
      <p>{L('이미 받은 급여명세서의 지급합계와 공제액을 사용합니다. 보험료율이나 세율을 가정하지 않으며, 계산한 실지급액을 명세서나 통장 금액과 비교할 수 있습니다.', 'Use the gross pay and deductions on a payslip you already have. The tool does not assume any premium or tax rates. Compare its result with your stated or deposited net pay.')}</p>
      <p>{L('급여명세서는 크게 두 부분으로 나뉩니다. 기본급·각종 수당·상여를 더한 지급합계와, 소득세·지방소득세·국민연금·건강보험·장기요양보험·고용보험 등으로 구성된 공제 합계입니다. 이 둘의 차이가 통장에 들어오는 실지급액입니다.', 'A payslip has two halves: gross pay (base salary plus allowances and bonuses) and total deductions (income tax, local income tax, national pension, health insurance, long-term care insurance, employment insurance and others). The difference between them is the net pay that reaches your bank account.')}</p>
      <p>{L('금액이 맞지 않을 때 원인을 찾는 데 목적이 있습니다. 계산값과 실제 입금액이 같으면 명세서 산식이 맞다는 뜻이고, 다르면 어느 항목이 빠졌는지 역산해서 찾을 수 있습니다.', 'The point is to locate a discrepancy. If the calculated figure matches the deposit, the payslip arithmetic is consistent. If it does not, you can work backwards to the missing line.')}</p>
    </div>,
    howToUse: <ol className="list-decimal pl-5 space-y-1">
      <li>{L('명세서의 지급합계를 입력합니다.', 'Enter the gross pay from the payslip.')}</li>
      <li>{L('공제 항목을 하나씩 넣거나, 공제 합계만 넣습니다(둘 중 하나만).', 'Add each deduction line, or just the deduction total — one or the other.')}</li>
      <li>{L('계산된 실지급액을 명세서·통장 입금액과 비교합니다.', 'Compare the calculated net pay with the payslip and the bank deposit.')}</li>
    </ol>,
    calculationFormula: <p>{L('계산한 실지급액 = 지급합계 − 입력한 공제액의 합계', 'Calculated net pay = gross pay minus the sum of deductions entered.')}</p>,
    workedExamples: <div className="space-y-2">
      <p>{L('예시 1: 지급합계 3,500,000원에서 공제 합계 429,000원을 빼면 3,071,000원입니다.', 'Example 1: KRW 3,500,000 gross minus KRW 429,000 of deductions leaves KRW 3,071,000.')}</p>
      <p>{L('예시 2: 같은 지급합계에서 개별 공제를 소득세 85,000원, 지방소득세 8,500원, 국민연금 157,500원, 건강보험 124,100원, 장기요양 16,100원, 고용보험 31,500원으로 넣으면 합계 422,700원, 실지급액 3,077,300원입니다.', 'Example 2: with the same gross pay, listing income tax 85,000, local income tax 8,500, pension 157,500, health insurance 124,100, long-term care 16,100 and employment insurance 31,500 gives deductions of 422,700 and net pay of 3,077,300.')}</p>
    </div>,
    usefulTips: <ul className="list-disc pl-5 space-y-1">
      <li>{L('금액이 다르면 먼저 급여 기간, 빠진 공제, 정산·환급의 부호, 분할 입금 여부를 확인하세요.', 'If the amounts differ, check the pay period, missing deductions, the signs of adjustments or refunds, and whether pay was split across deposits.')}</li>
      <li>{L('개별 공제와 공제합계를 중복해서 입력하지 마세요.', 'Do not enter the deduction total on top of its line items.')}</li>
      <li>{L('비과세 항목(식대 등)은 과세 대상에서 빠지지만 지급합계에는 포함되는 경우가 많습니다. 명세서 표기 방식을 먼저 확인하세요.', 'Non-taxable items such as meal allowances are often excluded from tax but still included in gross pay. Check how your payslip labels them.')}</li>
      <li>{L('연말정산으로 세금이 환급되면 다음 달 명세서에서 마이너스 공제로 표시될 수 있습니다.', 'If year-end settlement refunds tax, it may appear as a negative deduction on a later payslip.')}</li>
    </ul>,
    faq: <div className="space-y-4">{faq.map((f, i) => (<FaqItem key={i} q={f.q} a={f.a} />))}</div>,
  }} />;
}
