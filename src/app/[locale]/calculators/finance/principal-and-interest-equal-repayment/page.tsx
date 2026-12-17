import type { Metadata } from "next";
import CalculatorStructuredData from '@/components/seo/CalculatorStructuredData';
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import CalculatorClient from "./PrincipalAndInterestEqualRepaymentClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/finance/principal-and-interest-equal-repayment", "finance", "principal-and-interest-equal-repayment");
}

export default function Page(props: { params: { locale: string } }) {
  return (
    <>
      <CalculatorStructuredData
        locale={props.params.locale}
        path="/calculators/finance/principal-and-interest-equal-repayment"
        category="finance"
        id="principal-and-interest-equal-repayment"
      />
      <CalculatorClient />
    </>
  );
}
