'use client';

import React from 'react';
import { uiText } from '@/i18n/uiText';
import FreeFallCalculator from '@/components/engineering-calculator/FreeFallCalculator';
import CalculatorLayout from '@/components/engineering-calculator/CalculatorLayout';
import { useI18n } from '@/i18n/I18nProvider';
import { makeL } from '@/i18n/inline';

interface InfoSection {
  calculatorDescription: React.ReactNode;
  calculationFormula: React.ReactNode;
  containerSpecifications?: React.ReactNode;
  usefulTips: React.ReactNode;
}

interface FreeFallCalculatorPageProps {
  infoSection: InfoSection;
}

export default function FreeFallCalculatorPage({ infoSection }: FreeFallCalculatorPageProps) {
  const { dict, locale, unitSystem } = useI18n();
  const t = dict?.freeFall;
  const ko = locale === 'ko';
    const imperial = unitSystem === 'imperial';
  const velUnit = imperial ? 'ft/s' : 'm/s';
  const lenUnit = imperial ? 'ft' : 'm';
  const gVal = imperial ? '32.174 ft/s²' : '9.80665 m/s²';

  return (
    <CalculatorLayout
      title={t?.title || uiText(locale, 'Free Fall Calculator')}
      description={t?.description || uiText(locale, 'Calculate final velocity and distance from initial velocity and fall time.')}
      icon={<span>🍎</span>}
      visualizationComponent={<></>}
      resultComponent={<FreeFallCalculator />}
      infoSection={infoSection}
    >
      <></>
    </CalculatorLayout>
  );
}
