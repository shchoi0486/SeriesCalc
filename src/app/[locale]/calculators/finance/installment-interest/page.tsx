import type { Metadata } from "next";
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import CalculatorClient from "./InstallmentInterestClient";
import PageDictProvider from "@/i18n/PageDictProvider";
import { getPageDict } from "@/i18n/dictionaries";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/finance/installment-interest", "finance", "installment-interest");
}

function Page() {
  return <CalculatorClient />;
}

export default function PageWithDict(props: { params: { locale: string } }) {
  return (
    <PageDictProvider
      locale={props.params.locale}
      sections={getPageDict(props.params.locale, ['installmentInterest'])}
    >
      <Page />
    </PageDictProvider>
  );
}
