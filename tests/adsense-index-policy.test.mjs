// Index policy tests.
//
// Unit part runs anywhere: `node --test tests/adsense-index-policy.test.mjs`
// Integration part needs a running build: SERIESCALC_TEST_URL=http://127.0.0.1:3000 node --test tests/adsense-index-policy.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { indexedLocales, isIndexedLocale, locales } from '../src/i18n/config.ts';

const base = process.env.SERIESCALC_TEST_URL;
const options = { skip: !base && 'Set SERIESCALC_TEST_URL to the server under test' };

test('only en and ko are indexed while ja/es translations are thin', () => {
  assert.deepEqual([...indexedLocales], ['en', 'ko']);
  assert.equal(isIndexedLocale('en'), true);
  assert.equal(isIndexedLocale('ko'), true);
  assert.equal(isIndexedLocale('ja'), false);
  assert.equal(isIndexedLocale('es'), false);
  // The locales themselves stay available: pages and the language switcher still work.
  for (const locale of ['ja', 'es']) {
    assert.ok([...locales].includes(locale), `${locale} must stay a supported locale`);
  }
});

for (const [path, shouldIndex] of [
  ['/en/calculators/finance/loan-interest', true],
  ['/ko/calculators/finance/loan-interest', true],
  ['/ja/calculators/finance/loan-interest', false],
  ['/es/calculators/finance/loan-interest', false],
  ['/ja/calculators', false],
  ['/en', true],
]) {
  test(`${path} is ${shouldIndex ? 'indexable' : 'noindex'}`, options, async () => {
    const response = await fetch(new URL(path, base));
    assert.equal(response.status, 200);
    const html = await response.text();
    const robots = html.match(/<meta name="robots" content="([^"]*)"/i);
    assert.ok(robots, `${path} should declare a robots meta tag`);
    const content = robots[1].toLowerCase();
    if (shouldIndex) {
      assert.ok(!content.includes('noindex'), `${path} must not be noindex (got "${content}")`);
    } else {
      assert.ok(content.includes('noindex'), `${path} must be noindex (got "${content}")`);
      assert.ok(content.includes('follow'), `${path} should keep follow so links are still crawled`);
    }
  });
}

test('sitemap lists en and ko only', options, async () => {
  const response = await fetch(new URL('/sitemap.xml', base));
  assert.equal(response.status, 200);
  const xml = await response.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.length > 100, 'sitemap should still list the en/ko pages');
  assert.deepEqual(locs.filter((u) => /\/(ja|es)\//.test(u)), []);
  assert.ok(locs.some((u) => u.includes('/en/')), 'en URLs must stay in the sitemap');
  assert.ok(locs.some((u) => u.includes('/ko/')), 'ko URLs must stay in the sitemap');
});

test('hreflang alternates no longer point at ja/es', options, async () => {
  const response = await fetch(new URL('/en/calculators/finance/loan-interest', base));
  const html = await response.text();
  const alts = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(alts.includes('en'));
  assert.ok(alts.includes('ko'));
  assert.ok(alts.includes('x-default'));
  assert.ok(!alts.includes('ja'), 'ja must not be advertised while it is noindex');
  assert.ok(!alts.includes('es'), 'es must not be advertised while it is noindex');
});
