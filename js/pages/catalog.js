/* Catalog: search + filters */
UI.pages.catalog = function () {
  const { byId, titles, shelves, people, genres } = MM;
  const { $, $$, esc, img, card, genreCard, rowSection, qs, initSeg, range, initRows, typeSeg, S, save } = UI;
  const ic = ICON;
  const OPTS = {
    genres: ['Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Drama', 'Fantasy', 'History', 'Horror', 'Music', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller'],
    country: ['All', 'USA', 'UK', 'Canada', 'Germany', 'Spain', 'Norway', 'South Korea'],
    studio: ['All', 'Netflix', 'HBO', 'A24', 'Disney', 'Universal', 'Warner Bros.', 'Legendary', 'Annapurna'],
    year: ['All', '2020\u20132024', '2010\u20132019', '2000\u20132009', 'Before 2000']
  };
  const lists = { selected: ['Selected For You', [...S().prefs, ...shelves.selected]], popular: ['Popular Now', shelves.popular] };
  const def = () => ({ type: 'all', genres: [], country: 'All', studio: 'All', year: 'All', rating: [1, 10], sort: 'Popular' });
  const f = def();
  if (qs('type')) f.type = qs('type');
  if (qs('genre')) f.genres = [qs('genre')];
  if (qs('sort')) f.sort = qs('sort');
  const list = lists[qs('list')];
  let q = qs('q') || '';

  const decade = (y, v) => { if (v === 'All') return true; if (v === 'Before 2000') return y < 2000; const [a, b] = v.split('\u2013').map(Number); return y >= a && y <= b; };
  const apply = (src) => {
    let l = (src || titles).filter((t) => (f.type === 'all' || t.type === f.type) && (!f.genres.length || t.genres.some((g) => f.genres.includes(g))) && (f.country === 'All' || t.country === f.country) && (f.studio === 'All' || t.studio === f.studio) && decade(t.year, f.year) && t.rating >= f.rating[0] && t.rating <= f.rating[1]);
    if (f.sort === 'Newest') l.sort((a, b) => b.year - a.year); else if (f.sort === 'Rating') l.sort((a, b) => b.rating - a.rating); else if (!src) l.sort((a, b) => b.imdb - a.imdb);
    return l;
  };
  const active = () => [...f.genres.map((g) => ['genres', g]), ...['country', 'studio', 'year'].filter((k) => f[k] !== 'All').map((k) => [k, f[k]]), ...(f.rating[0] > 1 || f.rating[1] < 10 ? [['rating', 'Rating ' + f.rating.join('\u2013')]] : [])];
  const counts = (g) => titles.filter((t) => t.genres.includes(g)).length;

  /* filters sidebar */
  const side = $('#filters');
  side.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center"><h2 style="font-size:22px">Filters</h2><button class="icon-btn filter-toggle" data-close-f aria-label="Close filters">' + ic.close + '</button></div>' +
    '<h3>Type</h3>' + UI.seg([['all', 'All'], ['movie', 'Movies'], ['series', 'Series'], ['cartoon', 'Cartoons']], f.type, 'class="seg full" id="f-type" style="grid-auto-columns:1fr"').replace('class="seg" class="seg full"', 'class="seg full"') +
    '<h3>Genre</h3><div class="opts" id="f-genres">' + OPTS.genres.map((g) => '<button class="opt' + (f.genres.includes(g) ? ' on' : '') + '" data-v="' + g + '"><span class="check">' + ic.check + '</span>' + g + '<span class="cnt">' + counts(g) + '</span></button>').join('') + '</div>' +
    ['country', 'studio', 'year'].map((k) => '<h3>' + k[0].toUpperCase() + k.slice(1) + '</h3><select data-k="' + k + '" aria-label="' + k + '">' + OPTS[k].map((o) => '<option' + (f[k] === o ? ' selected' : '') + '>' + o + '</option>').join('') + '</select>').join('') +
    '<h3>Rating</h3><div class="box"><div class="hd"><span>Apple TV rating</span><span id="r-lbl"></span></div><div id="r-rng"></div></div>' +
    '<h3>Sort By</h3><div class="opts" id="f-sort">' + ['Newest', 'Popular', 'Rating'].map((x) => '<button class="opt' + (f.sort === x ? ' on' : '') + '" data-v="' + x + '"><span class="radio"></span>' + x + '</button>').join('') + '</div>' +
    '<div class="foot"><button class="btn ghost" id="f-reset">Reset</button><button class="btn filter-toggle" data-close-f>Show results</button></div>';
  // fix seg markup (two class attributes)
  const segEl = $('#f-type'); segEl.className = 'seg full';
  initSeg(segEl, (v) => { f.type = v; draw(); });
  $$('#f-genres .opt').forEach((b) => b.addEventListener('click', () => { const g = b.dataset.v; f.genres = f.genres.includes(g) ? f.genres.filter((x) => x !== g) : [...f.genres, g]; b.classList.toggle('on'); draw(); }));
  $$('select', side).forEach((s) => s.addEventListener('change', () => { f[s.dataset.k] = s.value; draw(); }));
  const rng = range($('#r-rng'), { min: 1, max: 10, value: f.rating, onChange: (v) => { f.rating = v; draw(); } });
  $$('#f-sort .opt').forEach((b) => b.addEventListener('click', () => { f.sort = b.dataset.v; $$('#f-sort .opt').forEach((x) => x.classList.toggle('on', x === b)); draw(); }));
  $('#f-reset').addEventListener('click', () => { Object.assign(f, def()); syncSide(); draw(); });
  const syncSide = () => {
    $$('#f-genres .opt').forEach((b) => b.classList.toggle('on', f.genres.includes(b.dataset.v)));
    $$('select', side).forEach((s) => { s.value = f[s.dataset.k]; });
    $$('#f-sort .opt').forEach((b) => b.classList.toggle('on', b.dataset.v === f.sort));
    rng.set(f.rating);
    const tb = $$('button', segEl).find((b) => b.dataset.v === f.type); if (tb && !tb.classList.contains('on')) tb.click();
  };
  $$('[data-open-f]').forEach((b) => b.addEventListener('click', () => side.classList.add('open')));
  side.addEventListener('click', (e) => { if (e.target.closest('[data-close-f]')) side.classList.remove('open'); });

  /* search */
  const sb = $('#sbox'), inp = $('#q');
  inp.value = q;
  let tmr;
  inp.addEventListener('input', () => { clearTimeout(tmr); tmr = setTimeout(() => { q = inp.value.trim(); draw(); }, 140); });
  $('#q-clear').addEventListener('click', () => { inp.value = ''; q = ''; draw(); inp.focus(); });
  document.addEventListener('keydown', (e) => { if (e.key === '/' && document.activeElement !== inp) { e.preventDefault(); inp.focus(); } });

  /* results */
  const res = $('#results');
  const remember = (id) => { const s = S(); s.searches = [id, ...s.searches.filter((x) => x !== id)].slice(0, 10); save(); };
  res.addEventListener('click', (e) => { const c = e.target.closest('.card[data-id]'); if (c && q) remember(c.dataset.id); });
  const draw = () => {
    sb.classList.toggle('has', !!q);
    const params = new URLSearchParams(); if (q) params.set('q', q); if (f.type !== 'all') params.set('type', f.type);
    history.replaceState(null, '', 'catalog.html' + (params.toString() ? '?' + params : ''));
    const chips = active();
    $('#chips').innerHTML = chips.map((c) => '<button class="chip" data-k="' + c[0] + '" data-v="' + esc(c[1]) + '">' + esc(c[1]) + ic.close + '</button>').join('') + (chips.length ? '<button class="text-btn" id="clear-all">Clear all</button>' : '');
    $('#f-count').textContent = '';
    if (q) {
      const n = q.toLowerCase();
      const ts = apply().filter((t) => t.title.toLowerCase().includes(n) || t.genre.toLowerCase().includes(n) || t.studio.toLowerCase().includes(n));
      const ps = people.filter((p) => p.name.toLowerCase().includes(n));
      $('#f-count').textContent = ts.length + ' titles \u2022 ' + ps.length + ' people for \u201c' + q + '\u201d';
      res.innerHTML = (!ts.length && !ps.length) ? UI.empty('search', 'No Results', 'There were no results for \u201c' + esc(q) + '\u201d in Apple TV app. Try a new search.') :
        (ts.length ? '<section class="sec" style="margin-top:10px"><div class="sec-h"><h2>Movies & Series</h2></div><div class="grid">' + ts.map((t) => card(t)).join('') + '</div></section>' : '') +
        (ps.length ? '<section class="sec"><div class="sec-h"><h2>Persons</h2></div><div class="people-grid">' + ps.map(UI.personMini).join('') + '</div></section>' : '');
    } else if (chips.length || f.type !== 'all' || list) {
      const l = apply(list ? list[1].map((id) => byId[id]).filter(Boolean) : null);
      $('#f-count').textContent = l.length + ' title' + (l.length === 1 ? '' : 's');
      res.innerHTML = (list ? '<div class="sec-h" style="margin-top:4px"><h2>' + list[0] + '</h2></div>' : '') + (l.length ? '<div class="grid">' + l.map((t) => card(t)).join('') + '</div>' : UI.empty('filter', 'No Results', 'Try changing or resetting the filters.', '<button class="btn ghost" id="empty-reset">Reset filters</button>'));
    } else {
      const s = S();
      res.innerHTML = rowSection('You Searched For', s.searches.map((id) => byId[id]).filter(Boolean).map((t) => card(t)).join(''), { cls: 'first' }) +
        rowSection('Browse by Genre', genres.map(genreCard).join(''), { row: 'genres', href: 'genres.html' }) +
        rowSection('Top Searches', shelves.topSearches.map((id, k) => card(byId[id], { rank: k + 1 })).join('')) +
        '<section class="sec"><div class="sec-h"><h2>All Movies & Series</h2><span class="faint">' + titles.length + ' titles</span></div><div class="grid">' + apply().map((t) => card(t)).join('') + '</div></section>';
      const first = $('.sec.first', res); if (first) first.style.marginTop = '10px';
      initRows(res);
    }
    const er = $('#empty-reset'); if (er) er.addEventListener('click', () => { Object.assign(f, def()); syncSide(); draw(); });
    const ca = $('#clear-all'); if (ca) ca.addEventListener('click', () => { Object.assign(f, def(), { type: f.type }); syncSide(); draw(); });
    $('#filter-dot').style.display = chips.length ? '' : 'none';
  };
  $('#chips').addEventListener('click', (e) => {
    const c = e.target.closest('.chip'); if (!c) return;
    const k = c.dataset.k;
    if (k === 'genres') f.genres = f.genres.filter((g) => g !== c.dataset.v); else if (k === 'rating') f.rating = [1, 10]; else f[k] = 'All';
    syncSide(); draw();
  });
  draw();
};

/* Genres index */
UI.pages.genres = function () {
  const { $, genreCard } = UI;
  $('#genre-grid').innerHTML = MM.genres.map(genreCard).join('');
};

/* Genre detail */
UI.pages.genre = function () {
  const { titles, genres } = MM;
  const { $, esc, card, qs, initSeg } = UI;
  const name = qs('name') || 'Thriller';
  const g = genres.find((x) => x.name === name) || { name, img: '' };
  const all = titles.filter((t) => t.genres.includes(name));
  document.title = name + ' \u2014 Apple TV';
  const heroImg = g.hero || (all[0] ? all[0].wide : g.img);
  $('#g-hero').innerHTML = '<div class="bg" style="background-image:url(' + heroImg + ')"></div><div class="container"><nav class="crumbs"><a href="index.html">Home</a>' + ICON.chevronRight + '<a href="genres.html">Genres</a>' + ICON.chevronRight + '<span>' + esc(name) + '</span></nav><h1>' + esc(name) + '</h1><p style="color:rgba(255,255,255,.65);margin-top:8px">' + all.length + ' movies, series and cartoons</p></div>';
  const grid = $('#g-grid');
  const draw = (type) => { const l = all.filter((t) => type === 'all' || t.type === type); grid.innerHTML = l.length ? '<div class="grid">' + l.map((t) => card(t)).join('') + '</div>' : UI.empty('grid', 'No titles', 'Nothing in this category yet.'); };
  initSeg($('#g-seg'), draw); draw('all');
  $('#g-others').innerHTML = genres.filter((x) => x.name !== name).map(UI.genreCard).join('');
};

/* Person */
UI.pages.person = function () {
  const { byId, personById } = MM;
  const { $, esc, img, card, qs, personMini } = UI;
  const p = personById[qs('id')] || personById.depp;
  document.title = p.name + ' \u2014 Apple TV';
  const roles = p.roles || p.role.split(', ');
  const facts = p.born ? [['Date of birth', p.born], ['Birth name', p.birthName], ['Place of birth', p.place], ['Height', p.height], ['All projects', p.projects]] :
    [['Date of birth', 'March 20, 1987 (age 37)'], ['Birth name', p.name], ['Place of birth', 'Los Angeles, California, U.S'], ['Height', '5ft 11 (180 cm)'], ['All projects', '48, 2005-2024']];
  const films = (p.films ? [...p.films, 'dahmer', 'ahs', 'westworld'] : ['dahmer', 'ahs', 'westworld', 'split', 'it2', 'stand']).map((x) => byId[x]);
  const similar = ['bill', 'jack', 'finn', 'jeremy', 'jaeden', 'nicholas', 'evan', 'samuel'].filter((x) => x !== p.id).map((x) => personById[x]);
  $('#p-hero').innerHTML = '<div class="p-photo reveal">' + img(p.hero || p.img, p.name) + '</div><div class="reveal"><nav class="crumbs" style="color:var(--c3)"><a href="index.html">Home</a>' + ICON.chevronRight + '<span>People</span></nav>' +
    '<h1>' + esc(p.name) + '</h1><div class="p-roles">' + roles.map((r) => '<span class="tag">' + r + '</span>').join('') + '</div>' +
    '<p class="muted" style="max-width:620px;line-height:1.6;margin-bottom:28px">' + esc(p.name) + ' is known for memorable performances across film and television, from blockbuster franchises to acclaimed independent projects.</p>' +
    '<div class="facts" style="max-width:620px">' + facts.map((f) => '<div><span>' + f[0] + '</span><span>' + esc(f[1]) + '</span></div>').join('') + '</div>' +
    '<div style="display:flex;gap:10px;margin-top:28px"><button class="btn" data-act="follow">' + ICON.plus + 'Follow</button><button class="round" data-act="share" aria-label="Share">' + ICON.share + '</button></div></div>';
  $('#films').innerHTML = films.map((t) => card(t)).join('');
  $('#similar').innerHTML = similar.map(personMini).join('');
  UI.A.follow = (b) => { const on = b.classList.toggle('ghost'); b.innerHTML = on ? ICON.check + 'Following' : ICON.plus + 'Follow'; UI.toast(on ? 'You will be notified about new projects' : 'Unfollowed'); };
};
