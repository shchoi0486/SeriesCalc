import { BlockMath } from "react-katex";

import type { Metadata } from "next";
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import FaqItem from "@/components/calculators/FaqItem";
import CalculatorClient from "./JeonseVsWolseClient";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/finance/jeonse-vs-wolse", "finance", "jeonse-vs-wolse");
}

export default function JeonseVsWolsePage({ params }: { params: { locale: string } }) {
  const isKo = params.locale === "ko";

  const faq = [
    {
      q: isKo ? "전세 기회비용이란?" : "What is jeonse opportunity cost?",
      a: isKo ? "수억 원의 보증금을 묶어두면 그 돈을 은행에 넣었을 때 받을 수 있는 이자를 포기하게 됩니다. 이를 연금리·기간으로 환산한 값이 전세의 실질 비용입니다." : "Locking up a large deposit forfeits the interest you could have earned. That foregone interest, over the lease term, is jeonse's real cost.",
    },
    {
      q: isKo ? "월세가 항상 손해일까요?" : "Is renting always worse?",
      a: isKo ? "아닙니다. 예금 금리가 높거나 보증금이 클수록 전세 기회비용이 커져 월세가 유리해질 수 있습니다. 이사 잦은 경우에도 월세가 유리할 수 있습니다." : "No. When deposit rates are high or deposits are large, jeonse's opportunity cost grows, making renting competitive — especially if you move often.",
    },
  ];

  const infoSection = {
    calculatorDescription: (
      <div className="space-y-3">
        <p>{isKo ? "전세와 월세를 '보증금 예금 이자(기회비용)' 기준으로 비교해 나에게 유리한 주거 형태를 계산합니다." : "Compare Korea's jeonse (lump-sum deposit) and wolse (monthly rent) using the opportunity cost of deposit interest."}</p>
        <p>{isKo ? "전세는 매달 나가는 돈이 없지만 큰 보증금이 몇 년간 묶입니다. 월세는 보증금이 적은 대신 매달 현금이 나갑니다. 두 방식의 비용을 같은 잣대로 비교하려면 묶인 돈이 벌 수 있었던 이자, 즉 기회비용을 비용으로 셈해야 합니다." : "Jeonse takes no monthly payment but locks up a large deposit for years. Wolse needs a smaller deposit but drains cash every month. To compare them on one scale, count the interest the locked-up money could have earned as a cost."}</p>
        <p>{isKo ? "이 계산기는 보증금·월세·예금 금리·거주 기간을 바탕으로 두 방식을 같은 기간 비용으로 환산합니다. 세금, 보증보험료, 관리비, 이사 비용, 보증금 미반환 위험은 별도로 판단해야 합니다." : "The calculator converts both options into a cost over the same period from deposit, monthly rent, deposit rate and lease term. Taxes, guarantee insurance, maintenance fees, moving costs and deposit-return risk must be weighed separately."}</p>
      </div>
    ),
    howToUse: (
      <ol className="list-decimal pl-5 space-y-1">
        <li>{isKo ? "비교할 전세 보증금과 월세 조건(보증금·월세)을 입력합니다." : "Enter the jeonse deposit and the wolse terms (deposit and monthly rent)."}</li>
        <li>{isKo ? "예금 금리와 거주 기간을 넣습니다." : "Add the deposit interest rate and the lease period."}</li>
        <li>{isKo ? "같은 기간 총비용과 차액을 확인합니다." : "Compare total cost over the same period and the gap between options."}</li>
      </ol>
    ),
    calculationFormula: (
      <div className="p-4 mb-4 bg-muted rounded-lg text-center">
        <BlockMath math="전세비용 = 보증금 \times r \times t,\quad 월세비용 = 월세 \times 12 \times t" />
        <p className="text-xs text-muted-foreground mt-2">{isKo ? "r: 연 예금 금리, t: 기간(년)" : "r: annual deposit rate, t: years"}</p>
      </div>
    ),
    workedExamples: (
      <div className="space-y-2">
        <p>{isKo ? "예시: 전세 보증금 3억 원, 예금 금리 연 3%, 2년 거주라면 기회비용은 3억 × 0.03 × 2 = 1,800만 원입니다. 같은 기간 월세 70만 원(보증금 1,000만 원)이면 월세 비용은 70만 × 12 × 2 = 1,680만 원이고, 보증금 1,000만 원의 기회비용 60만 원을 더해 1,740만 원입니다. 이 조건에서는 월세 쪽 비용이 60만 원 적습니다." : "Example: a KRW 300M deposit at 3% for two years costs KRW 18M in foregone interest. Monthly rent of KRW 700,000 with a KRW 10M deposit costs KRW 16.8M in rent plus KRW 600,000 of foregone interest on the deposit, or KRW 17.4M — KRW 600,000 less under these assumptions."}</p>
        <p>{isKo ? "금리를 1%로 낮추면 전세 기회비용은 600만 원으로 줄어 전세가 유리해집니다. 결론이 금리에 민감하게 뒤집히는 것이 이 비교의 핵심입니다." : "Lower the rate to 1% and jeonse opportunity cost falls to KRW 6M, making jeonse the cheaper option. The verdict flipping with the rate is the point of the comparison."}</p>
      </div>
    ),
    usefulTips: (
      <ul className="list-disc pl-5 space-y-1">
        <li>{isKo ? "금리 상승기엔 전세 기회비용이 커집니다." : "Rising rates raise jeonse opportunity cost."}</li>
        <li>{isKo ? "보증금 반환 리스크(전세 사기 등)는 별도로 고려하세요." : "Consider deposit-return risk separately."}</li>
        <li>{isKo ? "전세자금대출을 쓰면 이자와 보증료가 실제 비용으로 더해집니다. 대출이자 계산기로 월 부담을 따로 구해 합산하세요." : "If you borrow for the deposit, loan interest and guarantee fees become real costs — add them from the loan calculator."}</li>
        <li>{isKo ? "계약갱신요구권을 쓰면 거주 기간이 늘어나 이사비·중개보수를 아낄 수 있습니다. 기간을 바꿔 두 번 계산해 비교해 보세요." : "Using the lease-renewal right extends the term and saves moving and brokerage costs; run the numbers for both periods."}</li>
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
