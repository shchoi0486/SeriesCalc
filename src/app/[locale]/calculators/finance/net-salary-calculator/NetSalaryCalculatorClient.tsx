'use client';

import { useState, type ComponentProps } from 'react';
import Link from 'next/link';
import CalculatorsLayout from '@/components/calculators/Calculatorslayout';
import { useI18n } from '@/i18n/I18nProvider';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { parseWon, reconcilePayslip } from '@/lib/salaryAmounts';
import { formatNumber } from '@/utils/formatNumber';

const fields = [
  ['gross', '지급합계 (세전)', 'Total gross pay'],
  ['pension', '국민연금', 'National pension'],
  ['health', '건강보험', 'Health insurance'],
  ['care', '장기요양보험', 'Long-term care insurance'],
  ['employment', '고용보험', 'Employment insurance'],
  ['incomeTax', '소득세', 'Income tax'],
  ['localTax', '지방소득세', 'Local income tax'],
  ['other', '기타 공제 합계', 'Other deductions, total'],
  ['reportedNet', '명세서 실지급액 또는 입금액 (선택)', 'Net on payslip or bank deposit (optional)'],
] as const;

type Field = typeof fields[number][0];
type Values = Partial<Record<Field, string>>;
type InfoSection = ComponentProps<typeof CalculatorsLayout>['infoSection'];
const example: Values = {
  gross: '3,500,000', pension: '160,000', health: '120,000', care: '16,000', employment: '30,000',
  incomeTax: '85,000', localTax: '8,500', other: '9,500', reportedNet: '3,068,000',
};

