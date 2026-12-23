// Bundle with esbuild --bundle --platform=node --format=esm before running.
import assert from 'node:assert/strict';
import test from 'node:test';
import { localizeHref, locales } from '../src/i18n/config.ts';
import { TRANSLATED_CALCULATOR_PATHS } from '../src/i18n/translatedPages.ts';
import { FOOTER_INFO_PATHS, footerInfoLocale, isAvailable, listingLink } from '../src/data/pageAvailability.ts';

for (const locale of locales) {
  test(`${locale}: links already localized by the listing stay localized exactly once`, () => {
    for (const route of TRANSLATED_CALCULATOR_PATHS) {
      const listing = listingLink(route, locale);
      assert.equal(listing?.href, `/${locale}${route}`);
      assert.equal(localizeHref(listing.href, locale), listing.href);
    }
    assert.equal(localizeHref('/calculators/engineering', locale), `/${locale}/calculators/engineering`);
    assert.equal(localizeHref('/?q=npsh#result', locale), `/${locale}?q=npsh#result`);
    for (const l of locales) {
      assert.equal(localizeHref(`/${l}#top`, locale), `/${l}#top`);
      assert.equal(localizeHref(`/${l}?q=water`, locale), `/${l}?q=water`);
    }
    assert.equal(localizeHref('https://example.com/', locale), 'https://example.com/');
    assert.equal(localizeHref('//example.com/', locale), '//example.com/');
  });

  test(`${locale}: every policy and contact link points to a published language version`, () => {
    for (const route of FOOTER_INFO_PATHS) {
      const target = footerInfoLocale(route, locale);
      assert.equal(target, locale === 'ko' ? 'ko' : 'en');
      assert.ok(isAvailable(route, target));
    }
    assert.equal(footerInfoLocale('/guides/salary-take-home', locale), undefined);
  });
}

test('English fallback remains intact and unrelated markets stay hidden', () => {
  const route = '/calculators/finance/installment-savings-monthly-compound-interest';
  for (const locale of ['ja', 'es']) {
    assert.deepEqual(listingLink(route, locale), { href: `/en${route}`, untranslated: true });
    assert.equal(localizeHref(`/en${route}`, locale), `/en${route}`);
    assert.equal(listingLink('/calculators/finance/401k', locale), null);
  }
});
