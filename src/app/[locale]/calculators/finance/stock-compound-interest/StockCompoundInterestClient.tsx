"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { formatNumber, parseNumber } from "@/utils/formatNumber";
import CalculatorsLayout from "@/components/calculators/Calculatorslayout";
import { useI18n } from "@/i18n/I18nProvider";
import { makeL } from "@/i18n/inline";
import TermGlossary from '@/components/calculators/TermGlossary';

interface CalculationResult {
  year: number;
  principal: number;
  valuation: number;
  profit: number;
  rate: number;
}

interface InfoSection {
  calculatorDescription: React.ReactNode;
  calculationFormula: React.ReactNode;
  containerSpecifications?: React.ReactNode;
  usefulTips: React.ReactNode;
}

interface StockCompoundInterestCalculatorProps {
  infoSection: InfoSection;
}

export default function StockCompoundInterestCalculator({ infoSection }: StockCompoundInterestCalculatorProps) {
  const { locale } = useI18n();
  const L = makeL(locale, 'stock-compound-interest');
  const [initialInvestment, setInitialInvestment] = useState("10,000,000");
  const [monthlyInvestment, setMonthlyInvestment] = useState("500,000");
  const [annualReturn, setAnnualReturn] = useState("15");
  const [investmentPeriod, setInvestmentPeriod] = useState("20");
  const [results, setResults] = useState<CalculationResult[]>([]);

  const calculate = () => {
    const initial = parseNumber(initialInvestment);
    const monthly = parseNumber(monthlyInvestment);
    const annualRate = parseNumber(annualReturn) / 100;
    const period = parseNumber(investmentPeriod);

    if (isNaN(initial) || initial <= 0) {
      toast.error(L('초기 투자금을 올바르게 입력해주세요.', 'Please enter a valid initial investment.'));
      return;
    }
    if (isNaN(annualRate) || annualRate <= 0) {
      toast.error(L('연 수익률을 올바르게 입력해주세요.', 'Please enter a valid annual return.'));
      return;
    }
    if (isNaN(period) || period <= 0) {
      toast.error(L('투자 기간을 올바르게 입력해주세요.', 'Please enter a valid investment period.'));
      return;
    }

    let currentValuation = initial;
    let totalPrincipal = initial;
    const newResults: CalculationResult[] = [];

    for (let i = 1; i <= period; i++) {
      const annualInvestment = monthly * 12;
      totalPrincipal += annualInvestment;
      currentValuation = (currentValuation + annualInvestment) * (1 + annualRate);

      const profit = currentValuation - totalPrincipal;
      const rate = (profit / totalPrincipal) * 100;

      newResults.push({
        year: i,
        principal: Math.round(totalPrincipal),
        valuation: Math.round(currentValuation),
        profit: Math.round(profit),
        rate: parseFloat(rate.toFixed(2)),
      });
    }
    setResults(newResults);
  };

  const inputSection = (
    <div className="space-y-4">
      <div>
        <Label htmlFor="initialInvestment">{L('초기 투자금 (원)', 'Initial Investment (KRW)')}</Label>
        <Input
          id="initialInvestment"
          value={initialInvestment}
          onChange={(e) => setInitialInvestment(formatNumber(e.target.value))}
          className="text-right"
          type="text"
          inputMode="numeric"
        />
      </div>
      <div>
        <Label htmlFor="monthlyInvestment">{L('월 추가 투자금 (원)', 'Monthly Contribution (KRW)')}</Label>
        <Input
          id="monthlyInvestment"
          value={monthlyInvestment}
          onChange={(e) => setMonthlyInvestment(formatNumber(e.target.value))}
          className="text-right"
          type="text"
          inputMode="numeric"
        />
      </div>
      <div>
        <Label htmlFor="annualReturn">{L('연 수익률 (%)', 'Annual Return (%)')}</Label>
        <Input
          id="annualReturn"
          value={annualReturn}
          onChange={(e) => setAnnualReturn(e.target.value)}
          className="text-right"
          type="text"
          inputMode="numeric"
        />
      </div>
      <div>
        <Label htmlFor="investmentPeriod">{L('투자 기간 (년)', 'Investment Period (years)')}</Label>
        <Input
          id="investmentPeriod"
          value={investmentPeriod}
          onChange={(e) => setInvestmentPeriod(e.target.value)}
          className="text-right"
          type="text"
          inputMode="numeric"
        />
      </div>
      <Button onClick={calculate} className="w-full">{L('계산하기', 'Calculate')}</Button>
    </div>
  );

  const resultSection = (
    <div className="h-full w-full flex items-center justify-center">
      {results.length > 0 ? (
        <div className="text-center">
          <p className="text-lg text-muted-foreground">{L('최종 평가 금액', 'Final Valuation')}</p>
          <p className="text-3xl font-bold text-primary">
            {formatNumber(results[results.length - 1].valuation)}{L('원', ' KRW')}
          </p>
          <p className="text-sm text-muted-foreground mt-2">{L('상세 내역은 아래 표를 확인하세요.', 'See the table below for details.')}</p>
        </div>
      ) : (
        <p>{L('계산 결과가 여기에 표시됩니다.', 'Results will appear here.')}</p>
      )}
    </div>
  );

  const fullWidthSection = results.length > 0 ? (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>기간</TableHead>
          <TableHead className="text-right">{L('투자 원금', 'Principal')}</TableHead>
          <TableHead className="text-right">{L('평가 금액', 'Valuation')}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {results.map((row) => (
          <TableRow key={row.year}>
            <TableCell>{row.year}{L('년', ' yr')}</TableCell>
            <TableCell className="text-right">{formatNumber(row.principal)}{L('원', ' KRW')}</TableCell>
            <TableCell className="text-right">{formatNumber(row.valuation)}{L('원', ' KRW')}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ) : null;

  return (
    <CalculatorsLayout
      title={L('주식 복리 계산기', 'Stock Compound Interest Calculator')}
      description={L('장기 투자의 힘, 복리 효과를 직접 확인해보세요.', 'See the power of long-term investing and compound growth for yourself.')}
      inputSection={inputSection}
      resultSection={resultSection}
      fullWidthSection={fullWidthSection}
      fullWidthTitle={L('상세 내역', 'Details')}
      infoSection={infoSection}
    />
  );
}