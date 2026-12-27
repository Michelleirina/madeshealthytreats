import assert from 'node:assert/strict';
import test from 'node:test';
import redirect, { config } from '../netlify/edge-functions/legacy-home-query.js';

const origin = 'https://madeshealthytreats.com';
const legacyQueries = ['cat=-1', 'attachment_id=978', 'elementor_library=default-kit'];

test('the function runs only for GET and HEAD requests to the homepage', () => {
  assert.deepEqual(config, { path: '/', method: ['GET', 'HEAD'] });
});

for (const query of legacyQueries) {
  test(`the reported homepage variant ?${query} redirects once to /`, () => {
    const response = redirect(new Request(`${origin}/?${query}`));
    assert.equal(response.status, 301);
    assert.equal(response.headers.get('Location'), '/');
    assert.equal(response.body, null);
    assert.equal(redirect(new Request(new URL(response.headers.get('Location'), origin))), undefined);
  });
}

for (let mask = 1; mask < 8; mask++) {
  const query = legacyQueries.filter((_, index) => mask & (1 << index)).join('&');
  test(`mixed legacy parameters are removed while campaign and filter values survive: ${mask}`, () => {
    const request = new Request(`${origin}/?utm_source=pinterest&${query}&category=green&gclid=abc123`);
    const response = redirect(request);
    const destination = new URL(response.headers.get('Location'), origin);
    assert.equal(response.status, 301);
    assert.equal(destination.pathname, '/');
    assert.deepEqual([...destination.searchParams], [
      ['utm_source', 'pinterest'], ['category', 'green'], ['gclid', 'abc123'],
    ]);
    assert.equal(redirect(new Request(destination)), undefined);
  });
}

for (const path of ['/', '/?category=green', '/?utm_source=pinterest&utm_campaign=new-year',
  '/recipes?category=green', '/recipes?cat=-1', '/saved', '/about', '/admin/',
  '/recipe-watermelon-mint', '/blog-celery-juice', '/sitemap.xml']) {
  test(`normal navigation is untouched: ${path}`, () => {
    assert.equal(redirect(new Request(origin + path)), undefined);
  });
}

test('duplicate and empty legacy keys cannot cause a loop', () => {
  const response = redirect(new Request(`${origin}/?cat=&cat=-1&attachment_id=&elementor_library=`));
  assert.equal(response.status, 301);
  assert.equal(response.headers.get('Location'), '/');
});

test('HEAD gets a bodyless redirect', () => {
  const response = redirect(new Request(`${origin}/?attachment_id=978`, { method: 'HEAD' }));
  assert.equal(response.status, 301);
  assert.equal(response.headers.get('Location'), '/');
  assert.equal(response.body, null);
});

test('form POST requests are not redirected', () => {
  assert.equal(redirect(new Request(`${origin}/?cat=-1`, { method: 'POST', body: 'form=value' })), undefined);
});

test('preview redirects stay on the preview host', () => {
  const preview = 'https://deploy-preview-17--magenta-capybara-c1e825.netlify.app';
  const response = redirect(new Request(`${preview}/?cat=-1`));
  assert.equal(new URL(response.headers.get('Location'), preview).href, preview + '/');
});
