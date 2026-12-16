import type { Metadata } from "next";
import MethodNotes from "@/components/calculators/MethodNotes";
import TermGlossary from "@/components/calculators/TermGlossary";
import { en } from "@/i18n/dictionaries/en";
import { ko } from "@/i18n/dictionaries/ko";
import SalaryCalculatorClient from "./SalaryCalculatorClient";

const CALC_PATH = "/calculators/finance/salary";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const locale = params.locale === "ko" ? "ko" : "en";
  const t = (locale === "ko" ? ko : en).salary;
  const title = t.title;
  const description = t.description;

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${CALC_PATH}`,
      languages: {
        ko: `/ko${CALC_PATH}`,
        en: `/en${CALC_PATH}`,
        "x-default": `/en${CALC_PATH}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}${CALC_PATH}`,
      type: "website",
      siteName: "SeriesCalc",
      locale: locale === "ko" ? "ko_KR" : "en_US",
    },
  };
}

export default function SalaryCalculatorPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale === "ko" ? "ko" : "en";
  const isKo = locale === "ko";
  const L = (ko: string, en: string) => isKo ? ko : en;

  const infoSection = {
    calculatorDescription: (
      <div className="text-base leading-relaxed space-y-4">
        <p>{L("한국 근로자의 연봉을 12개월로 나눠 월 급여를 구하고, 보험료와 세금을 뺀 실수령액을 추정합니다. 월 예산이나 두 연봉 제안의 차이를 살펴보는 도구이며 급여명세서를 대신하지 않습니다.", "Estimate monthly take-home from a South Korean annual salary in KRW. The model divides annual pay into 12 equal installments and subtracts estimated employee premiums and taxes. Use it to compare offers or plan a budget, not as a substitute for a payslip.")}</p>
        <TermGlossary items={[
          { term: isKo ? '4대 보험' : 'Four Insurances', desc: isKo ? '국민연금·건강보험·장기요양보험·고용보험을 묶어 이르는 말로, 근로자의 사회안전망을 위해 급여에서 공제됩니다.' : 'An umbrella term for National Pension, Health Insurance, Long-term Care Insurance, and Employment Insurance, deducted from wages to fund workers’ social safety net.' },
          { term: isKo ? '비과세 소득' : 'Non-taxable Income', desc: isKo ? '식대, 차량유지비 등 과세 대상에서 제외되는 소득으로, 이를 활용하면 4대 보험료와 소득세를 함께 절약할 수 있습니다.' : 'Income excluded from the tax base, such as meal and vehicle allowances; using it saves both insurance premiums and income tax.' },
          { term: isKo ? '지방소득세' : 'Local Income Tax', desc: isKo ? '소득세의 10%로 산출되어 함께 공제되는 세금입니다.' : 'A tax calculated as 10% of the income tax and deducted together with it.' },
        ]} />
      </div>
    ),
    workedExamples: (
      <MethodNotes title={L("연봉 5,000만원과 5,500만원 비교", "Compare KRW 50 million and 55 million offers")}
        sourcesTitle={L("2026년 적용 기준과 확인 자료", "2026 rates and official references")}
        sources={[
          { href: "https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7862", label: L("국세청: 근로소득 원천징수와 간이세액표 (2026-12-16 확인)", "National Tax Service: wage withholding and the simplified table (checked December 16, 2026)") },
          { href: "https://www.nps.or.kr/pnsinfo/ntpsklg/getOHAF0038M0.do", label: L("국민연금공단: 기준소득월액 상·하한 (2026-07-01~2027-06-30)", "National Pension Service: standard monthly income limits (July 2026 to June 2027)") },
          { href: "https://www.mohw.go.kr/board.es?act=view&bid=0027&list_no=1487279&mid=a10503000000", label: L("보건복지부: 2026년 건강보험료율", "Ministry of Health and Welfare: 2026 health insurance rate") },
          { href: "https://www.mohw.go.kr/board.es?act=view&bid=0027&list_no=1487817&mid=a10503010100&nPage=1&tag=", label: L("보건복지부: 2026년 장기요양보험료율", "Ministry of Health and Welfare: 2026 long-term care rate") },
        ]}
        guide={{ href: `/${locale}/guides/salary-take-home`, label: L("연봉 실수령액 가이드: 급여명세서와 비교하기", "Take-home pay guide: compare against your payslip") }}>
        <p>{L("두 경우 모두 연봉 안에 비과세액 240만원이 포함돼 있고, 부양가족 입력은 본인만 1명, 급여는 12번 균등 지급된다고 가정합니다. 비과세액을 연봉에 따로 더하지 않습니다.", "For both offers, enter 2.4 million in annual non-taxable pay already included in the gross figure, one person (yourself), and assume 12 equal pay periods. Do not add the allowance to gross again.")}</p>
        <ul className="list-disc pl-5 space-y-1 tabular-nums">
          <li>{L("5,000만원: 월 세전 약 4,166,667원 − 월 공제 약 655,187원 = 월 실수령 약 3,511,479원.", "50 million: gross about KRW 4,166,667 per month, deductions about KRW 655,187, estimated take-home KRW 3,511,479.")}</li>
          <li>{L("5,500만원: 월 세전 약 4,583,333원 − 월 공제 약 757,723원 = 월 실수령 약 3,825,610원.", "55 million: gross about KRW 4,583,333 per month, deductions about KRW 757,723, estimated take-home KRW 3,825,610.")}</li>
        </ul>
        <p>{L("세전 차이는 월 약 416,667원, 이 계산기의 실수령액 차이는 약 314,131원입니다. 중간 값은 반올림 전 수치로 계산하므로 표시 숫자를 빼면 1원 차이가 날 수 있습니다.", "The gross gap is about KRW 416,667 a month. The model estimates a take-home gap of about KRW 314,131. Figures are rounded after calculation, so subtracting displayed components can differ by 1 won.")}</p>
        <p>{L("한계: 2026년 보험료 가정을 사용한 추정치입니다. 실제 월 원천징수는 간이세액표와 선택 비율(80·100·120%), 공제대상 가족 및 상여 지급 방식에 따라 달라지며 연말정산 결과와도 다릅니다. 급여 담당자에게 고정급·변동 상여를 나눠 확인하고, 급여명세서와 국세청 표를 기준으로 맞춰 보세요.", "Limits: this is a model using 2026 premium assumptions. Actual withholding depends on the official table, your election (80%, 100% or 120%), eligible dependents and bonus timing. It is separate from annual settlement. Ask payroll to split fixed and variable pay, then check the payslip and official table.")}</p>
      </MethodNotes>
    ),
    calculationFormula: (
      <div className="text-base leading-relaxed space-y-6">
        <p className="font-semibold">{isKo ? '실수령액은 연봉에서 비과세 소득을 제외한 과세 대상 금액을 기준으로 각종 공제 항목을 뺀 금액입니다. 주요 공제 항목은 다음과 같습니다. (2026년 기준)' : 'Net take-home is the amount after subtracting various deductions from the taxable base (annual salary minus non-taxable income). Major deduction items are as follows. (as of 2026)'}</p>

        <div className="p-4 bg-muted rounded-lg border-l-4 border-primary">
          <h3 className="text-lg font-bold text-primary mb-3">{isKo ? '1. 4대 사회보험' : '1. Four Social Insurances'}</h3>
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>{isKo ? <><strong>국민연금 (근로자 4.75%):</strong> 기준소득월액의 4.75%를 공제합니다. (2026.7~2027.6 기준 상한 659만원, 하한 41만원)</> : <><strong>National Pension (employee 4.75%):</strong> 4.75% of standard monthly income is deducted. (range 410K–6.59M for Jul 2026–Jun 2027)</>}
            </li>
            <li>{isKo ? <><strong>건강보험 (근로자 3.595%):</strong> 과세 대상 월 급여의 3.595%를 공제합니다.</> : <><strong>Health Insurance (employee 3.595%):</strong> 3.595% of taxable monthly pay is deducted.</>}</li>
            <li>{isKo ? <><strong>장기요양보험:</strong> 산출된 건강보험료의 13.14%를 추가로 공제합니다. (요율은 매년 변동될 수 있습니다)</> : <><strong>Long-term Care Insurance:</strong> An additional 13.14% of the computed health insurance premium is deducted. (rate may change yearly)</>}</li>
            <li>{isKo ? <><strong>고용보험 (근로자 0.9%):</strong> 전체 월 급여의 0.9%를 공제합니다.</> : <><strong>Employment Insurance (employee 0.9%):</strong> 0.9% of total monthly pay is deducted.</>}</li>
          </ul>
        </div>

        <div className="p-4 bg-muted rounded-lg border-l-4 border-primary">
          <h3 className="text-lg font-bold text-primary mb-3">{isKo ? '2. 소득세 및 지방소득세' : '2. Income Tax and Local Income Tax'}</h3>
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>{isKo ? <><strong>소득세:</strong> 연간 과세소득에서 근로소득공제·기본공제(1인당 150만원)·연금보험료공제를 뺀 과세표준에 8단계 누진세율을 적용한 뒤, 근로소득세액공제를 반영해 월 원천징수액을 추정합니다. 국세청 간이세액표를 직접 적용한 값은 아니며, 실제 원천징수액과의 차이는 근로자별로 달라집니다.</> : <><strong>Income Tax:</strong> We estimate monthly withholding by applying the 8-bracket progressive rates to annual taxable income after the earned-income deduction, personal deduction (1.5M per dependent), and pension premium deduction, then applying the earned-income tax credit. This does not use the official NTS withholding table. The difference from actual withholding varies by employee.</>}</li>
            <li>{isKo ? <><strong>지방소득세:</strong> 산출된 소득세의 10%를 공제합니다.</> : <><strong>Local Income Tax:</strong> 10% of the computed income tax is deducted.</>}</li>
          </ul>
        </div>
      </div>
    ),
    usefulTips: (
      <div className="text-base leading-relaxed space-y-8">
        <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">{isKo ? '💡 연봉 200% 활용을 위한 직장인 재테크 꿀팁' : '💡 Smart Money Tips to Get 200% from Your Salary'}</h2>

        <div className="p-5 rounded-lg bg-muted border-l-4 border-primary">
          <h3 className="font-bold text-lg text-primary">{isKo ? "1. '비과세 항목'을 최대로 활용하라" : "1. Maximize 'Non-taxable Items'"}</h3>
          <p className="mt-2">{isKo ? '연봉 협상 시, 비과세 항목을 적극적으로 활용하면 실질 소득을 높일 수 있습니다. 대표적인 비과세 항목은 다음과 같습니다.' : 'When negotiating salary, actively using non-taxable items can raise your real income. Representative non-taxable items are as follows.'}</p>
          <ul className="list-disc list-inside mt-3 space-y-2 text-sm">
            <li>{isKo ? <><strong>식대:</strong> 월 20만원까지 비과세 (연 240만원)</> : <><strong>Meal allowance:</strong> Up to 200K/month non-taxable (2.4M/year)</>}</li>
            <li>{isKo ? <><strong>차량유지비(자가운전보조금):</strong> 본인 명의 차량을 업무에 사용할 경우 월 20만원까지 비과세</> : <><strong>Vehicle upkeep (own-car subsidy):</strong> Up to 200K/month non-taxable if you use your own car for work</>}</li>
            <li>{isKo ? <><strong>육아수당:</strong> 만 6세 이하 자녀가 있을 경우 월 20만원까지 비과세</> : <><strong>Childcare allowance:</strong> Up to 200K/month non-taxable if you have a child under 6</>}</li>
          </ul>
          <p className="mt-2 text-sm">{isKo ? '예를 들어 연봉 5,000만원인 경우, 식대 비과세 240만원을 적용하면 과세 대상 소득이 4,760만원으로 줄어들어 4대 보험료와 소득세를 모두 절약할 수 있습니다.' : 'For example, with a 50M annual salary, applying the 2.4M meal non-taxable reduces taxable income to 47.6M, saving both insurance premiums and income tax.'}</p>
        </div>

        <div className="p-5 rounded-lg bg-muted border-l-4 border-primary">
          <h3 className="font-bold text-lg text-primary">{isKo ? "2. 연말정산, 미리 준비하는 자가 '13월의 월급'을 얻는다" : "2. Year-end Settlement: Prepare Early to Earn Your '13th Month's Pay'"}</h3>
          <p className="mt-2">{isKo ? '연말정산은 1년 동안 낸 세금을 최종 정산하는 과정입니다. 어떻게 준비하느냐에 따라 세금을 돌려받을 수도, 더 낼 수도 있습니다. 신용카드/체크카드 사용액, 의료비, 교육비, 월세액 등 공제 항목을 꼼꼼히 챙겨두세요. 특히 ' : 'Year-end settlement is the process of finalizing the tax paid over the year. Depending on preparation, you may get a refund or pay more. Carefully gather deductions such as credit/debit card spending, medical, education, and rent expenses. In particular, '}<strong>{isKo ? '연금저축/IRP' : 'Pension Savings / IRP'}</strong>{isKo ? '는 연간 최대 900만원까지 세액공제가 가능한 강력한 절세 상품이므로, 노후 준비와 절세를 동시에 잡는 것을 추천합니다.' : ' allows tax credits up to 9M per year—a powerful tax saver—so we recommend it to combine retirement prep and tax saving.'}</p>
        </div>

        <div className="p-5 rounded-lg bg-muted border-l-4 border-primary">
          <h3 className="font-bold text-lg text-primary">{isKo ? "3. 연봉 협상, '세전' 기준으로 당당하게 요구하라" : "3. Salary Negotiation: Assertively Demand on a 'Pre-tax' Basis"}</h3>
          <p className="mt-2">{isKo ? "모든 연봉 협상은 '세전' 금액을 기준으로 진행됩니다. 협상 전, 동종 업계와 직무의 평균 연봉 수준을 파악하고(커리어 플랫폼, 채용 사이트 등 활용), 지난 1년간의 자신의 성과를 구체적인 수치와 사례로 정리해두는 것이 중요합니다. 막연한 인상 요구보다는, '매출 10% 상승에 기여', '프로젝트 기간 2주 단축' 등 명확한 근거를 제시할 때 성공 확률이 높아집니다." : "All salary negotiations are based on the 'pre-tax' amount. Before negotiating, understand the average salary for your industry and role (via career platforms, job sites, etc.), and organize your past year's achievements with concrete numbers and examples. Rather than a vague raise request, success is more likely when you present clear evidence such as 'contributed to 10% sales growth' or 'shortened project by 2 weeks.'"}</p>
        </div>
      </div>
    ),
  };

  return <SalaryCalculatorClient infoSection={infoSection} />;
}
