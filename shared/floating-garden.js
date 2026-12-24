/* Decorative ingredients live in their own space, never over recipe text. */
(() => {
  const assetRoot = new URL('../assets/images/', document.currentScript.src);
  const init = () => {
    if (!document.body.classList.contains('scrapbook')) return;
    const main = document.querySelector('main');
    if (!main) return;
    const slug = location.pathname.replace(/\.html$/, '').split('/').pop();
    const tea = /tea|chamomile|hibiscus/.test(slug);
    const themes = [
      [/guava/, ['guava', 'strawberry', 'lime', 'mint'], 'pink'],
      [/strawberry|berry/, ['strawberry', 'mint', 'lime'], 'pink'],
      [/chamomile/, ['chamomile', 'lemon', 'mint'], 'yellow'],
      [/hibiscus/, ['hibiscus', 'ginger', 'mint'], 'pink'],
      [/mint-tea/, ['mint', 'lemon', 'chamomile'], 'lime'],
      [/tea|coming-soon/, ['chamomile', 'mint', 'hibiscus', 'lemon'], 'lilac'],
      [/papaya/, ['papaya', 'lime', 'mint'], 'yellow'],
      [/mango|tropical|passion/, ['mango', 'passion-fruit', 'lime'], 'yellow'],
      [/pumpkin|oat/, ['pumpkin', 'oats', 'mint'], 'lilac'],
      [/tamarind/, ['tamarind', 'ginger', 'lime'], 'blue'],
      [/ginger|turmeric|shot/, ['ginger', 'lemon', 'lime'], 'yellow'],
      [/green|celery|cucumber|matcha/, ['mint', 'lime', 'lemon'], 'lime'],
      [/juice|citrus|golden/, ['lemon', 'mango', 'lime'], 'yellow']
    ];
    let [ingredients, color] = (themes.find(([match]) => match.test(slug)) || [null, ['strawberry', 'lime', 'mango', 'mint'], 'blue']).slice(1);
    // A recipe's existing ingredient cutouts are the most specific reference.
    const basics = new Set(['water', 'ice', 'sugar', 'honey', 'yogurt', 'milk', 'cinnamon', 'maple-syrup']);
    const existing = [...main.querySelectorAll('.styled-list img')].map(img => img.getAttribute('src').match(/sticker-([a-z-]+)\.webp$/)?.[1]).filter(name => name && !basics.has(name));
    if (existing.length) ingredients = [...new Set(existing)];
    document.body.dataset.gardenColor = color;
    if (tea) document.body.classList.add('garden-tea');
    const makeImage = (ingredient, index) => {
      const img = document.createElement('img');
      img.src = new URL(`sticker-${ingredient}.webp`, assetRoot).href;
      img.alt = '';
      img.width = 128;
      img.height = 110;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.className = 'garden-fruit';
      img.style.setProperty('--tilt', `${index % 2 ? 10 : -9}deg`);
      img.style.setProperty('--delay', `${-index * 1.7}s`);
      return img;
    };
    const bands = [];
    const makeBand = (variant) => {
      const band = document.createElement('div');
      band.className = `garden-band garden-${variant}`;
      band.setAttribute('aria-hidden', 'true');
      const count = Math.min(ingredients.length, 4);
      for (let i = 0; i < count; i++) band.append(makeImage(ingredients[i], i));
      bands.push(band);
      return band;
    };
    const hero = main.querySelector('.bright-hero, .tea-recipe-hero, .single-hero, .page-hero, .article-hero, .tea-corner-hero');
    if (hero) hero.after(makeBand('top'));
    else main.prepend(makeBand('top'));
    // Side artwork has reserved gutters; it cannot cover the article or controls.
    const content = document.createElement('div');
    content.className = 'garden-content';
    const first = hero ? hero.nextSibling : main.firstChild;
    let next = first;
    while (next) {
      const following = next.nextSibling;
      content.append(next);
      next = following;
    }
    main.append(content);
    const makeDrink = (kind, index) => {
      const img = document.createElement('img');
      img.src = new URL(`float-${kind}.webp`, assetRoot).href;
      img.alt = '';
      img.width = kind === 'tea' ? 580 : kind === 'juice' ? 580 : 520;
      img.height = kind === 'tea' ? 387 : kind === 'juice' ? 635 : 650;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.className = 'garden-drink';
      img.style.setProperty('--tilt', `${index % 2 ? 6 : -6}deg`);
      img.style.setProperty('--delay', `${-index * 2}s`);
      return img;
    };
    ['left', 'right'].forEach((side, index) => {
      const rail = document.createElement('div');
      rail.className = `garden-rail garden-rail-${side}`;
      rail.setAttribute('aria-hidden', 'true');
      const collage = document.createElement('div');
      collage.className = 'garden-side-collage';
      collage.append(makeImage(ingredients[index % ingredients.length], index), makeDrink(tea ? 'tea' : index ? 'smoothie' : 'juice', index), makeImage(ingredients[(index + 1) % ingredients.length], index + 2));
      rail.append(collage);
      content.prepend(rail);
      bands.push(collage);
    });
    // The recipe sidebar uses the recipe's own image, not a generic drink.
    const sidebar = main.querySelector('.recipe-sidebar');
    const recipeImage = main.querySelector('.recipe-drink-photo img, .tea-recipe-hero .scrap-photo img');
    if (sidebar && recipeImage) {
      const collage = document.createElement('div');
      collage.className = 'garden-recipe-collage';
      collage.setAttribute('aria-hidden', 'true');
      const photo = recipeImage.cloneNode();
      photo.alt = '';
      photo.loading = 'lazy';
      photo.removeAttribute('fetchpriority');
      photo.className = 'garden-recipe-photo';
      collage.append(photo, makeImage(ingredients[0], 0), makeImage(ingredients[ingredients.length - 1], 1));
      sidebar.append(collage);
      bands.push(collage);
    }
    // A full-sized collage also keeps tablet and phone layouts lively.
    const bottom = makeBand('bottom');
    bottom.classList.add('garden-drink-parade');
    bottom.replaceChildren(makeDrink('juice', 0), makeImage(ingredients[0], 0), makeDrink('smoothie', 1), makeImage(ingredients[ingredients.length - 1], 1), makeDrink('tea', 2));
    content.append(bottom);
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('garden-in-view', entry.isIntersecting)));
      bands.forEach(band => observer.observe(band));
    } else bands.forEach(band => band.classList.add('garden-in-view'));
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'motion-toggle';
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let paused = preference.matches;
    try { paused = paused || localStorage.getItem('mades-motion-paused') === 'true'; } catch { /* Browser storage is optional. */ }
    const update = () => {
      document.body.classList.toggle('motion-paused', paused);
      button.disabled = preference.matches;
      button.textContent = preference.matches ? 'Reduced motion on' : paused ? 'Play animations' : 'Pause animations';
      button.setAttribute('aria-pressed', String(paused));
      document.dispatchEvent(new CustomEvent('mades-motion-toggle', { detail: { paused } }));
    };
    button.addEventListener('click', () => {
      paused = !paused;
      try { localStorage.setItem('mades-motion-paused', String(paused)); } catch { /* Keep working without storage. */ }
      update();
    });
    preference.addEventListener('change', event => { paused = event.matches; update(); });
    document.addEventListener('visibilitychange', () => document.body.classList.toggle('garden-tab-hidden', document.hidden));
    document.body.append(button);
    update();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
