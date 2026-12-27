# Canonical query cleanup — December 27, 2026

## Problem and change

Google Search Console's failed validation lists `/?cat=-1` and `/?attachment_id=978`. Those URLs currently return HTTP 200 homepage copies with a canonical pointing to `/`. The pending list also contains `/?elementor_library=default-kit`.

A small Netlify Edge Function now permanently redirects homepage requests containing `cat`, `attachment_id`, or `elementor_library`, removing those legacy parameters. Requests without these keys continue through normal routing. The function is scoped to homepage GET/HEAD requests; it does not fetch or render pages and has no dependencies.

| Request | Before | After |
| --- | --- | --- |
| `/?cat=-1` | 200 duplicate homepage | 301 to `/`, then 200 |
| `/?attachment_id=978` | 200 duplicate homepage | 301 to `/`, then 200 |
| `/?elementor_library=default-kit` | 200 duplicate homepage | 301 to `/`, then 200 |
| `/?cat=-1&utm_source=pinterest` | 200 duplicate homepage | 301 to `/?utm_source=pinterest`, then 200 |
| `/?utm_source=pinterest` | Normal homepage | Unchanged |
| `/recipes?category=green` | Filtered collection | Unchanged |

Netlify's regular redirect rules forward query parameters by default. A homepage-to-homepage static rule risks retaining the old parameter and repeating the redirect. Returning the exact Location from an Edge Function avoids that behavior and handles combinations of legacy parameters while preserving other values.

## Other reported URLs

- `/recipe-watermelon-mint`: already returns 200 with a self-canonical to the clean URL; present in the sitemap.
- `/blog-celery-juice`: already returns 200 with a self-canonical to the clean URL; present in the sitemap.
- `/coming-soon`: existing 301 to `/teas` retained.
- `/blog-juices-good-for-liver`: existing 301 to `/blog-do-juice-cleanses-work` retained.

No pages deleted. No recipe, image, design, byline, structured data, sitemap, robots, analytics, or existing redirect rules changed.

## Validation

`node --test tests/legacy-home-query.test.mjs` — 26 tests pass. Covers the three reported homepage variants, all seven nonempty combinations of legacy keys with campaign/filter parameters, repeat/empty values, one-hop termination, preview host handling, HEAD, untouched POST requests, and normal navigation. JavaScript syntax and git whitespace checks pass.

The first preview build exposed a Netlify manifest restriction: `HEAD` is not accepted as a method declaration. Removed the declaration and kept GET/HEAD filtering in the handler, with all other methods bypassed. This fixes bundling without changing the redirect behavior.

The Netlify Deploy Preview must also be checked for actual HTTP status/Location behavior because a local handler test does not exercise the CDN routing chain. Keep production unmerged until review.

## Search Console follow-up after merge and production verification

Google's existing December 14 failed validation will not disappear immediately. After deployment, recheck the three parameter URLs and start a new validation if desired. They should become redirect exclusions rather than separately indexed pages; a redirect exclusion is expected. Use URL Inspection on the two current content URLs above to check Google's selected canonical and current indexing state. Correct live tags alone do not prove Google has reprocessed an old crawl.

## Reference

- Netlify redirect options: https://docs.netlify.com/manage/routing/redirects/redirect-options/
- Netlify Edge Functions API: https://docs.netlify.com/build/edge-functions/api/
- Google Page indexing report: https://support.google.com/webmasters/answer/7440203
