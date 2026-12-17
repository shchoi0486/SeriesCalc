import type { Metadata } from "next";
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import CalculatorClient from "./DateDifferenceClient";
import PageDictProvider from "@/i18n/PageDictProvider";
import { getPageDict } from "@/i18n/dictionaries";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/life/date-difference", "life", "date-difference");
}

function Page() {
  return <CalculatorClient />;
}

export default function PageWithDict(props: { params: { locale: string } }) {
  return (
    <PageDictProvider
      locale={props.params.locale}
      sections={getPageDict(props.params.locale, ['dateDifference'])}
    >
      <Page />
    </PageDictProvider>
  );
}
