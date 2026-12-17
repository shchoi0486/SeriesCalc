import type { Metadata } from "next";
import CalculatorStructuredData from '@/components/seo/CalculatorStructuredData';
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import CalculatorClient from "./StandardDeviationCalculatorClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/science/standard-deviation-calculator", "science", "standard-deviation-calculator");
}

export default function Page(props: { params: { locale: string } }) {
  return (
    <>
      <CalculatorStructuredData
        locale={props.params.locale}
        path="/calculators/science/standard-deviation-calculator"
        category="science"
        id="standard-deviation-calculator"
      />
      <CalculatorClient />
    </>
  );
}
