/* Title (movie / series) detail page */
UI.pages.title = function () {
  const { byId, shelves, personById, reviews, seasons, trailers } = MM;
  const { $, $$, esc, img, card, rowSection, url, qs, initPills, personMini, rvCard, S } = UI;
  const ic = ICON;
  const t = byId[qs('id')] || byId.dahmer;
  const isSeries = t.type === 'series';
  document.title = t.title + ' \u2014 Apple TV';

  const trailersOf = t.id === 'dahmer' ? trailers : [
    { title: 'Official trailer: 1', date: 'Jun 26 \u2022 ' + t.year, dur: '3:45', img: t.wide || t.poster },
    { title: 'Official trailer: 2', date: 'Sep 6 \u2022 ' + t.year, dur: '1:15', img: t.hero },
    { title: 'Featurette: Behind the scenes', date: 'Sep 2 \u2022 ' + t.year, dur: '2:31', img: t.poster }
  ];
  const cast = (t.id === 'dahmer' ? ['evan', 'niecy', 'richard', 'dyllon', 'molly', 'ryan', 'depp', 'samuel'] : ['evan', 'richard', 'molly', 'niecy', 'dyllon', 'ryan', 'bill', 'finn', 'depp']).map((id) => personById[id]);
  const firstPlay = isSeries ? url.play(t.id, 1, 4) : url.play(t.id);
  const inLib = UI.inLibrary(t.id);

  /* hero */
  $('#t-hero').innerHTML = '<div class="amb" style="background-image:url(' + t.hero + ')"></div><div class="art" style="background-image:url(' + t.hero + ')"></div>' +
    '<div class="container on-media"><div class="inner reveal"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>' + ic.chevronRight + '<a href="catalog.html?type=' + t.type + '">' + (isSeries ? 'Series' : t.type === 'cartoon' ? 'Cartoons' : 'Movies') + '</a>' + ic.chevronRight + '<span>' + esc(t.short || t.title) + '</span></nav>' +
    '<div class="scores" style="display:flex;gap:8px"><span class="score">' + ic.logo + (S().ratings[t.id] || t.rating).toFixed(1) + '</span><span class="score imdb">IMDb ' + t.imdb.toFixed(1) + '</span></div>' +
    '<h1>' + esc(t.title) + '</h1><div class="tags">' + [t.genre, t.age, t.studio, t.country, t.year, t.duration].map((x) => '<span class="tag">' + x + '</span>').join('') + '</div>' +
    '<p class="desc clamp" id="desc">' + esc(t.desc) + '</p><button class="more" id="more">Read More</button>' +
    '<div class="actions"><a class="btn lg" href="' + firstPlay + '">' + ic.play + (isSeries ? 'Play S1.E4' : 'Play') + '</a>' +
    '<button class="btn lg glass' + (inLib ? ' on' : '') + '" data-act="add-lib" data-id="' + t.id + '">' + (inLib ? ic.check + 'In My List' : ic.plus + 'My List') + '</button>' +
    '<button class="round glass' + (UI.isDownloaded(t.id) ? ' on' : '') + '" data-act="dl-start" data-id="' + t.id + '" aria-label="Download">' + ic.download + '</button>' +
    '<button class="round glass" data-act="share" data-id="' + t.id + '" aria-label="Share">' + ic.share + '</button></div></div></div>';
  const desc = $('#desc'), more = $('#more');
  if (desc.scrollHeight <= desc.clientHeight + 2) more.remove();
  else more.addEventListener('click', () => { desc.classList.toggle('clamp'); more.textContent = desc.classList.contains('clamp') ? 'Read More' : 'Show less'; });

  /* tabs */
  const secs = [isSeries && ['episodes', 'Seasons & Episodes'], ['trailers', 'Trailers & Teasers'], ['reviews', 'Rating & Reviews'], ['cast', 'Cast & Crew'], ['similar', 'You May also Like']].filter(Boolean);
  $('#tabs').innerHTML = secs.map((s, k) => '<a href="#' + s[0] + '"' + (k ? '' : ' class="on"') + '>' + s[1] + '</a>').join('');

  /* sections */
  const epHtml = (k) => seasons[k].map((e) => {
    const done = S().downloads.some((d) => d.tid === t.id && d.season == k && d.ep == e.n);
    return '<div class="ep"><a class="ph" href="' + url.play(t.id, k, e.n) + '" style="display:block">' + img(e.img) + '<span class="play-badge">' + ic.play + '</span>' + (e.progress ? '<span class="prog"><i style="width:' + e.progress * 100 + '%"></i></span>' : '') + '<span class="dur">' + e.dur + '</span></a>' +
      '<div class="meta-row"><div style="min-width:0"><div class="t">S' + k + '.E' + e.n + ' \u2022 ' + esc(e.title) + '</div><div class="m">' + e.date + ' \u2022 ' + e.min + ' min</div></div><button class="dl' + (done ? ' done' : '') + '" data-act="dl-ep" data-t="' + t.id + '" data-s="' + k + '" data-e="' + e.n + '" aria-label="Download episode">' + (done ? ic.checkCircle : ic.download) + '</button></div></div>';
  }).join('');
  const allReviews = () => [...S().myReviews.filter((r) => r.tid === t.id).reverse(), ...reviews];
  const reviewsHtml = () => {
    const my = S().ratings[t.id];
    const dist = [42, 26, 14, 8, 6, 4];
    return '<div class="rate-summary"><div class="num"><b>' + (my ? ((8.1 * 321 + my) / 322).toFixed(1) : '8.1') + '</b><span>' + (my ? 322 : 321) + ' ratings</span></div><div class="bars">' + [10, 9, 8, 7, 6, 5].map((n, k) => '<div><span>' + n + '</span><i><b style="width:' + dist[k] + '%"></b></i></div>').join('') + '</div><button class="btn ghost" data-act="rate" data-id="' + t.id + '">' + (my ? 'Your rating: ' + my : ic.star + 'Rate') + '</button></div>' +
      '<div class="reviews">' + allReviews().map(rvCard).join('') + '</div>';
  };
  const similar = [...shelves.alsoLike, ...shelves.catalog].filter((x, k, a) => x !== t.id && a.indexOf(x) === k).slice(0, 12);
  $('#t-main').innerHTML =
    (isSeries ? '<section class="t-section" id="episodes"><div class="sec-h"><h2>Seasons & Episodes</h2><span class="faint">' + Object.values(seasons).reduce((a, s) => a + s.length, 0) + ' episodes</span></div><div class="pills" id="season-pills">' + Object.keys(seasons).map((k, n) => '<button class="pill' + (n ? '' : ' on') + '" data-v="' + k + '">Season ' + k + '</button>').join('') + '</div><div class="ep-grid" id="eps">' + epHtml('1') + '</div></section>' : '') +
    '<section class="t-section" id="trailers"><div class="sec-h"><h2>Trailers & Teasers</h2></div><div class="ep-grid">' + trailersOf.map((tr) => '<div class="ep"><a class="ph" href="' + url.play(t.id) + '&trailer=1" style="display:block">' + img(tr.img) + '<span class="play-badge">' + ic.play + '</span><span class="dur">' + tr.dur + '</span></a><div class="t">' + esc(tr.title) + '</div><div class="m">' + tr.date + '</div></div>').join('') + '</div></section>' +
    '<section class="t-section" id="reviews"><div class="sec-h"><h2>Rating & Reviews</h2></div><div id="rv-box">' + reviewsHtml() + '</div></section>' +
    '<section class="t-section" id="cast"><div class="sec-h"><h2>Cast & Crew</h2></div><div class="people-grid">' + cast.map(personMini).join('') + '</div></section>' +
    '<section class="t-section" id="similar"><div class="sec-h"><h2>You May also Like</h2></div><div class="grid">' + similar.map((id) => card(byId[id])).join('') + '</div></section>';
  if (isSeries) initPills($('#season-pills'), (k) => { const g = $('#eps'); g.innerHTML = epHtml(k); g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 }); });
  document.addEventListener('rated', () => { $('#rv-box').innerHTML = reviewsHtml(); });

  /* side */
  $('#t-side').innerHTML = '<div class="poster">' + img(t.poster, t.title) + '</div><div><div class="facts">' +
    [['Type', UI.typeLabel[t.type]], ['Released', t.year], ['Genres', t.genres.join(', ')], ['Country', t.country], ['Studio', t.studio], [isSeries ? 'Episodes' : 'Duration', t.duration], ['Age rating', t.age], ['Audio', 'English, Italian, Spanish'], ['Subtitles', 'English, Italian']].map((f) => '<div><span>' + f[0] + '</span><span>' + esc(f[1]) + '</span></div>').join('') +
    '</div><a class="btn block" style="margin-top:20px" href="' + firstPlay + '">' + ic.play + 'Watch now</a></div>';

  /* scroll-spy for tabs */
  const links = $$('#tabs a');
  const obs = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
  secs.forEach((s) => obs.observe(document.getElementById(s[0])));
};
