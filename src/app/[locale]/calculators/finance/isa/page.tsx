import { BlockMath } from "react-katex";

import type { Metadata } from "next";
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import FaqItem from "@/components/calculators/FaqItem";
import CalculatorClient from "./IsaClient";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/finance/isa", "finance", "isa");
}

export default function IsaPage({ params }: { params: { locale: string } }) {
  const isKo = params.locale === "ko";

  const faq = [
    {
      q: isKo ? "ISA 비과세 한도는 얼마인가요?" : "What is the ISA tax-free limit?",
      a: isKo ? "일반 가입자는 이자·배당 소득 연 200만 원, 서민·농어촌 가입자는 400만 원까지 비과세(또는 분리과세 15.4%) 혜택이 있습니다." : "General members get 2M KRW/year and qualifying members 4M KRW/year of tax-free (or 15.4% separate-taxed) interest and dividends.",
    },
    {
      q: isKo ? "청년도약계좌는 무엇이 다른가요?" : "How is the Youth Leap Account different?",
      a: isKo ? "청년도약계좌는 비과세 한도가 더 크고, 소득·나이 요건을 충족하면 정부기여금과 비과세 혜택이 결합되어 만기 수령액이 크게 커집니다." : "The Youth Leap Account has a larger tax-free limit plus government matching contributions when income/age criteria are met, boosting maturity value.",
    },
  ];

  const infoSection = {
    calculatorDescription: (
      <div className="space-y-3">
        <p>{isKo ? "ISA와 청년도약계좌의 비과세·분리과세 혜택을 반영해 만기 예상 수령액과 일반계좌 대비 절세액을 계산합니다." : "Estimate the maturity value of ISA and Youth Leap Accounts with tax-free benefits and compare tax saved vs a normal account."}</p>
        <p>{isKo ? "일반 계좌에서는 이자·배당에 세금이 붙습니다. ISA는 일정 한도까지 세금을 빼지 않고, 청년도약계좌는 정부기여금까지 더해져 만기 금액이 커집니다. 두 제도 모두 '얼마를 넣고 얼마 동안 두는가'가 결과를 크게 바꿉니다." : "A normal account taxes interest and dividends. An ISA shields income up to a limit, and a Youth Leap Account adds government contributions on top, so the maturity value grows faster. In both, how much you pay in and for how long drives the outcome."}</p>
        <p>{isKo ? "이 계산기는 입력한 납입액·기간·수익률로 만기 금액과 절세액을 비교합니다. 비과세 한도, 납입한도, 가입 요건은 제도 개정으로 바뀔 수 있으므로 가입 전 금융기관 공시를 확인하세요." : "The calculator compares maturity value and tax saved from the contribution, term and return you enter. Tax-free and contribution limits change with legislation, so check the provider's current disclosure before you open an account."}</p>
      </div>
    ),
    howToUse: (
      <ol className="list-decimal pl-5 space-y-1">
        <li>{isKo ? "월 납입액과 기간, 예상 수익률을 입력합니다." : "Enter monthly contribution, term, and expected return."}</li>
        <li>{isKo ? "연 비과세 한도와 계좌 유형을 선택합니다." : "Set the annual tax-free limit and account type."}</li>
        <li>{isKo ? "만기 수령액과 절세액을 확인합니다." : "Review maturity value and tax saved."}</li>
      </ol>
    ),
    calculationFormula: (
      <div className="p-4 mb-4 bg-muted rounded-lg text-center">
        <BlockMath math="FV = m\frac{(1+r)^{n}-1}{r},\quad 세금 = \max(0, 이자-비과세한도)\times 0.154" />
        <p className="text-xs text-muted-foreground mt-2">{isKo ? "m: 월 납입액, r: 월 수익률, n: 총 개월" : "m: monthly, r: monthly rate, n: months"}</p>
      </div>
    ),
    workedExamples: (
      <div className="space-y-2">
        <p>{isKo ? "예시(가정): 월 50만 원씩 5년(60개월) 납입, 연 5% 수익률(월 환산 약 0.417%)이라면 단순 적립 원금은 3,000만 원이고, 복리로 불어난 만기 금액은 그보다 커집니다. 이자가 비과세 한도 안에 들어가면 세금 없이 수령합니다." : "Example (assumed): KRW 500,000 a month for five years is KRW 30M of contributions; at a 5% annual return (about 0.417% a month) compounding lifts the maturity value above that. If the interest stays inside the tax-free limit, it is received untaxed."}</p>
        <p>{isKo ? "수익률을 3%로 낮추면 같은 납입액에서도 만기 금액 차이가 수백만 원 벌어집니다. 기간을 늘리는 쪽이 수익률을 조금 올리는 것보다 결과에 크게 작용하는 경우가 많습니다." : "At 3% instead of 5%, the same contributions end up millions of won apart. Extending the term usually moves the result more than a small gain in return."}</p>
      </div>
    ),
    usefulTips: (
      <ul className="list-disc pl-5 space-y-1">
        <li>{isKo ? "비과세 한도를 채우는 게 핵심입니다." : "Maximizing the tax-free limit is key."}</li>
        <li>{isKo ? "청년도약계좌는 중도해지 시 혜택이 크게 줄어듭니다." : "Early withdrawal greatly reduces Youth Leap benefits."}</li>
        <li>{isKo ? "만기 전에 해지하면 받은 감면세액을 다시 내야 할 수 있습니다. 자금이 묶여도 괜찮은 돈으로 넣으세요." : "Closing the account early can claw back the tax benefit you received. Only contribute money you can leave invested."}</li>
        <li>{isKo ? "같은 납입액이라면 수수료와 운용 상품에 따라 결과가 달라집니다. 절세 혜택과 운용 비용을 함께 비교하세요." : "At the same contribution, fees and the underlying product change the result. Compare the tax benefit together with running costs."}</li>
        <li>{isKo ? "가입 요건(나이·소득·금융소득 종합과세 여부 등)은 해마다 공고가 달라집니다. 신청 전에 취급 금융기관의 공고문을 확인하세요." : "Eligibility rules — age, income, whether you are subject to composite financial-income taxation — are announced each year. Read the provider's current notice before applying."}</li>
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
