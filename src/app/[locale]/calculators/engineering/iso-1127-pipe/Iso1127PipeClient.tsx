'use client';

import React from 'react';
import { uiText } from '@/i18n/uiText';
import Iso1127PipeCalculator from '@/components/engineering-calculator/Iso1127PipeCalculator';
import CalculatorLayout from '@/components/engineering-calculator/CalculatorLayout';
import { useI18n } from '@/i18n/I18nProvider';
import { makeL } from '@/i18n/inline';

interface InfoSection {
  calculatorDescription: React.ReactNode;
  calculationFormula: React.ReactNode;
  containerSpecifications?: React.ReactNode;
  usefulTips: React.ReactNode;
}

interface Iso1127PipePageProps {
  infoSection: InfoSection;
}

export default function Iso1127PipePage({ infoSection }: Iso1127PipePageProps) {
  const { dict, locale } = useI18n();
  const t = dict?.common?.iso1127Pipe;
  const ko = locale === 'ko';
  
  return (
    <CalculatorLayout
      title={t?.title || uiText(locale, 'ISO 1127 Stainless Steel Tube')}
      description={t?.description || uiText(locale, 'Calculate weight and dimensions of stainless steel tubes according to ISO 1127.')}
      icon={<span>⭕</span>}
      visualizationComponent={<></>}
      resultComponent={<Iso1127PipeCalculator />}
      infoSection={infoSection}
    >
      <></>
    </CalculatorLayout>
  );
}
