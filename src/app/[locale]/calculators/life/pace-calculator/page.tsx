import type { Metadata } from "next";
import CalculatorStructuredData from '@/components/seo/CalculatorStructuredData';
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import CalculatorClient from "./PaceCalculatorClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/life/pace-calculator", "life", "pace-calculator");
}

export default function Page(props: { params: { locale: string } }) {
  return (
    <>
      <CalculatorStructuredData
        locale={props.params.locale}
        path="/calculators/life/pace-calculator"
        category="life"
        id="pace-calculator"
      />
      <CalculatorClient />
    </>
  );
}
