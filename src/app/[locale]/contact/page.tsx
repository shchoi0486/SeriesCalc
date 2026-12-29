import type { Metadata } from "next";
import { locales } from "@/i18n/config";
import ProsePage, { ProseSection } from "@/components/sections/ProsePage";
import ContactForm from "@/components/sections/ContactForm";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const isKo = params.locale === "ko";
  return {
    title: isKo ? "문의하기" : "Contact",
    description: isKo
      ? "SeriesCalc에 문의사항이 있으신가요? 언제든 연락 주세요."
      : "Have a question for SeriesCalc? Reach out to us anytime.",
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function ContactPage({
  params,
}: {
  params: { locale: string };
}) {
  const isKo = params.locale === "ko";

  return (
    <ProsePage title={isKo ? "문의하기" : "Contact Us"}>
      <p className="text-foreground">
        {isKo
          ? "계산기 오류 제보, 새로운 계산기 제안, 콘텐츠 개선 의견 등 무엇이든 환영합니다. 아래 양식을 작성하시면 편리한 메일 프로그램으로 문의가 전송됩니다."
          : "We welcome bug reports, suggestions for new calculators, and content improvements. Fill out the form below and your inquiry will open in your email client."}
      </p>

      <ContactForm isKo={isKo} />

      <ProseSection title={isKo ? "직접 이메일 보내기" : "Email Us Directly"}>
        <p>{isKo ? "양식을 사용하기 어려우시다면 아래 이메일로 직접 연락 주세요." : "If the form is inconvenient, email us directly at:"}</p>
        <p className="text-foreground font-medium">seriessnap.co@gmail.com</p>
      </ProseSection>

      <ProseSection title={isKo ? "문의 전에 확인해 주세요" : "Before You Write"}>
        {isKo ? (
          <ul className="list-disc list-inside space-y-1">
            <li>대부분의 질문은 각 계산기 페이지 하단의 <strong>공식·입력값 의미·한계·FAQ</strong>에 답이 있습니다.</li>
            <li>결과가 이상하다고 느껴지면 먼저 입력 단위(원/만원, %/소수, 연/월)와 데이터 기준 연도를 확인해 주세요.</li>
            <li>계산기는 참고용 도구이며, 개별 상황에 대한 금융·세무·법률·의료 자문은 제공하지 않습니다.</li>
          </ul>
        ) : (
          <ul className="list-disc list-inside space-y-1">
            <li>Most questions are already answered by the <strong>formula, input definitions, limits and FAQ</strong> at the bottom of each calculator page.</li>
            <li>If a result looks wrong, first check your input units (won vs ten-thousand won, percent vs decimal, yearly vs monthly) and the reference year of the data.</li>
            <li>The calculators are reference tools. We do not provide financial, tax, legal or medical advice for individual situations.</li>
          </ul>
        )}
      </ProseSection>

      <ProseSection title={isKo ? "오류를 알려주실 때" : "Reporting an Error"}>
        {isKo ? (
          <>
            <p>다음 내용을 함께 보내주시면 재현과 수정이 훨씬 빠릅니다.</p>
            <ul className="list-disc list-inside space-y-1">
              <li>계산기 이름과 페이지 주소</li>
              <li>입력한 값과 화면에 표시된 결과</li>
              <li>기대한 결과와 그 근거(직접 계산식, 공식 문서 등)</li>
              <li>사용한 브라우저와 기기(가능하면 스크린샷)</li>
            </ul>
          </>
        ) : (
          <>
            <p>Including the following makes the issue reproducible and much faster to fix.</p>
            <ul className="list-disc list-inside space-y-1">
              <li>The calculator name and page address</li>
              <li>The values you entered and the result shown</li>
              <li>The result you expected and its basis (your own arithmetic, an official document, etc.)</li>
              <li>Your browser and device, plus a screenshot if you have one</li>
            </ul>
          </>
        )}
      </ProseSection>

      <ProseSection title={isKo ? "사실 정정 요청" : "Factual Corrections"}>
        <p>
          {isKo
            ? "법령·세율·요율·규격처럼 근거가 필요한 내용은 출처를 함께 알려주세요. 법령 원문, 정부·공공기관 고시, 국제 표준 문서를 우선 확인하고 반영합니다. 계산 결과에 영향을 주는 정정은 해당 페이지에 반영한 뒤 갱신 내용을 함께 표시합니다."
            : "For anything that depends on law, rates or standards, please include the source. We check primary sources first — statute text, government or agency notices, and international standards — then update the page. Corrections that change a calculation result are reflected on the page and noted there."}
        </p>
      </ProseSection>

      <ProseSection title={isKo ? "개인정보 관련 문의" : "Privacy Requests"}>
        <p>
          {isKo
            ? "개인정보 열람·정정·삭제·처리정지 요청도 같은 이메일로 받습니다. 수집 항목과 처리 절차, 보유 기간은 개인정보처리방침에 정리되어 있습니다."
            : "Requests to access, correct, delete or restrict processing of your personal information go to the same address. What we collect, how we process it and how long we keep it is set out in the Privacy Policy."}
        </p>
      </ProseSection>

      <ProseSection title={isKo ? "광고·제휴 문의" : "Advertising and Partnerships"}>
        <p>
          {isKo
            ? "광고 게재와 제휴 제안은 받습니다. 다만 계산 결과나 설명 문장을 바꾸는 조건의 제안, 유료 링크 삽입, 순위 조정 요청은 받지 않습니다. 편집 기준은 편집 정책에 공개되어 있습니다."
            : "We welcome advertising and partnership proposals. We do not accept arrangements that change results or explanations, paid link insertions, or ranking adjustments. Our editorial standards are published in the editorial policy."}
        </p>
      </ProseSection>

      <ProseSection title={isKo ? "응답 시간" : "Response Time"}>
        <p>{isKo ? "영업일 기준 2~3일 이내에 답변드리겠습니다. 광고·제휴 문의는 별도 검토가 필요할 수 있습니다." : "We typically respond within 2–3 business days. Advertising and partnership inquiries may require additional review."}</p>
        <p>
          {isKo
            ? "한국어와 영어로 답변합니다. 그 밖의 언어로 보내주신 문의도 확인하지만 답변이 늦어질 수 있습니다."
            : "We reply in Korean and English. Inquiries in other languages are read, but a reply may take longer."}
        </p>
      </ProseSection>
    </ProsePage>
  );
}
