/**
 * 부분 번역 사전을 영어 원문 위에 깊게 병합한다.
 *
 * ja·es 는 1차 부분 롤아웃이므로, 번역하지 않은 키는 영어 원문을 그대로 쓴다.
 * 단, 번역 안 된 페이지는 애초에 URL을 만들지 않으므로(translatedPages.ts)
 * 실제 노출 품질에는 영향을 주지 않는다. `npm run check:i18n` 이
 * 번역된 페이지에서 영어로 새는 키를 검사한다.
 */
export function deepMerge<T>(base: T, override: unknown): T {
  if (override === undefined) return base;
  if (
    base === null ||
    typeof base !== 'object' ||
    Array.isArray(base) ||
    override === null ||
    typeof override !== 'object' ||
    Array.isArray(override)
  ) {
    return override as T;
  }
  const baseObj = base as Record<string, unknown>;
  const out: Record<string, unknown> = { ...baseObj };
  for (const [key, value] of Object.entries(override as Record<string, unknown>)) {
    out[key] = deepMerge(baseObj[key], value);
  }
  return out as T;
}
