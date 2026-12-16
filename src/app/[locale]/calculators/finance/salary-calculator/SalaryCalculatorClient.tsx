'use client';

import { useState, type ComponentProps } from 'react';
import Link from 'next/link';
import CalculatorsLayout from '@/components/calculators/Calculatorslayout';
import { useI18n } from '@/i18n/I18nProvider';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { convertGrossSalary } from '@/lib/salaryAmounts';
import { formatNumber } from '@/utils/formatNumber';

type InfoSection = ComponentProps<typeof CalculatorsLayout>['infoSection'];

export default function SalaryConverter({ infoSection }: { infoSection: InfoSection }) {
  const { locale } = useI18n();
  const L = (ko: string, en: string) => locale === 'ko' ? ko : en;
  const [mode, setMode] = useState<'annual' | 'monthly'>('annual');
  const [input, setInput] = useState('5000');
  const [didSubmit, setDidSubmit] = useState(false);
  const result = didSubmit ? convertGrossSalary(input, mode) : null;
  const formatted = (value: number) => formatNumber(value) + L('원', ' KRW');

  const inputSection = (
    <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); setDidSubmit(true); }}>
      <ToggleGroup type="single" value={mode} aria-label={L('입력 기준', 'Input basis')}
        onValueChange={(value) => {
          if (value !== 'annual' && value !== 'monthly') return;
          setMode(value);
          setInput('');
          setDidSubmit(false);
        }} className="w-full">
        <ToggleGroupItem value="annual" className="flex-1">{L('연봉', 'Annual')}</ToggleGroupItem>
        <ToggleGroupItem value="monthly" className="flex-1">{L('월급', 'Monthly')}</ToggleGroupItem>
      </ToggleGroup>
      <div className="space-y-2">
        <Label htmlFor="salary-convert-amount">{mode === 'annual' ? L('세전 연봉 (만원)', 'Gross annual pay (10,000 KRW)') : L('세전 월급 (만원)', 'Gross monthly pay (10,000 KRW)')}</Label>
        <Input id="salary-convert-amount" inputMode="decimal" autoComplete="off" maxLength={24} value={input}
          onChange={(event) => { setInput(event.target.value); setDidSubmit(false); }}
          placeholder={mode === 'annual' ? '5000' : '400'} className="text-right tabular-nums"
          aria-invalid={didSubmit && !result} aria-describedby={didSubmit && !result ? 'salary-convert-error' : undefined} />
        {didSubmit && !result && <p id="salary-convert-error" role="alert" className="text-sm text-destructive">{L('0원 이상 1조원 미만을 입력해 주세요. 만원 단위로 소수점 네 자리까지 입력할 수 있습니다.', 'Enter at least 0 and less than 1 trillion KRW. Use up to four decimal places in 10,000 KRW units.')}</p>}
      </div>
      <Button type="submit" className="w-full">{L('환산하기', 'Convert salary')}</Button>
    </form>
  );

  const resultSection = (
    <Card className="h-full">
      <CardHeader><CardTitle>{L('세전 환산 결과', 'Gross salary conversion')}</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div aria-live="polite">
          {result ? <dl className="space-y-3 tabular-nums">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3"><dt>{L('세전 연봉', 'Gross annual pay')}</dt><dd className="font-semibold">{formatted(result.annual)}</dd></div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3"><dt>{L('세전 월급', 'Gross monthly pay')}</dt><dd className="font-semibold">{formatted(result.monthly)}</dd></div>
          </dl> : <p className="text-sm text-muted-foreground">{L('연봉이나 월급을 입력하면 나머지 금액이 표시됩니다.', 'Enter annual or monthly pay to get the equivalent amount.')}</p>}
        </div>
        <p className="border-t pt-4 text-sm text-muted-foreground">{L('세금과 보험료는 차감하지 않습니다.', 'This conversion does not subtract taxes or insurance.')}</p>
        <Link href={`/${locale}/calculators/finance/salary`} className="inline-block font-semibold text-primary underline underline-offset-4">{L('연봉 실수령액 추정하기', 'Estimate take-home pay')}</Link>
      </CardContent>
    </Card>
  );

  return <CalculatorsLayout title={L('세전 연봉·월급 환산 계산기', 'Gross Annual and Monthly Salary Converter')}
    description={L('세전 연봉과 월급을 12개월 기준으로 환산합니다.', 'Convert gross annual and monthly pay using 12 equal payments.')}
    inputSection={inputSection} resultSection={resultSection} infoSection={infoSection} />;
}
