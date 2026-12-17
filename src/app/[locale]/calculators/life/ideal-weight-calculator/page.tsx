import type { Metadata } from "next";
import CalculatorStructuredData from '@/components/seo/CalculatorStructuredData';
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import CalculatorClient from "./IdealWeightCalculatorClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/life/ideal-weight-calculator", "life", "ideal-weight-calculator");
}

export default function Page(props: { params: { locale: string } }) {
  return (
    <>
      <CalculatorStructuredData
        locale={props.params.locale}
        path="/calculators/life/ideal-weight-calculator"
        category="life"
        id="ideal-weight-calculator"
      />
      <CalculatorClient />
    </>
  );
}
