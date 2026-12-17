import type { Metadata } from "next";
import CalculatorStructuredData from '@/components/seo/CalculatorStructuredData';
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import CalculatorClient from "./KoreanAgeClient";
import PageDictProvider from "@/i18n/PageDictProvider";
import { getPageDict } from "@/i18n/dictionaries";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/life/korean-age", "life", "korean-age");
}

function Page({ params }: { params: { locale: string } }) {
  return (
    <>
      <CalculatorStructuredData
        locale={params.locale}
        path="/calculators/life/korean-age"
        category="life"
        id="korean-age"
      />
      <CalculatorClient />
    </>
  );
}

export default function PageWithDict(props: { params: { locale: string } }) {
  return (
    <PageDictProvider
      locale={props.params.locale}
      sections={getPageDict(props.params.locale, ['koreanAge'])}
    >
      <Page {...props} />
    </PageDictProvider>
  );
}
