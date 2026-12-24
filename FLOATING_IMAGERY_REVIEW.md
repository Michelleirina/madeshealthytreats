# Floating imagery review

## Before and after

| Area | Before | After |
| --- | --- | --- |
| 19 older recipe introductions | Text and badges, no finished drink photo | Existing recipe-specific image beside the title; stacked on phones |
| Recipe sidebar | A small navigation box and unused space | The recipe's own photo in a colorful collage with ingredient stickers |
| Long page margins | Empty space below the horizontal sticker band | Mason-jar juice, tall smoothie glass, and ingredient stickers in reserved desktop gutters |
| Bottom of each public page | Small ingredient band | Larger floating juice, smoothie, and glass-teacup collage |
| 24 ingredient placeholders | Decorative star | A picture of the named ingredient: water, ice, yogurt, milk, cinnamon, honey, sugar, or maple syrup |

## Scope

All 57 public pages use the shared floating artwork. All 27 recipes now have finished-drink imagery near the introduction. Eight existing recipe hero photos were retained; 19 older pages now display the image already assigned to that recipe in its metadata. The three new transparent drink cutouts are decorative site artwork, separate from each recipe's main image. Eleven new WebP assets total 500,008 bytes (about 488 KiB). Decorations load lazily, carry empty alt text, and sit inside aria-hidden containers. Main recipe images have recipe-name alt text and intrinsic dimensions.

No recipe wording, ingredient quantities, nutrient facts, structured data, bylines, titles, canonicals, sitemap, redirects, analytics, or logo files changed. No pages deleted. Existing carousel code retained.

## Verification

- All 57 pages rendered in the browser at three iframe widths: 390, 820, and 1348 CSS pixels (375, 805, and 1333 content pixels after scrollbars). Each had a main heading, both decorative rails, and the bottom drink collage; no horizontal overflow in any of the 171 layout checks.
- Visual screenshots reviewed for desktop recipe header/instructions and phone/tablet recipe layouts. These are layout and template checks, not a screenshot review of every scroll position.
- Desktop rails disappear below 1200 px, keeping narrow reading layouts clear. Recipe sidebar collages and the lower drink collage remain available in the single-column flow.
- Mobile navigation opens and closes with Escape. Green-blend filtering displays the two matching smoothie cards. Save/unsave works and its original state was restored. Animation play/pause updates the body state; reduced-motion, offscreen, hidden-tab, and print rules cover the new artwork.
- All public-template local image paths exist. All 27 recipes retain their visible text (apart from removing decorative stars) and their structured recipe data. JavaScript syntax and git whitespace checks pass.
- One batch on floating-side-imagery, one pull request, no production merge.

## Page coverage

| Page | Phone | Tablet | Desktop |
| --- | --- | --- | --- |
| /about | Pass | Pass | Pass |
| /blog-30-days-green-smoothie | Pass | Pass | Pass |
| /blog-beet-juice-benefits | Pass | Pass | Pass |
| /blog-best-morning-juice | Pass | Pass | Pass |
| /blog-celery-juice | Pass | Pass | Pass |
| /blog-do-juice-cleanses-work | Pass | Pass | Pass |
| /blog-fat-burning-smoothie | Pass | Pass | Pass |
| /blog-ginger-shots-at-home | Pass | Pass | Pass |
| /blog-ginger | Pass | Pass | Pass |
| /blog-high-protein-smoothie | Pass | Pass | Pass |
| /blog-juice-without-juicer | Pass | Pass | Pass |
| /blog-probiotics | Pass | Pass | Pass |
| /blog-smoothie-meal-prep | Pass | Pass | Pass |
| /blog-smoothie-mistakes | Pass | Pass | Pass |
| /blog-smoothie-vs-juicing | Pass | Pass | Pass |
| /blog-superfoods | Pass | Pass | Pass |
| /blog-wellness-shot-benefits | Pass | Pass | Pass |
| /blog | Pass | Pass | Pass |
| /contact | Pass | Pass | Pass |
| /editorial | Pass | Pass | Pass |
| / | Pass | Pass | Pass |
| /juices | Pass | Pass | Pass |
| /privacy | Pass | Pass | Pass |
| /recipe-acv-detox-shot | Pass | Pass | Pass |
| /recipe-beet-energy-juice | Pass | Pass | Pass |
| /recipe-beet-performance-shot | Pass | Pass | Pass |
| /recipe-berry-probiotic | Pass | Pass | Pass |
| /recipe-carrot-ginger-juice | Pass | Pass | Pass |
| /recipe-celery-detox-juice | Pass | Pass | Pass |
| /recipe-citrus-immunity | Pass | Pass | Pass |
| /recipe-cucumber-mint-juice | Pass | Pass | Pass |
| /recipe-ginger-immunity-shot | Pass | Pass | Pass |
| /recipe-golden-glow | Pass | Pass | Pass |
| /recipe-green-detox | Pass | Pass | Pass |
| /recipe-matcha-lean | Pass | Pass | Pass |
| /recipe-peanut-butter-banana | Pass | Pass | Pass |
| /recipe-pineapple-turmeric-juice | Pass | Pass | Pass |
| /recipe-purple-rain | Pass | Pass | Pass |
| /recipe-tropical-power | Pass | Pass | Pass |
| /recipe-turmeric-golden-shot | Pass | Pass | Pass |
| /recipe-watermelon-mint | Pass | Pass | Pass |
| /recipe-wheatgrass-energy-shot | Pass | Pass | Pass |
| /recipes | Pass | Pass | Pass |
| /shots | Pass | Pass | Pass |
| /blog-dairy-free-smoothies | Pass | Pass | Pass |
| /blog-smoothies-without-banana | Pass | Pass | Pass |
| /blog-budget-smoothie-shopping-list | Pass | Pass | Pass |
| /teas | Pass | Pass | Pass |
| /recipe-fresh-mint-tea | Pass | Pass | Pass |
| /recipe-chamomile-lemon-tea | Pass | Pass | Pass |
| /recipe-hibiscus-ginger-tea | Pass | Pass | Pass |
| /recipe-tamarind-ginger-cooler | Pass | Pass | Pass |
| /recipe-papaya-lime-smoothie | Pass | Pass | Pass |
| /recipe-mango-passion-fruit-smoothie | Pass | Pass | Pass |
| /recipe-guava-strawberry-smoothie | Pass | Pass | Pass |
| /recipe-pumpkin-oat-smoothie | Pass | Pass | Pass |
| /saved | Pass | Pass | Pass |
