"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { formatNumber, parseNumber } from "@/utils/formatNumber";
import CalculatorsLayout from "@/components/calculators/Calculatorslayout";
import { useI18n } from "@/i18n/I18nProvider";
import { makeL } from "@/i18n/inline";
import TermGlossary from '@/components/calculators/TermGlossary';

interface InfoSection {
  calculatorDescription: React.ReactNode;
  calculationFormula: React.ReactNode;
  containerSpecifications?: React.ReactNode;
  usefulTips: React.ReactNode;
}

interface RegularInstallmentSavingsProps {
  infoSection: InfoSection;
}

export default function RegularInstallmentSavings({ infoSection }: RegularInstallmentSavingsProps) {
  const { locale } = useI18n();
  const L = makeL(locale, 'regular-installment-savings');
  const [monthlyDeposit, setMonthlyDeposit] = useState("100,000");
  const [interestRate, setInterestRate] = useState("3");
  const [period, setPeriod] = useState("12");
  const [interestType, setInterestType] = useState<"simple" | "compound">("simple");
  const [taxation, setTaxation] = useState<"general" | "preferential" | "non-taxable">("general");
  const [result, setResult] = useState({
    principal: 0,
    interest: 0,
    total: 0,
  });

  const handleCalculate = () => {
    const principalAmount = parseNumber(monthlyDeposit);
    const rate = parseNumber(interestRate) / 100;
    const months = parseNumber(period);

    if (isNaN(principalAmount) || principalAmount <= 0) {
      toast.error(L('월 적립액을 올바르게 입력해주세요.', 'Please enter a valid monthly deposit.'));
      return;
    }
    if (isNaN(rate) || rate <= 0) {
      toast.error(L('연 이자율을 올바르게 입력해주세요.', 'Please enter a valid annual interest rate.'));
      return;
    }
    if (isNaN(months) || months <= 0) {
      toast.error(L('적립 기간을 올바르게 입력해주세요.', 'Please enter a valid savings period.'));
      return;
    }

    let totalInterest = 0;
    const principal = principalAmount * months;

    if (interestType === "simple") {
      totalInterest = (principalAmount * (months * (months + 1)) / 2) * (rate / 12);
    } else { // compound
      let futureValue = 0;
      for (let i = 0; i < months; i++) {
        futureValue = (futureValue + principalAmount) * (1 + rate / 12);
      }
      totalInterest = futureValue - principal;
    }
    
    let taxRate = 0;
    if (taxation === "general") {
      taxRate = 0.154;
    } else if (taxation === "preferential") {
      taxRate = 0.095;
    }

    const tax = totalInterest * taxRate;
    const interestAfterTax = totalInterest - tax;
    const total = principal + interestAfterTax;

    setResult({
      principal: principal,
      interest: interestAfterTax,
      total: total,
    });
  };

  const inputSection = (
    <div className="space-y-4">
      <div>
        <Label htmlFor="monthlyDeposit">{L('월 적립액 (원)', 'Monthly Deposit (KRW)')}</Label>
        <Input
          id="monthlyDeposit"
          value={monthlyDeposit}
          onChange={(e) => setMonthlyDeposit(formatNumber(e.target.value))}
          className="text-right"
          type="text"
          inputMode="numeric"
        />
      </div>
      <div>
        <Label htmlFor="interestRate">{L('연 이자율 (%)', 'Annual Interest Rate (%)')}</Label>
        <Input
          id="interestRate"
          value={interestRate}
          onChange={(e) => setInterestRate(e.target.value)}
          className="text-right"
          type="text"
          inputMode="numeric"
        />
      </div>
      <div>
        <Label htmlFor="period">{L('적립 기간 (개월)', 'Period (months)')}</Label>
        <Input
          id="period"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="text-right"
          type="text"
          inputMode="numeric"
        />
      </div>
      <div>
        <Label>{L('이자 계산 방식', 'Interest Type')}</Label>
        <Select onValueChange={(value: "simple" | "compound") => setInterestType(value)} defaultValue={interestType}>
          <SelectTrigger>
            <SelectValue placeholder={L('이자 계산 방식 선택', 'Select interest type')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="simple">{L('단리', 'Simple interest')}</SelectItem>
            <SelectItem value="compound">{L('월복리', 'Monthly compound')}</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>{L('과세 옵션', 'Tax option')}</Label>
        <RadioGroup defaultValue={taxation} onValueChange={(value: "general" | "preferential" | "non-taxable") => setTaxation(value)} className="flex space-x-4">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="general" id="general" />
            <Label htmlFor="general">{L('일반과세 (15.4%)', 'General tax (15.4%)')}</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="preferential" id="preferential" />
            <Label htmlFor="preferential">{L('세금우대 (9.5%)', 'Preferential (9.5%)')}</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="non-taxable" id="non-taxable" />
            <Label htmlFor="non-taxable">{L('비과세', 'Tax-free')}</Label>
          </div>
        </RadioGroup>
      </div>
      <Button onClick={handleCalculate} className="w-full">{L('계산하기', 'Calculate')}</Button>
    </div>
  );

  const resultSection = (
    <div className="text-center">
      {result.total > 0 ? (
        <div className="space-y-4">
          <div>
            <p className="text-lg">{L('만기 시 총 수령액', 'Total at maturity')}</p>
            <p className="text-3xl font-bold">{formatNumber(Math.round(result.total))}{L('원', ' KRW')}</p>
          </div>
          <div className="flex justify-around text-left w-full">
            <div>
              <p>{L('원금 합계', 'Total principal')}</p>
              <p>{formatNumber(Math.round(result.principal))}{L('원', ' KRW')}</p>
            </div>
            <div>
              <p>{L('세후 이자', 'Interest after tax')}</p>
              <p>{formatNumber(Math.round(result.interest))}{L('원', ' KRW')}</p>
            </div>
          </div>
        </div>
      ) : (
        <p>{L('계산 결과가 여기에 표시됩니다.', 'Results will appear here.')}</p>
      )}
    </div>
  );


  return (
    <CalculatorsLayout
      title={L('정기적금 계산기', 'Regular Installment Savings Calculator')}
      description={L('매월 꾸준히 모아 목돈을 만들어보세요.', 'Build a lump sum with steady monthly savings.')}
      variant="grouped"
      inputSection={inputSection}
      resultSection={resultSection}
      infoSection={infoSection}
    />
  );
}