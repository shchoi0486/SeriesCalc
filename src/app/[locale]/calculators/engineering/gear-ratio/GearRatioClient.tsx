'use client';

import React from 'react';
import { uiText } from '@/i18n/uiText';
import GearRatioCalculator from '@/components/engineering-calculator/GearRatioCalculator';
import CalculatorLayout from '@/components/engineering-calculator/CalculatorLayout';
import { useI18n } from '@/i18n/I18nProvider';
import { makeL } from '@/i18n/inline';

interface InfoSection {
  calculatorDescription: React.ReactNode;
  calculationFormula: React.ReactNode;
  containerSpecifications?: React.ReactNode;
  usefulTips: React.ReactNode;
}

interface GearRatioPageProps {
  infoSection: InfoSection;
}

export default function GearRatioPage({ infoSection }: GearRatioPageProps) {
  const { dict, locale, unitSystem } = useI18n();
  const t = dict?.common?.gearRatio;
  const ko = locale === 'ko';
    const torqueUnit = unitSystem === 'imperial' ? 'lb-ft' : 'N·m';

  return (
    <CalculatorLayout
      title={t?.title || uiText(locale, 'Gear Ratio Calculator')}
      description={t?.description || uiText(locale, 'Calculate the gear ratio, output speed, and output torque of a simple gear train.')}
      icon={<span>⚙️</span>}
      visualizationComponent={<></>}
      resultComponent={<GearRatioCalculator />}
      infoSection={infoSection}
    >
      <></>
    </CalculatorLayout>
  );
}
