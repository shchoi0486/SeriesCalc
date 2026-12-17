# 1099 Tax Calculator (US, tax year 2026)

프리랜서·긱워커용 미국 1099 세금 계산기와 주별·직종별 pSEO 페이지입니다.
모든 계산은 브라우저에서 이뤄지고 서버 비용은 0원입니다(정적 페이지 + 클라이언트 계산).

## 페이지 구조

| 경로 | 내용 |
| --- | --- |
| `/en/calculators/finance/1099-tax-calculator` | 메인 인터랙티브 계산기 + 2026 기준 표 + 예시 + 분기 예납 일정 + 51개 주·6개 직종 진입 링크 |
| `/en/calculators/finance/1099-tax-calculator/{state}` | 주별 페이지 50개 + DC. 해당 주 브래킷 표, 표준공제, $50k/$80k/$120k 예시, FAQ |
| `/en/calculators/finance/1099-tax-calculator/occupation/{slug}` | 직종별 가이드 6종(우버·리프트, 배달, 프리랜서, 크리에이터, 부동산, 공사·핸디맨). 경비 표·마일리지·실수·FAQ |

영문(`en`) 전용입니다. `src/data/calculatorMarkets.ts`의 경로 제한 + 접두사 매칭으로 `/ko/...` 접근은 카테고리 페이지로 리다이렉트됩니다.

## 파일

- `src/data/us1099Tax.ts` — 2026 연방 상수(브래킷·표준공제·$184,500 SS 상한·QBI 문턱·추가 메디케어)와 계산 엔진 `calc1099Tax()`
- `src/data/usStates2026.ts` — 50개 주 + DC의 2026 브래킷·표준공제·면세·크레딧 (Tax Foundation "State Individual Income Tax Rates and Brackets, 2026" 기준, 2026-01-01 시행)
- `src/data/us1099Occupations.ts` — 직종 6종 콘텐츠(경비 항목, 마일리지 안내, 기본값, FAQ)
- `src/data/taxTools.ts` — 결과 아래 제휴 카드 4종(FreeTaxUSA·TurboTax·TaxSlayer·QuickBooks) 설정
- `src/components/calculators/Us1099Calculator.tsx` — 클라이언트 계산기 UI
- `src/components/calculators/TaxPageShell.tsx` — pSEO 페이지 공통 레이아웃(빵테일·FAQ JSON-LD·산출 근거 고지)
- `src/components/calculators/TaxToolPicks.tsx` — 제휴 카드 렌더
- `src/app/[locale]/calculators/finance/1099-tax-calculator/...` — 라우트
- `src/app/sitemap.ts` — 주·직종 페이지 자동 포함(현재 1099 관련 URL 58개)
- `src/app/[locale]/calculators/finance/1099-tax-calculator/*` 등록은 `src/data/calculators.ts`의 `self-employment` 서브카테고리

## 제휴 링크 꽂는 방법 (코드 수정 없이)

`taxTools.ts`는 아래 환경변수를 읽고, 값이 없으면 각 서비스 공식 홈페이지로 연결합니다.
페이지가 정적 생성되므로 **빌드 시점**에 값이 있어야 합니다(GitHub Actions env → Cloudflare 배포 결과에 반영).

```
NEXT_PUBLIC_TAX_TOOL_FREETAXUSA_URL=
NEXT_PUBLIC_TAX_TOOL_TURBOTAX_URL=
NEXT_PUBLIC_TAX_TOOL_TAXSLAYER_URL=
NEXT_PUBLIC_TAX_TOOL_QUICKBOOKS_URL=
```

1. GitHub 저장소 → Settings → Secrets and variables → Actions → Variables에 위 4개를 추가
2. `.github/workflows/deploy.yml`의 `deploy` job `env:` 블록에 같은 키를 `${{ vars.이름 }}`으로 추가
3. main에 push하면 다음 배포부터 제휴 링크로 바뀝니다

## 다음 과세연도(2027) 갱신

1. IRS Rev. Proc.(2026년 10월경 발표)에서 2027 표준공제·브래킷·SS 상한·추가 메디케어 문턱 확인 → `us1099Tax.ts` 상수 수정
2. `TAX_YEAR`, `ESTIMATED_TAX_DATES_*`, 마일리지 요율(`MILEAGE_RATE_2026`) 갱신
3. 주별 세율: Tax Foundation의 해당 연도 표(XLSX 제공)에서 `usStates2026.ts` 갱신. 형식은 `{ rate: %, from: 하한 }`
4. 페이지 문구의 "2026" 표기(`page.tsx` 메타데이터·본문)와 `TaxPageShell`의 `updated` 값 수정

## 계산 로직 요약 (2026)

1. 순사업소득 = 1099 총수입 − 경비
2. 자영업세 = 12.4% × min(92.35% × 소득, 184,500 − W-2 임금) + 2.9% × 92.35% × 소득 (+ 0.9% 추가 메디케어: 임금+자영업소득 − 200,000/250,000 초과분)
3. AGI = W-2 + 순사업소득 − 자영업세 50% − 은퇴·건강보험 공제
4. QBI = min(20% × 사업소득, 20% × (AGI − 표준공제)). SSTB는 문턱(201,750/403,500) 초과 시 구간 비례로 축소, 상단 초과 시 0
5. 연방세 = 브래킷 누진, 주세 = AGI − 주 표준공제·면세 후 브래킷, 크레딧 차감
6. 분기 예납 = 총세액 ÷ 4 (4/15, 6/15, 9/15, 다음해 1/15)

포함하지 않는 것: 시·카운티 소득세, 판매세, 항목별 공제, 대부분의 크레딧, QBI 임금/재산 한도, 주별 연방 준용 차이.
이 한계는 모든 페이지 하단 "How this estimate is made"에 명시돼 있습니다.
