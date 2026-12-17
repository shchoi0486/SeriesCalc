import type { Metadata } from "next";
import CalculatorStructuredData from '@/components/seo/CalculatorStructuredData';
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import CalculatorClient from "./AnniversaryClient";
import PageDictProvider from "@/i18n/PageDictProvider";
import { getPageDict } from "@/i18n/dictionaries";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/life/anniversary", "life", "anniversary");
}

function Page({ params }: { params: { locale: string } }) {
  return (
    <>
      <CalculatorStructuredData
        locale={params.locale}
        path="/calculators/life/anniversary"
        category="life"
        id="anniversary"
      />
      <CalculatorClient />
    </>
  );
}

export default function PageWithDict(props: { params: { locale: string } }) {
  return (
    <PageDictProvider
      locale={props.params.locale}
      sections={getPageDict(props.params.locale, ['anniversary'])}
    >
      <Page {...props} />
    </PageDictProvider>
  );
}
