import type { Metadata } from "next";
import CalculatorStructuredData from '@/components/seo/CalculatorStructuredData';
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import CalculatorClient from "./RandomNumberGeneratorClient";
import PageDictProvider from "@/i18n/PageDictProvider";
import { getPageDict } from "@/i18n/dictionaries";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/others/random-number-generator", "others", "random-number-generator");
}

function Page({ params }: { params: { locale: string } }) {
  return (
    <>
      <CalculatorStructuredData
        locale={params.locale}
        path="/calculators/others/random-number-generator"
        category="others"
        id="random-number-generator"
      />
      <CalculatorClient />
    </>
  );
}

export default function PageWithDict(props: { params: { locale: string } }) {
  return (
    <PageDictProvider
      locale={props.params.locale}
      sections={getPageDict(props.params.locale, ['randomNumberGenerator'])}
    >
      <Page {...props} />
    </PageDictProvider>
  );
}
