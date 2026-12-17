import TermGlossary from "@/components/calculators/TermGlossary";
import FaqItem from "@/components/calculators/FaqItem";

import type { Metadata } from "next";
import { buildCalculatorMetadata } from "@/lib/calculatorSeo";
import CalculatorClient from "./CurrencyConverterClient";
import { getDictionary, getPageDict } from "@/i18n/dictionaries";
import PageDictProvider from "@/i18n/PageDictProvider";
import { makeL } from "@/i18n/inline";
import { buildLocalizedInfo } from "@/i18n/localizedInfo";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildCalculatorMetadata(params.locale, "/calculators/conversion/currency-converter", "conversion", "currency-converter");
}



function CurrencyConverterPage({
  params,
}: {
  params: { locale: string };
}) {
  const dict = getDictionary(params.locale);
  const t = dict.currencyConverter;

  const L = makeL(params.locale, 'currency-converter');

  const faqs = [
    {
      q: L('환율은 어디에서 가져오며 얼마나 자주 갱신되나요?', 'Where does the exchange rate come from and how often is it updated?'),
      a: L('이 계산기는 중간환율(시장 기준 환율)을 실시간으로 조회해 사용하며, 조회에 실패하면 내장된 기준 환율로 계산합니다. 환율은 하루에 한 번 갱신되며 결과 화면에 기준 시각이 표시됩니다. 실제 거래 전에는 은행이나 금융기관이 제공하는 최신 환율을 확인하세요.', 'This calculator fetches mid-market rates and displays the update time with the result. If the lookup fails, it falls back to built-in reference rates. Rates refresh once a day, so check the latest rate from a bank or financial institution before an actual transaction.'),
    },
    {
      q: L('환율이 고정값인가요, 실시간인가요?', 'Is the exchange rate static or live?'),
      a: L('시장 중간환율을 실시간으로 조회하며, 네트워크 문제로 조회가 안 되면 내장 기준 환율로 대체합니다. 어느 쪽인지는 결과 아래 안내 문구로 확인할 수 있습니다.', 'The calculator fetches live mid-market rates and falls back to built-in reference rates when the network request fails. The caption under the results tells you which one is in use.'),
    },
    {
      q: L('반대 방향 환율은 어떻게 구하나요?', 'How do I get the inverse exchange rate?'),
      a: L('반대 방향 환율은 1을 원래 환율로 나누면 됩니다. 예를 들어 1 USD = 1,350 KRW라면 1 KRW = 1 / 1,350 ≈ 0.00074 USD입니다.', 'Divide 1 by the original rate to get the inverse. For example, if 1 USD = 1,350 KRW, then 1 KRW = 1 / 1,350 ≈ 0.00074 USD.'),
    },
    {
      q: L('통화 기호(₩, $, €)는 어떻게 표시되나요?', 'How are currency symbols (₩, $, €) shown?'),
      a: L('국제적으로 통용되는 통화 코드(예: KRW, USD, EUR)와 기호가 함께 사용됩니다. KRW(원화)는 ₩, USD(달러)는 $, EUR(유로)는 € 기호로 표시되며, 지역에 따라 표기 방식이 다를 수 있습니다.', 'Internationally recognized currency codes (e.g., KRW, USD, EUR) are used together with symbols. KRW uses ₩, USD uses $, and EUR uses €, though notation can vary by region.'),
    },
    {
      q: L('은행 환율과 왜 다른가요?', 'Why does the result differ from the bank rate?'),
      a: L('은행은 매매 기준율, 환전 수수료, 송금 수수료 등이 반영된 환율을 적용합니다. 이 계산기는 중간 기준 환율(참고용)만 사용하므로 실제 은행 환율과 차이가 있을 수 있습니다.', 'Banks apply rates that include the base trading rate, exchange commissions, and transfer fees. This calculator only uses a mid-market reference rate, so it can differ from the actual bank rate.'),
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(f => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const infoSection = buildLocalizedInfo(params.locale, 'currency-converter') ?? {
    calculatorDescription: (
      <div className="space-y-4">
        <p>
          <strong>{t.calculatorDescription.p1}</strong>
        </p>
        <p>
          {t.calculatorDescription.p2}
        </p>
        <p>
          {t.calculatorDescription.p3}
        </p>
        <p className="p-4 bg-muted rounded-lg border-l-4 border-primary">
          {t.calculatorDescription.note}
        </p>
        <TermGlossary items={[
          { term: t.glossary[0].term, desc: t.glossary[0].desc },
          { term: t.glossary[1].term, desc: t.glossary[1].desc },
          { term: t.glossary[2].term, desc: t.glossary[2].desc },
        ]} />
      </div>
    ),
    calculationFormula: (
      <div className="space-y-6">
        <div>
          <h4 className="font-bold text-lg mb-2 border-l-4 border-border pl-3">{t.formulaTitle}</h4>
          <p>{t.formulaExample}</p>
          <div className="my-2 p-3 bg-muted rounded-lg">
            <p className="font-mono text-sm text-center">{t.formulaResult}</p>
          </div>
        </div>
      </div>
    ),
    usefulTips: (
      <div className="space-y-6">
        <div className="p-4 bg-muted rounded-lg border-l-4 border-primary">
          <h4 className="font-bold text-lg mb-2">{t.tips.title1}</h4>
          <ul className="list-disc list-inside space-y-2 mt-2">
            {t.tips.items1.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
        <div className="p-4 bg-muted rounded-lg border-l-4 border-primary">
          <h4 className="font-bold text-lg mb-2">{t.tips.title2}</h4>
          <ul className="list-disc list-inside space-y-2 mt-2">
            {t.tips.items2.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
        <div className="p-4 bg-muted rounded-lg border-l-4 border-primary">
          <h4 className="font-bold text-lg mb-2">{t.tips.title3}</h4>
          <ul className="list-disc list-inside space-y-2 mt-2">
            {t.tips.items3.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
        <div className="p-4 bg-muted rounded-lg border-l-4 border-primary">
          <h4 className="font-bold text-lg mb-2">{t.tips.title4}</h4>
          <ul className="list-disc list-inside space-y-2 mt-2">
            {t.tips.items4.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
        <div className="p-4 bg-muted rounded-lg border-l-4 border-primary">
          <h4 className="font-bold text-lg mb-2">{t.tips.title5}</h4>
          <ul className="list-disc list-inside space-y-2 mt-2">
            {t.tips.items5.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
        <div className="p-4 bg-muted rounded-lg border-l-4 border-primary">
          <h4 className="font-bold text-lg mb-2">{t.tips.title6}</h4>
          <ul className="list-disc list-inside space-y-2 mt-2">
            {t.tips.items6.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
      </div>
    ),
    howToUse: (
      <div className="space-y-4">
        <ol className="list-decimal list-inside space-y-2">
          <li>{L('변환할 통화(출발 통화)를 선택하세요 (예: USD).', 'Select the source currency you want to convert from (e.g., USD).')}</li>
          <li>{L('변환 후의 통화(도착 통화)를 선택하세요 (예: KRW).', 'Select the target currency you want to convert to (e.g., KRW).')}</li>
          <li>{L('변환할 금액을 입력하세요.', 'Enter the amount to convert.')}</li>
          <li>{L('변환 버튼을 누르면 결과가 표시됩니다. 결과 아래에서 환율 기준 시각을 확인하세요.', 'Press convert to see the result. The rate timestamp is shown under the results.')}</li>
        </ol>
      </div>
    ),
    workedExamples: (
      <div className="space-y-4">
        <div className="p-4 bg-muted rounded-lg border-l-4 border-primary">
          <h4 className="font-bold text-base mb-2">{L('USD → KRW 변환', 'USD → KRW Conversion')}</h4>
          <p className="text-sm">{L('환율 1 USD = 1,350 KRW일 때, 100 USD는 100 × 1,350 = 135,000 KRW입니다.', 'At an exchange rate of 1 USD = 1,350 KRW, 100 USD equals 100 × 1,350 = 135,000 KRW.')}</p>
        </div>
        <div className="p-4 bg-muted rounded-lg border-l-4 border-primary">
          <h4 className="font-bold text-base mb-2">{L('KRW → USD 변환', 'KRW → USD Conversion')}</h4>
          <p className="text-sm">{L('환율 1 USD = 1,350 KRW일 때, 1,000,000 KRW는 1,000,000 ÷ 1,350 ≈ 740.74 USD입니다.', 'At an exchange rate of 1 USD = 1,350 KRW, 1,000,000 KRW equals 1,000,000 ÷ 1,350 ≈ 740.74 USD.')}</p>
        </div>
      </div>
    ),
    faq: (
      <div className="space-y-4">
        {faqs.map((f, i) => (
          <FaqItem key={i} q={f.q} a={f.a} />
        ))}
      </div>
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <CalculatorClient infoSection={infoSection} />
    </>
  );
}

export default function CurrencyConverterPageWithDict(props: { params: { locale: string } }) {
  return (
    <PageDictProvider
      locale={props.params.locale}
      sections={getPageDict(props.params.locale, ['currencyConverter'])}
    >
      <CurrencyConverterPage {...props} />
    </PageDictProvider>
  );
}
