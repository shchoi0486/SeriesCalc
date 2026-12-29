import { BlockMath } from "react-katex";

import type { Metadata } from "next";
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import FaqItem from "@/components/calculators/FaqItem";
import CalculatorClient from "./AcquisitionTaxClient";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/finance/acquisition-tax", "finance", "acquisition-tax");
}

export default function AcquisitionTaxPage({ params }: { params: { locale: string } }) {
  const isKo = params.locale === "ko";

  const faq = [
    {
      q: isKo ? "다주택자 중과세율이 어떻게 되나요?" : "How does the multi-homeowner surcharge work?",
      a: isKo ? "조정대상지역 내 2주택은 8%, 3주택 이상은 12%의 높은 세율이 전체 취득가액에 적용됩니다(일반 1~3%에서 크게 오름)." : "In regulated areas, a 2nd home is taxed at 8% and a 3rd+ at 12% on the full price — far above the 1–3% base.",
    },
    {
      q: isKo ? "생애최초 구입 감면이란?" : "What is the first-time buyer relief?",
      a: isKo ? "생애 최초로 주택을 구입하고 취득가액이 12억 원 이하인 경우 취득세가 크게 감면(1% 수준)됩니다." : "First-time buyers purchasing under 1.2B KRW get a large acquisition-tax reduction (around 1%).",
    },
  ];

  const infoSection = {
    calculatorDescription: (
      <div className="space-y-3">
        <p>{isKo ? "주택 취득세를 조정대상지역·다주택자 중과세율·생애최초 감면을 반영해 계산합니다." : "Calculate Korean real-estate acquisition tax with regulated-area, multi-homeowner surcharges, and first-time relief."}</p>
        <p>{isKo ? "취득세는 집을 사면 반드시 내야 하는 지방세입니다. 매매 계약금과 잔금, 중개보수와는 별도로 준비해야 하므로, 잔금 날짜 전에 얼마가 나가는지 알고 있어야 자금 계획이 어긋나지 않습니다." : "Acquisition tax is a local tax due whenever you buy a home. It is separate from the deposit, the balance and the brokerage fee, so you need the amount before closing day or your cash plan breaks."}</p>
        <p>{isKo ? "세율은 취득가액과 주택 수, 지역 지정 여부, 생애최초 여부에 따라 달라집니다. 여기에 지방교육세가 붙고, 면적과 가액에 따라 농어촌특별세가 추가될 수 있습니다." : "The rate depends on the price, how many homes you own, whether the area is designated, and first-time-buyer status. Local education tax is added on top, and a rural special tax may apply depending on size and price."}</p>
      </div>
    ),
    howToUse: (
      <ol className="list-decimal pl-5 space-y-1">
        <li>{isKo ? "거래가액과 보유 주택 수를 입력합니다." : "Enter the price and number of homes owned."}</li>
        <li>{isKo ? "지역 구분(일반/조정대상)과 생애최초 여부를 선택합니다." : "Select area type and first-time status."}</li>
        <li>{isKo ? "취득세 합계를 확인합니다." : "Review total acquisition tax."}</li>
      </ol>
    ),
    calculationFormula: (
      <div className="p-4 mb-4 bg-muted rounded-lg text-center">
        <BlockMath math="세액 = 취득가액 \times 세율(+지방교육세\,10\%)" />
        <p className="text-xs text-muted-foreground mt-2">{isKo ? "세율: 일반 1~3%, 조정 2주택 8%, 3주택+ 12%" : "Rate: general 1–3%, 2nd home 8%, 3rd+ 12%"}</p>
      </div>
    ),
    workedExamples: (
      <div className="space-y-2">
        <p>{isKo ? "예시(가정): 취득가액 5억 원, 1주택, 일반 지역, 세율 1% 적용 → 취득세 500만 원, 지방교육세 50만 원(취득세의 10%)으로 합계 550만 원입니다." : "Example (assumed conditions): price KRW 500M, one home, general area, 1% rate → KRW 5M acquisition tax plus KRW 500,000 local education tax (10% of the acquisition tax), KRW 5.5M in total."}</p>
        <p>{isKo ? "같은 집을 조정대상지역에서 2주택으로 취득한다면 세율이 크게 올라 세액 자체가 몇 배로 바뀝니다. 같은 가액이라도 보유 주택 수와 지역 지정 여부를 먼저 확정해야 합니다." : "Buying the same home as a second property in a designated area raises the rate sharply and multiplies the bill. With the same price, the number of homes and the area designation decide the result."}</p>
      </div>
    ),
    usefulTips: (
      <ul className="list-disc pl-5 space-y-1">
        <li>{isKo ? "취득세는 매매가 아닌 '취득가액' 기준이며 신고가격과 등기부상 가액 중 큰 금액입니다." : "Tax base is the acquisition value (greater of reported price and registered value)."}</li>
        <li>{isKo ? "지방교육세·농어촌특별세가 추가될 수 있습니다." : "Local education and rural special taxes may apply on top."}</li>
        <li>{isKo ? "신고·납부 기한은 취득일부터 60일 이내이며, 위택스(wetax.go.kr)나 관할 지방자치단체에서 신고합니다. 기한을 넘기면 가산세가 붙습니다." : "File and pay within 60 days of acquisition, through the local e-tax service (wetax.go.kr) or your district office. Late filing adds a penalty."}</li>
        <li>{isKo ? "조정대상지역 지정과 다주택 중과 기준은 정책 변경이 잦습니다. 계약 전에 관할 지자체·위택스 안내로 현재 기준을 확인하세요." : "Area designations and multi-home surcharges change with policy. Confirm the current rules with your district office before signing."}</li>
        <li>{isKo ? "감면(생애최초 등)은 요건과 신청 절차가 따로 있습니다. 감면을 적용하려면 신고 시 함께 신청해야 하는 경우가 많습니다." : "Relief schemes such as first-time buyer reductions have their own conditions and paperwork, and usually must be claimed at filing."}</li>
      </ul>
    ),
    faq: (<div className="space-y-4">{faq.map((f, i) => (<FaqItem key={i} q={f.q} a={f.a} />))}</div>),
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <CalculatorClient infoSection={infoSection} />
    </>
  );
}
