/* Library: recent / favorites / downloads */
UI.pages.library = function () {
  const { byId, genres } = MM;
  const { $, $$, esc, img, card, cwCard, genreCard, rowSection, url, initSeg, initRows, S, save, toast, modal, confirmModal, plCount } = UI;
  const ic = ICON;
  const body = $('#lib-body');
  const tabs = ['recent', 'favorites', 'downloads'];
  let cur = tabs.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'recent';
  $('#lib-seg').innerHTML = UI.seg([['recent', 'Recent'], ['favorites', 'Favorites'], ['downloads', 'Downloads']], cur, 'id="lib-seg-el"');
  const cover = (ids) => { const l = ids.slice(0, 4).map((x) => byId[x]).filter(Boolean); return l.length ? '<div class="cover">' + l.map((t) => img(t.poster)).join('') + '</div>' : '<div class="cover empty">' + ic.folder + '</div>'; };

  const views = {
    recent() {
      const s = S();
      const cw = s.continueList.map((id) => byId[id]).filter(Boolean);
      const gw = [...new Set(s.watched.map((id) => byId[id].genre))].map((n) => genres.find((g) => g.name === n)).filter(Boolean);
      return (cw.length ? rowSection('Continue Watching', cw.map(cwCard).join(''), { row: 'cw' }) : '') +
        rowSection('Watched', s.watched.map((id) => card(byId[id])).join('')) +
        rowSection('Genres you Watched', gw.map(genreCard).join(''), { row: 'genres', href: 'genres.html' });
    },
    favorites() {
      const s = S();
      return '<section class="sec"><div class="sec-h"><h2>Favorites</h2><a class="text-btn" href="' + url.playlist('fav') + '">Open' + ic.chevronRight + '</a></div>' +
        (s.favorites.length ? '<div class="grid">' + s.favorites.slice(0, 12).map((id) => card(byId[id])).join('') + '</div>' : UI.empty('heart', 'No favorites yet', 'Tap \u201cMy List\u201d on any title to save it here.', '<a class="btn" href="catalog.html">Browse catalog</a>')) + '</section>' +
        '<section class="sec"><div class="sec-h"><h2>My Playlists</h2><button class="btn sm ghost" data-act="pl-create">' + ic.plus + 'Add New</button></div><div class="pl-grid">' +
        s.playlists.map((p) => '<div class="pl"><a href="' + url.playlist(p.id) + '" style="display:block">' + cover(p.items) + '</a><div class="meta-row"><a href="' + url.playlist(p.id) + '" style="min-width:0"><div class="t">' + esc(p.name) + '</div><div class="m">' + plCount(p.items) + '</div></a><button class="dots" data-act="pl-menu" data-id="' + p.id + '" aria-label="Playlist options">' + ic.more + '</button></div></div>').join('') +
        '<button class="pl" data-act="pl-create" style="text-align:left"><div class="cover new">' + ic.plus + '</div><div class="t">New playlist</div><div class="m">Create a collection</div></button></div></section>';
    },
    downloads() {
      const s = S();
      const ld = s.downloads.filter((d) => d.state !== 'done'), dn = s.downloads.filter((d) => d.state === 'done');
      const groups = [], seen = {};
      dn.forEach((d) => { if (d.season) { if (!seen[d.tid]) { seen[d.tid] = { folder: true, tid: d.tid, items: [] }; groups.push(seen[d.tid]); } seen[d.tid].items.push(d); } else groups.push(d); });
      const used = s.downloads.reduce((a, d) => a + d.size, 0);
      const row = (d) => { const t = byId[d.tid] || {}; return '<div class="dl-row" data-id="' + d.id + '"><a class="th" href="' + (d.state === 'done' ? url.play(d.tid, d.season, d.ep) : '#') + '">' + img(d.img) + '</a><div style="min-width:0"><div class="t">' + esc(t.title) + '</div><div class="m">' + esc(d.label) + '</div>' +
        (d.state === 'loading' ? '<div class="bar"><i style="width:' + d.pct + '%"></i></div><div class="s">Loading ' + Math.round(d.pct) + '% \u2022 ' + d.size + ' GB</div>' : d.state === 'failed' ? '<div class="s err">Download failed</div>' : '<div class="s">' + d.size + ' GB \u2022 ' + S().dlQuality + '</div>') + '</div>' +
        '<div class="acts">' + (d.state === 'failed' ? '<button class="btn sm ghost" data-act="dl-retry" data-id="' + d.id + '">Retry</button>' : d.state === 'done' ? '<a class="round sm" href="' + url.play(d.tid, d.season, d.ep) + '" aria-label="Play">' + ic.play + '</a>' : '') + '<button class="round sm" data-act="dl-del" data-id="' + d.id + '" aria-label="Delete">' + ic.trash + '</button></div></div>'; };
      const folder = (g) => { const t = byId[g.tid]; return '<div class="dl-row"><a class="th stack" href="#" data-act="ep-folder" data-id="' + g.tid + '">' + img(g.items[0].img) + '</a><div><div class="t">' + esc(t.title) + '</div><div class="m">' + g.items.length + ' episodes</div><div class="s">' + g.items.reduce((a, d) => a + d.size, 0).toFixed(1) + ' GB</div></div><div class="acts"><button class="btn sm ghost" data-act="ep-folder" data-id="' + g.tid + '">Episodes' + ic.chevronRight + '</button></div></div>'; };
      return (ld.length ? '<section class="sec"><div class="sec-h"><h2>During loading</h2></div><div class="dl-list">' + ld.map(row).join('') + '</div></section>' : '') +
        '<section class="sec"><div class="sec-h"><h2>Downloaded</h2></div>' + (groups.length ? '<div class="dl-list">' + groups.map((g) => g.folder ? folder(g) : row(g)).join('') + '</div>' : UI.empty('download', 'No downloads', 'Download movies and TV shows to watch them even without an internet connection.')) + '</section>' +
        '<section class="sec"><div class="panel"><div style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap"><div><div style="font-size:18px;font-weight:500">Storage</div><div class="hint" style="margin-top:4px">' + used.toFixed(1) + ' GB used by Apple TV</div></div><button class="btn sm ghost" data-act="dl-clear">Delete all downloads</button></div>' +
        '<div class="storage"><i style="width:' + Math.max(2, used / 4) + '%;background:var(--c1)"></i><i style="width:50%;background:var(--c3)"></i><i style="flex:1;background:var(--c4)"></i></div><div class="legend"><span><b style="background:var(--c1)"></b>Apple TV (' + used.toFixed(1) + ' GB)</span><span><b style="background:var(--c3)"></b>Used (256 GB)</span><span><b style="background:var(--c4)"></b>Free (121 GB)</span></div></div></section>';
    }
  };
  const draw = (anim) => { body.innerHTML = views[cur](); initRows(body); if (anim) body.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' }); };
  initSeg($('#lib-seg-el'), (v) => { cur = v; history.replaceState(null, '', '#' + v); draw(true); });
  addEventListener('hashchange', () => { const h = location.hash.slice(1); if (tabs.includes(h) && h !== cur) { const b = $$('#lib-seg-el button').find((x) => x.dataset.v === h); if (b) b.click(); } });
  document.addEventListener('downloads', () => { if (cur === 'downloads') draw(); });
  document.addEventListener('library-change', () => draw());
  UI.A['pl-menu'] = (b) => {
    const s = S(), p = s.playlists.find((x) => x.id === b.dataset.id);
    modal('<div style="display:flex;gap:14px;align-items:center;margin:0 40px 22px 0"><div class="pl" style="width:70px">' + cover(p.items) + '</div><div><div style="font-size:18px;font-weight:500">' + esc(p.name) + '</div><div class="hint">' + plCount(p.items) + '</div></div></div><div class="list">' +
      '<button class="item" data-k="rename">' + ic.edit + 'Rename</button><button class="item" data-k="share">' + ic.share + 'Share</button><button class="item" data-k="del" style="color:var(--danger)">' + ic.trash + 'Delete playlist</button></div>', {
      noFocus: true,
      mount(m, close) { m.addEventListener('click', (e) => { const k = e.target.closest('[data-k]'); if (!k) return; close();
        if (k.dataset.k === 'rename') setTimeout(() => UI.A['pl-create']({ dataset: { rename: p.id } }), 300);
        if (k.dataset.k === 'share') toast('Playlist link copied');
        if (k.dataset.k === 'del') setTimeout(() => confirmModal('Delete \u201c' + esc(p.name) + '\u201d?', 'The titles will stay in the catalog.', 'Delete', () => { s.playlists = s.playlists.filter((x) => x !== p); save(); toast('Playlist deleted', 'trash'); draw(); }), 300);
      }); }
    });
  };
  UI.A['dl-retry'] = (b) => { const d = S().downloads.find((x) => x.id === b.dataset.id); d.state = 'loading'; save(); UI.tickDownloads(); draw(); };
  UI.A['dl-del'] = (b) => { const s = S(); s.downloads = s.downloads.filter((x) => x.id !== b.dataset.id); save(); toast('Download deleted', 'trash'); draw(); };
  UI.A['dl-clear'] = () => confirmModal('Delete all downloads?', 'This frees up space on your device.', 'Delete all', () => { S().downloads = []; save(); draw(); toast('All downloads deleted', 'trash'); });
  UI.A['ep-folder'] = (b) => {
    const t = byId[b.dataset.id];
    const render = () => S().downloads.filter((d) => d.tid === t.id && d.season && d.state === 'done').sort((a, c) => a.season - c.season || a.ep - c.ep);
    const html = () => { const l = render(); const ss = [...new Set(l.map((d) => d.season))]; return '<h2>' + esc(t.title) + ' \u2014 Episodes</h2>' + (l.length ? ss.map((k) => '<div class="lbl-s">Season ' + k + ', ' + l.filter((d) => d.season === k).length + ' Episodes</div><div class="list">' + l.filter((d) => d.season === k).map((d) => '<div class="item" style="padding:8px 10px 8px 8px"><a href="' + url.play(t.id, d.season, d.ep) + '" style="width:120px;aspect-ratio:16/9;border-radius:8px;overflow:hidden;flex:none">' + img(d.img) + '</a><a class="grow" href="' + url.play(t.id, d.season, d.ep) + '"><div style="font-size:14px">' + esc(d.label) + '</div><div class="hint">' + (d.date || '') + ' \u2022 ' + d.size + ' GB</div></a><button class="round sm" data-del="' + d.id + '" aria-label="Delete">' + ic.trash + '</button></div>').join('') + '</div>').join('') : '<p class="sub">No episodes left.</p>'); };
    modal(html(), { wide: true, noFocus: true, onClose: () => draw(), mount(m) { m.addEventListener('click', (e) => { const x = e.target.closest('[data-del]'); if (!x) return; const s = S(); s.downloads = s.downloads.filter((d) => d.id !== x.dataset.del); save(); m.innerHTML = '<button class="x" data-close aria-label="Close">' + ic.close + '</button>' + html(); toast('Episode deleted', 'trash'); }); } });
  };
  draw();
};

/* Playlist detail (with multi-select) */
UI.pages.playlist = function () {
  const { byId } = MM;
  const { $, $$, esc, card, qs, initSeg, filterType, S, save, toast, url } = UI;
  const ic = ICON;
  const s = S(); const id = qs('id') || 'fav';
  const isFav = id === 'fav';
  const p = isFav ? { id: 'fav', name: 'Favorites', items: s.favorites } : s.playlists.find((x) => x.id === id) || s.playlists[0];
  document.title = p.name + ' \u2014 Apple TV';
  $('#pl-title').innerHTML = '<div><nav class="crumbs" style="color:var(--c3)"><a href="library.html#favorites">Library</a>' + ic.chevronRight + '<span>Playlists</span></nav><h1>' + esc(p.name) + '</h1><p>' + UI.plCount(p.items) + '</p></div><div style="display:flex;gap:8px"><button class="btn ghost" data-act="pl-select">Select</button>' + (p.items[0] ? '<a class="btn" href="' + url.play(p.items[0]) + '">' + ic.play + 'Play all</a>' : '') + '</div>';
  let type = 'all', selecting = false; const picked = new Set();
  const grid = $('#pl-grid'), bar = $('#select-bar');
  const draw = () => {
    const l = filterType(p.items, type);
    grid.classList.toggle('selecting', selecting);
    grid.innerHTML = l.length ? '<div class="grid">' + l.map((t) => card(t, { cls: 'sel-card' + (picked.has(t.id) ? ' on' : '') }).replace('<div class="ph">', '<div class="ph"><span class="ck">' + ic.check + '</span>')).join('') + '</div>' : UI.empty('folder', 'Empty playlist', 'Add movies or series to this playlist with the \u201cMy List\u201d button.', '<a class="btn" href="catalog.html">Browse catalog</a>');
    $('#sel-count').textContent = picked.size + ' selected';
  };
  grid.addEventListener('click', (e) => { if (!selecting) return; const c = e.target.closest('.card'); if (!c) return; e.preventDefault(); const k = c.dataset.id; picked.has(k) ? picked.delete(k) : picked.add(k); c.classList.toggle('on'); $('#sel-count').textContent = picked.size + ' selected'; });
  initSeg($('#pl-seg'), (v) => { type = v; draw(); });
  UI.A['pl-select'] = (b) => { selecting = !selecting; picked.clear(); b.textContent = selecting ? 'Cancel' : 'Select'; bar.classList.toggle('open', selecting); draw(); };
  UI.A['pl-remove'] = () => {
    if (!picked.size) { toast('Select titles first', 'info'); return; }
    const keep = p.items.filter((x) => !picked.has(x));
    if (isFav) s.favorites = keep; p.items = keep; save();
    toast(picked.size + ' removed from ' + p.name, 'trash'); picked.clear(); UI.A['pl-select']($('[data-act=pl-select]'));
  };
  draw();
};
