import type { Metadata } from "next";
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import { getPageDict } from "@/i18n/dictionaries";
import PageDictProvider from "@/i18n/PageDictProvider";
import CalculatorClient from "./MortgageCalculatorClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/finance/mortgage-calculator", "finance", "mortgage-calculator");
}

export default function Page({ params }: { params: { locale: string } }) {
  // 이 계산기는 사전 섹션(dict.mortgage)을 쓰므로 페이지 단위로 섹션만 내려준다.
  return (
    <PageDictProvider locale={params.locale} sections={getPageDict(params.locale, ["mortgage"])}>
      <CalculatorClient />
    </PageDictProvider>
  );
}
