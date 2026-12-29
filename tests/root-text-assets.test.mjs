// Run against a local OpenNext/Wrangler preview or the deployed Worker:
// SERIESCALC_TEST_URL=http://127.0.0.1:8787 node --test tests/root-text-assets.test.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const base = process.env.SERIESCALC_TEST_URL;
const body = (name) => readFile(new URL(`../public/${name}`, import.meta.url), 'utf8');
const options = { skip: !base && 'Set SERIESCALC_TEST_URL to the Worker under test' };

function request(path, headers = {}, method = 'GET') {
  return fetch(new URL(path, base), { headers, method, redirect: 'manual' });
}

for (const agent of ['Mozilla/5.0', 'Google-adstxt']) {
  const headers = { 'User-Agent': agent, 'Accept-Language': 'ko', Cookie: 'locale=ko' };

  test(`${agent}: root ad files are served directly as plain text`, options, async () => {
    for (const name of ['ads.txt', 'app-ads.txt']) {
      const response = await request(`/${name}?check=1`, headers);
      assert.equal(response.status, 200);
      assert.match(response.headers.get('content-type') ?? '', /^text\/plain\b/i);
      assert.equal(response.headers.get('location'), null);
      assert.equal(await response.text(), await body(name));
    }
    const head = await request('/app-ads.txt', headers, 'HEAD');
    assert.equal(head.status, 200);
    assert.equal(await head.text(), '');
  });

  test(`${agent}: a missing root text file is a 404, not a locale redirect`, options, async () => {
    for (const method of ['GET', 'HEAD']) {
      const response = await request('/seriescalc-regression-missing-file.txt?check=1', headers, method);
      assert.equal(response.status, 404);
      assert.equal(response.headers.get('location'), null);
      await response.text();
    }
  });
}

test('Next metadata and localized pages still respond', options, async () => {
  for (const [path, type] of [
    ['/robots.txt', /^text\/plain/i],
    ['/sitemap.xml', /xml/i],
    ['/en', /^text\/html/i],
  ]) {
    const response = await request(path);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type') ?? '', type);
    await response.text();
  }
});
