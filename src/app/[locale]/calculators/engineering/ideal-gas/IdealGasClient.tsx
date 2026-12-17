'use client';

import React from 'react';
import IdealGasCalculator from '@/components/engineering-calculator/IdealGasCalculator';
import CalculatorLayout from '@/components/engineering-calculator/CalculatorLayout';
import { useI18n } from '@/i18n/I18nProvider';
import { uiText } from '@/i18n/uiText';
import { makeL } from '@/i18n/inline';

interface InfoSection {
  calculatorDescription: React.ReactNode;
  calculationFormula: React.ReactNode;
  containerSpecifications?: React.ReactNode;
  usefulTips: React.ReactNode;
}

interface IdealGasCalculatorPageProps {
  infoSection: InfoSection;
}

export default function IdealGasCalculatorPage({ infoSection }: IdealGasCalculatorPageProps) {
  const { dict, locale } = useI18n();
  const t = dict?.common?.idealGas;
  const ko = locale === 'ko';
  const L = makeL(locale, 'ideal-gas');

  return (
    <CalculatorLayout
      title={t?.title || uiText(locale, 'Ideal Gas Law Calculator')}
      description={t?.description || uiText(locale, 'Solve for pressure, volume, moles, or temperature using the ideal gas law.')}
      icon={<span>🧪</span>}
      visualizationComponent={<></>}
      resultComponent={<IdealGasCalculator />}
      infoSection={infoSection}
    >
      <></>
    </CalculatorLayout>
  );
}
