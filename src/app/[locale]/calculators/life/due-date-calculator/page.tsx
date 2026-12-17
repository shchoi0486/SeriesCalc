import type { Metadata } from "next";
import CalculatorStructuredData from '@/components/seo/CalculatorStructuredData';
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import CalculatorClient from "./DueDateCalculatorClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/life/due-date-calculator", "life", "due-date-calculator");
}

export default function Page(props: { params: { locale: string } }) {
  return (
    <>
      <CalculatorStructuredData
        locale={props.params.locale}
        path="/calculators/life/due-date-calculator"
        category="life"
        id="due-date-calculator"
      />
      <CalculatorClient />
    </>
  );
}
