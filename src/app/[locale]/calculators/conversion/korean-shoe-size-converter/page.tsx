import type { Metadata } from "next";
import CalculatorStructuredData from '@/components/seo/CalculatorStructuredData';
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import CalculatorClient from "./KoreanShoeSizeConverterClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/conversion/korean-shoe-size-converter", "conversion", "korean-shoe-size-converter");
}

export default function Page(props: { params: { locale: string } }) {
  return (
    <>
      <CalculatorStructuredData
        locale={props.params.locale}
        path="/calculators/conversion/korean-shoe-size-converter"
        category="conversion"
        id="korean-shoe-size-converter"
      />
      <CalculatorClient />
    </>
  );
}
