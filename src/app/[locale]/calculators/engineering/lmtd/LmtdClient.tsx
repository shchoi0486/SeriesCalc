'use client';

import React from 'react';
import LMTDCalculator from '@/components/engineering-calculator/LMTDCalculator';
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

interface LMTDPageProps {
  infoSection: InfoSection;
}

export default function LMTDPage({ infoSection }: LMTDPageProps) {
  const { dict, locale } = useI18n();
  const t = dict?.common?.lmtd;
  const ko = locale === 'ko';
  const L = makeL(locale, 'lmtd');

  return (
    <CalculatorLayout
      title={t?.title || uiText(locale, 'LMTD Calculator')}
      description={t?.description || uiText(locale, 'Calculate the Logarithmic Mean Temperature Difference for heat exchangers.')}
      icon={<span>🌡️</span>}
      visualizationComponent={<></>}
      resultComponent={<LMTDCalculator />}
      infoSection={infoSection}
    >
      <></>
    </CalculatorLayout>
  );
}
