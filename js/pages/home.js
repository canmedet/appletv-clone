/* Home page */
UI.pages.home = function () {
  const { byId, shelves, genres } = MM;
  const { $, $$, esc, img, card, cwCard, genreCard, rowSection, filterType, url, initSeg, initRows, S } = UI;
  const ic = ICON;

  /* hero carousel */
  const heroes = shelves.hero.map((id) => byId[id]);
  const hero = $('#hero');
  hero.innerHTML = heroes.map((t, i) => '<div class="hero-slide' + (i ? '' : ' on') + '"><div class="amb" style="background-image:url(' + t.hero + ')"></div><div class="art" style="background-image:url(' + t.hero + ')"></div></div>').join('') +
    '<div class="hero-content on-media"><div class="container" id="hero-text"></div></div>' +
    '<div class="hero-bars"><div class="container">' + heroes.map((_, i) => '<button data-i="' + i + '" aria-label="Slide ' + (i + 1) + '"' + (i ? '' : ' class="on"') + '><i></i></button>').join('') + '</div></div>' +
    '<div class="hero-thumbs">' + heroes.map((t, i) => '<button data-i="' + i + '"' + (i ? '' : ' class="on"') + ' aria-label="' + esc(t.title) + '">' + img(t.poster, t.title) + '</button>').join('') + '</div>';
  let i = 0, timer;
  const text = (t) => {
    const play = t.type === 'series' ? url.play(t.id, 1, 1) : url.play(t.id);
    const inLib = UI.inLibrary(t.id);
    return '<div class="inner"><div class="kicker">' + ic.logo.replace('class="logo"', 'class="logo" style="width:15px;height:15px;margin-top:-2px"') + UI.typeLabel[t.type] + ' \u2022 New on Apple TV</div>' +
      '<h1>' + esc(t.title) + '</h1><div class="tags"><span class="score">' + ic.logo + t.rating.toFixed(1) + '</span><span class="score imdb">IMDb ' + t.imdb.toFixed(1) + '</span>' + [t.genre, t.age, t.country, t.year].map((x) => '<span class="tag">' + x + '</span>').join('') + '</div>' +
      '<p class="desc">' + esc(t.desc) + '</p><div class="actions"><a class="btn lg" href="' + play + '">' + ic.play + 'Play</a>' +
      '<button class="btn lg glass' + (inLib ? ' on' : '') + '" data-act="add-lib" data-id="' + t.id + '">' + (inLib ? ic.check + 'In My List' : ic.plus + 'My List') + '</button>' +
      '<a class="round glass" href="' + url.title(t.id) + '" aria-label="More info">' + ic.info + '</a></div></div>';
  };
  const show = (n) => {
    i = (n + heroes.length) % heroes.length;
    $$('.hero-slide', hero).forEach((s, k) => s.classList.toggle('on', k === i));
    $$('.hero-bars button, .hero-thumbs button', hero).forEach((b) => { const on = +b.dataset.i === i; b.classList.remove('on'); if (on) { void b.offsetWidth; b.classList.add('on'); } });
    const box = $('#hero-text'); box.innerHTML = text(heroes[i]); box.style.animation = 'none'; void box.offsetWidth; box.style.animation = '';
    clearTimeout(timer); timer = setTimeout(() => show(i + 1), 7000);
  };
  hero.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) show(+b.dataset.i); });
  hero.addEventListener('mouseenter', () => { clearTimeout(timer); hero.classList.add('paused'); });
  hero.addEventListener('mouseleave', () => { hero.classList.remove('paused'); timer = setTimeout(() => show(i + 1), 4000); });
  let x0 = null;
  hero.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); });
  show(0);

  /* continue watching */
  const cw = S().continueList.map((id) => byId[id]).filter(Boolean);
  $('#continue').innerHTML = cw.length ? rowSection('Continue Watching', cw.map(cwCard).join(''), { row: 'cw', href: 'library.html#recent' }) : '';

  /* filtered shelves */
  const prefRow = [...new Set([...S().prefs.filter((id) => byId[id]), ...shelves.selected])];
  const box = $('#shelves');
  const draw = (type) => {
    const row = (ids, o = {}) => { const l = filterType(ids, type); return l.length ? l.map((t, k) => card(t, { wide: o.wide, rank: o.rank ? k + 1 : 0 })).join('') : '<p class="faint" style="padding:30px 0">Nothing in this category yet.</p>'; };
    box.innerHTML =
      rowSection('Selected For You', row(prefRow), { href: 'catalog.html?list=selected' }) +
      rowSection('Popular Now', row(shelves.popular, { wide: true }), { row: 'wide', href: 'catalog.html?list=popular' }) +
      rowSection('Top 10 on Apple TV', row(['dahmer', 'oppenheimer', 'got', 'crown', 'enemy', 'oldboy', 'killbill', 'imitation', 'master', 'dune2'], { rank: true }), { href: 'catalog.html?sort=Rating' }) +
      (type === 'all' ? rowSection('Browse by Genre', genres.map(genreCard).join(''), { row: 'genres', href: 'genres.html' }) : '') +
      rowSection('Best Thrillers', row(shelves.thrillers, { wide: true }), { row: 'wide', href: UI.url.genre('Thriller') }) +
      rowSection('Popular Series', row(shelves.popularSeries), { href: 'catalog.html?type=series' }) +
      rowSection('Cartoons for the Family', row(['lady', 'alice', 'pirates1', 'pirates2']), { href: 'catalog.html?type=cartoon' });
    initRows(box);
  };
  initSeg($('#home-seg'), (v) => { draw(v); box.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'ease-out' }); });
  draw('all');
};
