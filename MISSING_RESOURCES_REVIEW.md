# Missing resource repairs — local review

Branch: `repair-missing-resources`. These changes are intended for one review pull request. Production changes only after the pull request is merged and deployed.

## Changes

- `/favicon.ico`: before, live URL returned 404; after, local multi-resolution ICO uses the existing lime sticker artwork.
- `/assets/icons/favicon-192.png`: matching 192 × 192 PNG favicon.
- All 57 public pages: explicit favicon links added in `<head>`; existing logo, content, tracking, and styling unchanged.
- `/shop` and `/shop/`: before, shop address had no redirect; after, both have forced 301 redirects to `/teas`. The existing `/teas` route serves `teas.html` with status 200.
- No other missing resources were added or redirected; no pages were deleted.

## Verification

- All 57 HTML diffs contain only the two favicon declarations.
- ICO decodes at 16, 32, 48, 64, 128 and 256 pixels; PNG verifies at 192 × 192.
- Netlify TOML parses; both shop rules target the existing teas page without a redirect loop.
- All previously configured redirects are preserved in the same order.
- Live behavior still reflects the current deployment until these local changes are published.

## Pages updated

- `about.html`
- `blog-30-days-green-smoothie.html`
- `blog-beet-juice-benefits.html`
- `blog-best-morning-juice.html`
- `blog-budget-smoothie-shopping-list.html`
- `blog-celery-juice.html`
- `blog-dairy-free-smoothies.html`
- `blog-do-juice-cleanses-work.html`
- `blog-fat-burning-smoothie.html`
- `blog-ginger-shots-at-home.html`
- `blog-ginger.html`
- `blog-high-protein-smoothie.html`
- `blog-juice-without-juicer.html`
- `blog-probiotics.html`
- `blog-smoothie-meal-prep.html`
- `blog-smoothie-mistakes.html`
- `blog-smoothie-vs-juicing.html`
- `blog-smoothies-without-banana.html`
- `blog-superfoods.html`
- `blog-wellness-shot-benefits.html`
- `blog.html`
- `contact.html`
- `editorial.html`
- `index.html`
- `juices.html`
- `privacy.html`
- `recipe-acv-detox-shot.html`
- `recipe-beet-energy-juice.html`
- `recipe-beet-performance-shot.html`
- `recipe-berry-probiotic.html`
- `recipe-carrot-ginger-juice.html`
- `recipe-celery-detox-juice.html`
- `recipe-chamomile-lemon-tea.html`
- `recipe-citrus-immunity.html`
- `recipe-cucumber-mint-juice.html`
- `recipe-fresh-mint-tea.html`
- `recipe-ginger-immunity-shot.html`
- `recipe-golden-glow.html`
- `recipe-green-detox.html`
- `recipe-guava-strawberry-smoothie.html`
- `recipe-hibiscus-ginger-tea.html`
- `recipe-mango-passion-fruit-smoothie.html`
- `recipe-matcha-lean.html`
- `recipe-papaya-lime-smoothie.html`
- `recipe-peanut-butter-banana.html`
- `recipe-pineapple-turmeric-juice.html`
- `recipe-pumpkin-oat-smoothie.html`
- `recipe-purple-rain.html`
- `recipe-tamarind-ginger-cooler.html`
- `recipe-tropical-power.html`
- `recipe-turmeric-golden-shot.html`
- `recipe-watermelon-mint.html`
- `recipe-wheatgrass-energy-shot.html`
- `recipes.html`
- `saved.html`
- `shots.html`
- `teas.html`
