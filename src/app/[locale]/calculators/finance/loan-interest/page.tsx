import MethodNotes from "@/components/calculators/MethodNotes";
import CalculatorStructuredData from '@/components/seo/CalculatorStructuredData';
import TermGlossary from "@/components/calculators/TermGlossary";

import type { Metadata } from "next";
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import CalculatorClient from "./LoanInterestClient";
import { getDictionary, getPageDict } from "@/i18n/dictionaries";
import PageDictProvider from "@/i18n/PageDictProvider";
import { buildLocalizedInfo } from '@/i18n/localizedInfo';
import { makeL } from '@/i18n/inline';

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/finance/loan-interest", "finance", "loan-interest");
}



function LoanInterestPage({
  params,
}: {
  params: { locale: string };
}) {
  const isKo = params.locale === "ko";
  const dict = getDictionary(params.locale);
  const t = dict.loanInterest;
  const L = makeL(params.locale, 'loan-interest');
  const columns = [L("상환 방식", "Repayment type"), L("첫 달", "First month"), L("마지막 달", "Last month"), L("총이자", "Total interest")];
  const rows = [
    [L("원리금균등", "Equal payment"), L("506,685원", "$506.69"), L("506,685원", "$506.69"), L("82,406,712원", "$82,406.71")],
    [L("원금균등", "Equal principal"), L("652,778원", "$652.78"), L("278,819원", "$278.82"), L("67,687,500원", "$67,687.50")],
    [L("만기일시(매월 이자 납부)", "Bullet (interest paid monthly)"), L("375,000원", "$375.00"), L("100,375,000원", "$100,375.00"), L("135,000,000원", "$135,000.00")],
  ];

  const localizedInfo = buildLocalizedInfo(params.locale, 'loan-interest');

  const infoSection = localizedInfo ?? {
    calculatorDescription: (
      <>
        <div dangerouslySetInnerHTML={{ __html: t.descriptionContent }} />
        <TermGlossary items={[
          { term: t.tabs.equalPayment, desc: t.glossary.equalPayment },
          { term: t.tabs.equalPrincipal, desc: t.glossary.equalPrincipal },
          { term: t.tabs.bulletLoan, desc: t.glossary.bulletLoan },
        ]} />
      </>
    ),
    calculationFormula: (
      <div dangerouslySetInnerHTML={{ __html: t.formulaContent }} />
    ),
    workedExamples: (
      <MethodNotes title={L("같은 금리로 세 가지 상환 방식 비교", "Compare three repayment methods at the same rate")}
        sourcesTitle={L("출처", "Sources")}
        sources={[{ href: "https://www.consumerfinance.gov/ask-cfpb/how-does-paying-down-a-mortgage-work-en-1943/", label: L("미국 소비자금융보호국(CFPB), 주택담보대출 상환 방식 (2026-11-20 검토)", "CFPB: How does paying down a mortgage work? (reviewed November 20, 2026)") }]}
        guide={{ href: `/${params.locale}/guides/mortgage-repayment-types`, label: L("원리금균등·원금균등 비교 가이드", "Guide to equal-payment and equal-principal loans") }}>
        <p>{L("예시 입력: 원금 1억원, 고정금리 연 4.5%, 30년(360개월). 월이율은 4.5% ÷ 12 = 0.375%이므로 첫 달 이자는 세 방식 모두 375,000원입니다. 아래 금액은 표시용으로 원 단위에서 반올림했습니다.", "Example inputs: $100,000, 4.5% fixed annual rate, 30 years (360 months). The monthly rate is 4.5% ÷ 12 = 0.375%, so first-month interest is $375 in every case. Figures are rounded for display only.")}</p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead><tr>{columns.map(col => <th key={col} scope="col" className="border-b p-2 text-foreground">{col}</th>)}</tr></thead>
            <tbody>{rows.map(([method, ...values]) => <tr key={method}><th scope="row" className="border-b p-2 font-medium text-foreground">{method}</th>{values.map((value, i) => <td key={i} className="border-b p-2 whitespace-nowrap tabular-nums">{value}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p>{L("원금균등은 원리금균등보다 첫 달에 약 146,092원을 더 내지만 총이자는 약 1,472만원 적습니다. 만기일시상환은 처음에 가장 적게 내도 만기에 원금 전액을 한 번에 갚아야 합니다. 월 예산을 먼저 확인한 뒤 총이자도 비교하세요.", "Equal principal costs $146.09 more in month one than equal payment but saves about $14,719 in interest. The bullet loan is cheapest at first but requires the entire principal at maturity. Check whether the first and final payments fit your budget, then compare total interest.")}</p>
        <p>{L("가정과 한계: 매월 말 납부, 금리 변화와 중도상환 없음. 수수료·세금·보험·일할 계산은 제외하므로 실제 청구액과 다를 수 있습니다. 약정의 금리와 청구 기준을 확인하세요.", "Assumptions and limits: end-of-month payments, no rate resets or prepayments. Fees, taxes, insurance and day-count conventions are excluded. Use your lender's payment schedule for the actual amount due.")}</p>
      </MethodNotes>
    ),
    usefulTips: (
      <div dangerouslySetInnerHTML={{ __html: t.tipsContent }} />
    ),
  };

  return (
    <>
      <CalculatorStructuredData
        locale={params.locale}
        path="/calculators/finance/loan-interest"
        category="finance"
        id="loan-interest"
      />
      <CalculatorClient infoSection={infoSection} />
    </>
  );
}

export default function LoanInterestPageWithDict(props: { params: { locale: string } }) {
  return (
    <PageDictProvider
      locale={props.params.locale}
      sections={getPageDict(props.params.locale, ['loanInterest'])}
    >
      <LoanInterestPage {...props} />
    </PageDictProvider>
  );
}
