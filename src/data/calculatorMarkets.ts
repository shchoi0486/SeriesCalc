// 하위 호환 shim.
// 시장(market) × 번역(locale) 판정은 src/data/pageAvailability.ts 로 옮겼다.
// 새 코드는 isAvailable(href, locale) 을 쓴다. (여기 isMarketAllowed 는 시장 축만 본다)
export { isMarketAllowed, marketsFor, type Market } from './pageAvailability';
export type { Market as LegacyMarket } from './pageAvailability';
