import { calculatorCategories } from './calculators';

/**
 * 사이트가 실제로 제공하는 계산기 수(카테고리 페이지 제외, 중복 제거).
 *
 * 메타 설명·소개 문구에 숫자를 손으로 적으면 계산기를 추가할 때마다
 * 실제 값과 어긋난다(예전에 180여 개 / 350여 개가 섞여 있었다).
 * 그래서 등록 목록에서 매번 세어 한 곳에서만 쓰도록 한다.
 */
const hrefs = new Set<string>(['/calculators/finance/salary']);
for (const category of calculatorCategories) {
  for (const sub of category.subcategories) {
    for (const calculator of sub.calculators) hrefs.add(calculator.href);
  }
}

export const CALCULATOR_COUNT = hrefs.size;
