'use client';

import React, { useState } from 'react';
import CalculatorsLayout from '@/components/calculators/Calculatorslayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { useI18n } from '@/i18n/I18nProvider';
import { makeL } from '@/i18n/inline';
import { buildLocalizedInfo } from '@/i18n/localizedInfo';
import { DEFAULT_BACKGROUND, DEFAULT_FOREGROUND, getContrast, parseHexColor } from '@/lib/colorContrast';

interface InfoSection {
  calculatorDescription: React.ReactNode;
  calculationFormula: React.ReactNode;
  containerSpecifications?: React.ReactNode;
  usefulTips: React.ReactNode;
}

interface ColorPickerProps {
  infoSection: InfoSection;
}

const ColorPicker = ({ infoSection }: ColorPickerProps) => {
  const { dict, locale } = useI18n();
  const t = dict.colorPicker;
  const isKo = locale === 'ko';
  const [hexInput, setHexInput] = useState(DEFAULT_FOREGROUND);
  const [background, setBackground] = useState(DEFAULT_BACKGROUND);
  const L = makeL(locale, 'color-picker');
  const contrast = getContrast(hexInput, background);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const rgbToHsl = (r: number, g: number, b: number): { h: number; s: number; l: number } => {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r:
          h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
          break;
        case g:
          h = ((b - r) / d + 2) / 6;
          break;
        case b:
          h = ((r - g) / d + 4) / 6;
          break;
      }
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
  };

  const isValidHex = (hex: string): boolean => parseHexColor(hex) !== null;

  const normalizeHex = (hex: string): string => {
    let h = hex.trim().replace(/^#/, '');
    if (h.length === 3) {
      h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    }
    return '#' + h.toUpperCase();
  };

  const channels = parseHexColor(hexInput);
  const rgb = channels ? { r: channels[0], g: channels[1], b: channels[2] } : null;
  const hsl = rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null;

  const handleHexChange = (value: string) => {
    let newVal = value;
    if (!newVal.startsWith('#')) {
      newVal = '#' + newVal;
    }
    setHexInput(newVal);
  };

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const randomColor = () => {
    const hex = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    setHexInput(hex.toUpperCase());
  };

  const inputSection = (
    <div className="flex flex-col space-y-4">
      <div className="grid grid-cols-[minmax(0,1fr)_3rem] gap-x-4 gap-y-1 sm:grid-cols-[7.5rem_minmax(0,1fr)_3rem] sm:items-center">
        <label htmlFor="contrast-foreground" className="col-span-2 break-normal sm:col-span-1">{L("전경 HEX", "Text HEX")}</label>
        <Input
          id="contrast-foreground"
          value={hexInput}
          onChange={(e) => handleHexChange(e.target.value)}
          placeholder="#000000"
          className="flex-1"
        />
        <input
          type="color"
          aria-label={L("전경색 선택", "Pick text color")}
          value={isValidHex(hexInput) ? normalizeHex(hexInput) : '#000000'}
          onChange={(e) => setHexInput(e.target.value.toUpperCase())}
          className="w-12 h-10 rounded cursor-pointer border"
        />
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_3rem] gap-x-4 gap-y-1 sm:grid-cols-[7.5rem_minmax(0,1fr)_3rem] sm:items-center">
        <label htmlFor="contrast-background" className="col-span-2 break-normal sm:col-span-1">{L("배경 HEX", "Background HEX")}</label>
        <Input id="contrast-background" value={background} onChange={(e) => setBackground(e.target.value)} placeholder="#ffffff" className="flex-1" />
        <input type="color" aria-label={L("배경색 선택", "Pick background color")}
          value={isValidHex(background) ? normalizeHex(background) : DEFAULT_BACKGROUND}
          onChange={(e) => setBackground(e.target.value)} className="w-12 h-10 rounded cursor-pointer border" />
      </div>

      {rgb && (
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="block text-sm mb-1">R</label>
            <Input
              type="number"
              min={0}
              max={255}
              value={rgb.r}
              onChange={(e) => {
                const r = Math.min(255, Math.max(0, Number(e.target.value)));
                const newHex = '#' + [r, rgb.g, rgb.b].map(c => c.toString(16).padStart(2, '0')).join('').toUpperCase();
                setHexInput(newHex);
              }}
            />
          </div>
          <div>
            <label className="block text-sm mb-1">G</label>
            <Input
              type="number"
              min={0}
              max={255}
              value={rgb.g}
              onChange={(e) => {
                const g = Math.min(255, Math.max(0, Number(e.target.value)));
                const newHex = '#' + [rgb.r, g, rgb.b].map(c => c.toString(16).padStart(2, '0')).join('').toUpperCase();
                setHexInput(newHex);
              }}
            />
          </div>
          <div>
            <label className="block text-sm mb-1">B</label>
            <Input
              type="number"
              min={0}
              max={255}
              value={rgb.b}
              onChange={(e) => {
                const b = Math.min(255, Math.max(0, Number(e.target.value)));
                const newHex = '#' + [rgb.r, rgb.g, b].map(c => c.toString(16).padStart(2, '0')).join('').toUpperCase();
                setHexInput(newHex);
              }}
            />
          </div>
        </div>
      )}

      <div className="flex space-x-2">
        <Button onClick={randomColor}>{t.inputs.randomColor}</Button>
        <Button variant="secondary" onClick={() => { setHexInput(DEFAULT_FOREGROUND); setBackground(DEFAULT_BACKGROUND); }}>
          {t.inputs.reset}
        </Button>
      </div>
    </div>
  );

  const resultSection = (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-4 space-y-3">
          <h2 className="font-semibold">{L("WCAG 텍스트 대비", "WCAG text contrast")}</h2>
          <div id="contrast-results" aria-live="polite">
            {contrast ? (
              <>
                <p id="contrast-ratio" className="text-xl font-semibold tabular-nums">{contrast.ratio.toFixed(4)}:1</p>
                <ul className="text-sm space-y-1 mt-2">
                  {([
                    ["contrast-normal-aa", L("일반 텍스트 AA (4.5:1)", "Normal text AA (4.5:1)"), contrast.normalAA],
                    ["contrast-large-aa", L("큰 텍스트 AA (3:1)", "Large text AA (3:1)"), contrast.largeAA],
                    ["contrast-normal-aaa", L("일반 텍스트 AAA (7:1)", "Normal text AAA (7:1)"), contrast.normalAAA],
                    ["contrast-large-aaa", L("큰 텍스트 AAA (4.5:1)", "Large text AAA (4.5:1)"), contrast.largeAAA],
                  ] as const).map(([id, label, pass]) => (
                    <li id={id} key={id}>{label}: <strong>{pass ? L("충족", "Pass") : L("미달", "Fail")}</strong></li>
                  ))}
                </ul>
                <p aria-hidden="true" className="mt-3 rounded-md border p-3 font-medium"
                  style={{ color: normalizeHex(hexInput.trim()), backgroundColor: normalizeHex(background.trim()) }}>
                  {L("전경색과 배경색 미리보기", "Text and background preview")}
                </p>
              </>
            ) : <p className="text-sm">{L("두 색상 모두 3자리 또는 6자리 HEX로 입력하세요.", "Enter both colors as 3- or 6-digit HEX values.")}</p>}
          </div>
        </CardContent>
      </Card>
      {rgb && hsl ? (
        <>
          <div
            className="w-full h-32 rounded-lg border-2 border-gray-200 shadow-inner"
            style={{ backgroundColor: normalizeHex(hexInput.trim()) }}
          />

          <Card>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{t.results.hex}:</span>
                <div className="flex items-center space-x-2">
                  <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm">{normalizeHex(hexInput)}</code>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => copyToClipboard(normalizeHex(hexInput), 'hex')}
                  >
                    {copiedField === 'hex' ? t.results.copied : t.results.copy}
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{t.results.rgb}:</span>
                <div className="flex items-center space-x-2">
                  <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm">rgb({rgb.r}, {rgb.g}, {rgb.b})</code>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => copyToClipboard(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`, 'rgb')}
                  >
                    {copiedField === 'rgb' ? t.results.copied : t.results.copy}
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{t.results.hsl}:</span>
                <div className="flex items-center space-x-2">
                  <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm">hsl({hsl.h}, {hsl.s}%, {hsl.l}%)</code>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => copyToClipboard(`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`, 'hsl')}
                  >
                    {copiedField === 'hsl' ? t.results.copied : t.results.copy}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      ) : (
        <div className="flex items-center justify-center text-muted-foreground h-32">
          {t.results.invalidHex}
        </div>
      )}
    </div>
  );

  return (
    <CalculatorsLayout
      title={t.title}
      description={t.description}
      variant="split"
      inputSection={inputSection}
      resultSection={resultSection}
      infoSection={infoSection}
    />
  );
};

export default ColorPicker;