export default function PayslipChecker({ infoSection }: { infoSection: InfoSection }) {
  const { locale } = useI18n();
  const L = (ko: string, en: string) => locale === 'ko' ? ko : en;
  const [values, setValues] = useState<Values>({});
  const [didSubmit, setDidSubmit] = useState(false);
  const deductions = fields.slice(1, -1);
  const gross = parseWon(values.gross ?? '');
  const reported = values.reportedNet?.trim() ? parseWon(values.reportedNet) : null;
  const amounts = deductions.map(([key]) => values[key]?.trim() ? parseWon(values[key], true) : 0);
  const invalid = fields.map(([key], index) => index === 0 ? gross === null : index === fields.length - 1 ? Boolean(values.reportedNet?.trim()) && reported === null : amounts[index - 1] === null);
  const result = didSubmit && gross !== null && !invalid.includes(true)
    ? reconcilePayslip(gross, amounts.map((amount) => amount ?? 0), reported)
    : null;
  const currency = (amount: number) => formatNumber(amount) + L('원', ' KRW');
  const amountField = (field: typeof fields[number], index: number) => {
    const [key, ko, en] = field;
    const id = `payslip-${key}`;
    return <div key={id} className="space-y-1.5">
      <Label htmlFor={id}>{L(ko, en)}</Label>
      <Input id={id} inputMode={index > 0 && index < fields.length - 1 ? 'decimal' : 'numeric'}
        autoComplete="off" maxLength={20} value={values[key] ?? ''}
        onChange={(event) => { setValues({ ...values, [key]: event.target.value }); setDidSubmit(false); }}
        placeholder={key === 'gross' ? '3,500,000' : key === 'reportedNet' ? '3,068,000' : '0'}
        aria-invalid={didSubmit && invalid[index]} aria-describedby={didSubmit && invalid[index] ? 'payslip-errors' : undefined}
        className="text-right tabular-nums" />
    </div>;
  };

  const inputSection = (
    <form onSubmit={(event) => { event.preventDefault(); setDidSubmit(true); }} className="space-y-5">
      <p className="text-sm text-muted-foreground">{L('같은 급여 기간의 명세서를 보고 원 단위로 입력하세요. 이 도구는 입력한 금액을 서버로 보내거나 저장하지 않습니다.', 'Enter whole KRW amounts for one pay period. This tool does not send the amounts to a server or save them.')}</p>
      {amountField(fields[0], 0)}
      <fieldset className="space-y-3">
        <legend className="font-semibold">{L('명세서에 적힌 공제액', 'Deductions on your payslip')}</legend>
        <p className="text-sm text-muted-foreground">{L('없는 항목은 비워 두세요. 공제액은 양수, 공제란의 환급액은 음수로 입력하세요.', 'Leave missing items blank. Enter deductions as positive amounts and refunds listed under deductions as negative amounts.')}</p>
        <div className="grid gap-3 sm:grid-cols-2">{deductions.map((field, idx) => amountField(field, idx + 1))}</div>
      </fieldset>
      {amountField(fields[fields.length - 1], fields.length - 1)}
      {didSubmit && invalid.includes(true) && <p id="payslip-errors" role="alert" className="text-sm text-destructive">{L('지급합계를 입력하고, 표시된 항목을 1조원 미만의 원 단위 금액으로 고쳐 주세요.', 'Enter gross pay and check the marked fields. Use whole KRW amounts below 1 trillion.')}</p>}
      <Button type="submit" className="w-full">{L('실지급액 대조하기', 'Check payslip')}</Button>
      <div className="flex flex-wrap justify-between gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => { setValues(example); setDidSubmit(true); }}>{L('예시 불러오기', 'Try an example')}</Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => { setValues({}); setDidSubmit(false); }}>{L('입력 지우기', 'Clear amounts')}</Button>
      </div>
    </form>
  );

  const resultSection = (
    <Card>
      <CardHeader><CardTitle>{L('급여명세서 대조 결과', 'Payslip check result')}</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div aria-live="polite" className="space-y-4">
          {result ? <>
            <dl className="space-y-3 tabular-nums">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3"><dt>{L('입력한 공제액 합계', 'Total deductions entered')}</dt><dd className="font-semibold">{currency(result.totalDeductions)}</dd></div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3"><dt>{L('계산한 실지급액', 'Calculated net pay')}</dt><dd className="text-xl font-bold text-primary">{currency(result.calculatedNet)}</dd></div>
              {reported !== null && <div className="flex flex-wrap items-baseline justify-between gap-x-3"><dt>{L('비교한 실지급액', 'Net amount entered')}</dt><dd className="font-semibold">{currency(reported)}</dd></div>}
            </dl>
            <p className="rounded-lg bg-muted p-3 text-sm font-medium">
              {result.difference === null ? L('실지급액이나 입금액도 입력하면 차이를 확인할 수 있습니다.', 'Enter net pay or the bank deposit to see the difference.')
                : result.difference === 0 ? L('입력하신 실지급액이 계산 결과와 일치합니다.', 'The net amount entered matches the calculated net pay.')
                : result.difference > 0 ? L(`입력하신 실지급액이 계산값보다 ${currency(result.difference)} 많습니다.`, `The net amount entered is ${currency(result.difference)} higher than calculated.`)
                : L(`입력하신 실지급액이 계산값보다 ${currency(-result.difference)} 적습니다.`, `The net amount entered is ${currency(-result.difference)} lower than calculated.`)}
            </p>
            {result.calculatedNet < 0 && <p className="text-sm text-destructive">{L('공제 합계가 지급합계보다 큽니다. 금액과 부호가 명세서와 일치하는지 확인하세요.', 'Deductions exceed gross pay. Check the amounts and signs against the payslip.')}</p>}
          </> : <p className="text-sm text-muted-foreground">{L('지급합계와 공제액을 입력하면 계산한 실지급액이 표시됩니다.', 'Enter gross pay and deductions to calculate the net pay.')}</p>}
        </div>
        <p className="border-t pt-4 text-sm text-muted-foreground">{L('금액의 합계를 대조하는 도구입니다. 세금과 보험료가 맞게 책정됐는지는 판단하지 않습니다.', 'This tool checks the arithmetic, not whether taxes or premiums were assessed correctly.')}</p>
        <Link href={`/${locale}/calculators/finance/salary`} className="inline-block font-semibold text-primary underline underline-offset-4">{L('명세서 없이 실수령액 추정하기', 'Estimate take-home pay without a payslip')}</Link>
      </CardContent>
    </Card>
  );

  return <CalculatorsLayout title={L('급여명세서 대조 계산기', 'Payslip Reconciliation Calculator')}
    description={L('명세서에 적힌 공제액을 빼서, 실제 받은 급여와 맞는지 확인하세요.', 'Subtract the deductions on your payslip and compare with your net pay or bank deposit.')}
    variant="grouped" inputSection={inputSection} resultSection={resultSection} infoSection={infoSection} />;
}
