"use client";

import { useState, useEffect, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { UNIT_DEFINITIONS, convert, DEFAULT_UNITS_BY_LOCALE } from '@/utils/unitConversion';
import { useI18n } from '@/i18n/I18nProvider';
import { usePathname } from 'next/navigation';
import { makeL } from '@/i18n/inline';

const group1 = ['length', 'area', 'volume', 'temperature'];
const group2 = ['flow', 'pressure', 'energy', 'mass', 'enthalpy'];

const NewUnitConverter = ({ category }: { category: string }) => {
  const categoryData = UNIT_DEFINITIONS[category];
  const pathname = usePathname();
  const isKo = pathname.startsWith('/ko');
  const L = makeL(pathname.split('/')[1] || 'en', 'unit-converter');
  
  const units = useMemo(() => {
    if (!categoryData) return [];
    return Object.keys(categoryData.units);
  }, [categoryData]);

  const [fromUnit, setFromUnit] = useState('');
  const [fromValue, setFromValue] = useState('1');
  const [convertedValues, setConvertedValues] = useState<{[key: string]: number}>({});

  useEffect(() => {
    if (categoryData && units.length > 0) {
      const locale = isKo ? 'ko' : 'en';
      const defaultUnit = DEFAULT_UNITS_BY_LOCALE[locale]?.[category];
      setFromUnit(defaultUnit && units.includes(defaultUnit) ? defaultUnit : units[0]);
    } else {
      setFromUnit('');
    }
  }, [units, categoryData, isKo, category]);

  useEffect(() => {
    if (!categoryData || !fromUnit || !units.includes(fromUnit)) {
      setConvertedValues({});
      return;
    }
    const value = parseFloat(fromValue);
    if (!isNaN(value)) {
      const newValues: {[key: string]: number} = {};
      units.forEach(unit => {
        newValues[unit] = convert(value, fromUnit, unit, category);
      });
      setConvertedValues(newValues);
    } else {
      setConvertedValues({});
    }
  }, [fromValue, fromUnit, category, units, categoryData]);

  if (!categoryData) return <p>Unknown unit category.</p>;

  return (
    <div>
      <div className="flex items-center gap-2 mb-4 relative flex-wrap sm:flex-nowrap">
        <select 
          aria-label={L('변환할 단위 선택', 'Select unit to convert from')}
          value={fromUnit} 
          onChange={(e) => setFromUnit(e.target.value)}
          className="w-full sm:w-[120px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400/50"
        >
          {units.map(unit => (
            <option key={unit} value={unit}>{unit}</option>
          ))}
        </select>
        <Input 
          type="number" 
              value={fromValue} 
              onChange={(e) => setFromValue(e.target.value)}
              className="text-right text-xs w-full sm:w-[150px]"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        {units.map(unit => (
          <div key={unit} className="grid grid-cols-[1fr_auto] items-center gap-2">
            <span className="text-right text-xs py-2 px-3 bg-gray-100 dark:bg-gray-800 rounded-md shadow-inner truncate">{convertedValues[unit]?.toFixed(2) || ''}</span>
            <span className="w-10 shrink-0 text-xs text-black dark:text-white text-left font-bold">{unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const CombinedUnitConverter = () => {
  const { dict } = useI18n();

  const getUnitCategoryName = (id: string) => {
    return dict.common.unitCategories[id as keyof typeof dict.common.unitCategories] || UNIT_DEFINITIONS[id]?.name || id;
  };

  const unitCategories = {
    group1: group1.map(id => ({ id, name: getUnitCategoryName(id) })),
    group2: group2.map(id => ({ id, name: getUnitCategoryName(id) })),
  };

  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm h-full flex flex-col">
      <Tabs defaultValue="basic" className="w-full h-full flex flex-col">
        <TabsList className="grid w-full grid-cols-2 h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground">
          <TabsTrigger value="basic" className="inline-flex items-center justify-center  px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=active]:shadow-sm">{dict.common.basicUnits}</TabsTrigger>
          <TabsTrigger value="engineering" className="inline-flex items-center justify-center  px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=active]:shadow-sm">{dict.common.engineeringUnits}</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="flex-grow">
          <Tabs defaultValue={unitCategories.group1[0].id} className="w-full h-full flex flex-col">
            <TabsList className="inline-flex h-10 items-center justify-start bg-white dark:bg-gray-900 p-1 text-muted-foreground flex-wrap">
              {unitCategories.group1.map((category) => (
                <TabsTrigger key={category.id} value={category.id} className="inline-flex items-center justify-center px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 data-[state=active]:bg-white dark:bg-gray-900 data-[state=active]:text-blue-500 data-[state=active]:border-b-2 data-[state=active]:border-blue-500  ">{category.name}</TabsTrigger>
              ))}
            </TabsList>
            {unitCategories.group1.map((category) => (
              <TabsContent key={category.id} value={category.id} className="border-x border-b border-gray-200 rounded-b-md border-t border-gray-200 p-6 flex-grow">
                <NewUnitConverter category={category.id} />
              </TabsContent>
            ))}
          </Tabs>
        </TabsContent>

        <TabsContent value="engineering" className="flex-grow">
          <Tabs defaultValue={unitCategories.group2[0].id} className="w-full h-full flex flex-col">
            <TabsList className="inline-flex h-10 items-center justify-start bg-white dark:bg-gray-900 p-1 text-muted-foreground flex-wrap">
              {unitCategories.group2.map((category) => (
                <TabsTrigger key={category.id} value={category.id} className="inline-flex items-center justify-center px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 data-[state=active]:bg-white dark:bg-gray-900 data-[state=active]:text-blue-500 data-[state=active]:border-b-2 data-[state=active]:border-blue-500  ">{category.name}</TabsTrigger>
              ))}
            </TabsList>
            {unitCategories.group2.map((category) => (
              <TabsContent key={category.id} value={category.id} className="border-x border-b border-gray-200 rounded-b-md border-t border-gray-200 p-6 flex-grow">
                <NewUnitConverter category={category.id} />
              </TabsContent>
            ))}
          </Tabs>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CombinedUnitConverter;