'use client';

import React from 'react';
import { uiText } from '@/i18n/uiText';
import HydraulicJumpCalculator from '@/components/engineering-calculator/HydraulicJumpCalculator';
import CalculatorLayout from '@/components/engineering-calculator/CalculatorLayout';
import { useI18n } from '@/i18n/I18nProvider';
import { makeL } from '@/i18n/inline';

interface InfoSection {
  calculatorDescription: React.ReactNode;
  calculationFormula: React.ReactNode;
  containerSpecifications?: React.ReactNode;
  usefulTips: React.ReactNode;
}

interface HydraulicJumpPageProps {
  infoSection: InfoSection;
}

export default function HydraulicJumpPage({ infoSection }: HydraulicJumpPageProps) {
  const { dict, locale } = useI18n();
  const t = dict?.common?.hydraulicJump;
  const ko = locale === 'ko';
  
  return (
    <CalculatorLayout
      title={t?.title || uiText(locale, 'Hydraulic Jump Calculator')}
      description={t?.description || uiText(locale, 'Calculate sequent depth and energy loss in an open channel hydraulic jump.')}
      icon={<span>🌊</span>}
      visualizationComponent={<></>}
      resultComponent={<HydraulicJumpCalculator />}
      infoSection={infoSection}
    >
      <></>
    </CalculatorLayout>
  );
}
