import type { Metadata } from "next";
import CalculatorStructuredData from '@/components/seo/CalculatorStructuredData';
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import CalculatorClient from "./RandomStringGeneratorClient";
import PageDictProvider from "@/i18n/PageDictProvider";
import { getPageDict } from "@/i18n/dictionaries";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/others/random-string-generator", "others", "random-string-generator");
}

function Page({ params }: { params: { locale: string } }) {
  return (
    <>
      <CalculatorStructuredData
        locale={params.locale}
        path="/calculators/others/random-string-generator"
        category="others"
        id="random-string-generator"
      />
      <CalculatorClient />
    </>
  );
}

export default function PageWithDict(props: { params: { locale: string } }) {
  return (
    <PageDictProvider
      locale={props.params.locale}
      sections={getPageDict(props.params.locale, ['randomStringGenerator'])}
    >
      <Page {...props} />
    </PageDictProvider>
  );
}
