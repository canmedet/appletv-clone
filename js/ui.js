/* Apple TV — shared UI: layout, components, modals, actions */
(function () {
  const { I, byId, titles, shelves, people, personById, reviews, seasons, trailers, genres } = MM;
  const ic = ICON;
  const S = () => STORE.S;
  const save = () => STORE.save();

  /* ---------- extra icons ---------- */
  Object.assign(ic, {
    menu: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    bell: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>',
    chevronLeft: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m14.5 5.5-6.5 6.5 6.5 6.5"/></svg>',
    volume: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
    mute: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/></svg>',
    full: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    grid: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>',
    gplay: '<svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M4.5 3.3 13.8 12l-9.3 8.7c-.3-.2-.5-.6-.5-1V4.3c0-.4.2-.8.5-1zM15 13.2l2.4 2.3-10.7 6 8.3-8.3zm0-2.4L6.7 2.5l10.7 6zm3.6 1.2 2.4 1.3c.8.5.8 1.3 0 1.8l-2.4 1.4-2.6-2.5z"/></svg>'
  });

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const img = (src, alt = '', cls = '') => '<img src="' + src + '" alt="' + esc(alt) + '"' + (cls ? ' class="' + cls + '"' : '') + ' loading="lazy" decoding="async" draggable="false">';
  const qs = (k) => new URLSearchParams(location.search).get(k);
  const uid = () => Math.random().toString(36).slice(2, 9);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmt = (sec) => { sec = Math.max(0, Math.round(sec)); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0'); };
  const parseDur = (d) => d.split(':').map(Number).reduce((a, b) => a * 60 + b, 0);
  const meta = (t) => t.year + ' \u2022 ' + t.genre;
  const now = () => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  const typeLabel = { movie: 'Movie', series: 'Series', cartoon: 'Cartoon' };
  const URL_ = {
    title: (id) => 'title.html?id=' + id,
    person: (id) => 'person.html?id=' + id,
    genre: (n) => 'genre.html?name=' + encodeURIComponent(n),
    playlist: (id) => 'playlist.html?id=' + id,
    play: (id, s, e) => 'player.html?id=' + id + (s ? '&s=' + s + '&e=' + e : ''),
    catalog: (q) => 'catalog.html' + (q ? '?q=' + encodeURIComponent(q) : '')
  };

  /* ---------- components ---------- */
  const card = (t, o = {}) => '<a class="card' + (o.wide ? ' wide' : '') + (o.cls ? ' ' + o.cls : '') + '" href="' + URL_.title(t.id) + '" data-id="' + t.id + '"><div class="ph">' + img(o.wide ? t.wide : t.poster, t.title) +
    (o.rank ? '<span class="rank">' + o.rank + '</span>' : '') + (t.still || (o.wide && /cw-/.test(t.wide)) ? '<span class="play-badge play-abs">' + ic.play + '</span>' : '<span class="hover-play"><span class="play-badge">' + ic.play + '</span></span>') +
    '</div><div class="t">' + esc(t.short || t.title) + '</div><div class="m">' + meta(t) + '</div></a>';
  const cwCard = (t) => {
    const p = S().progress[t.id] || 0.3;
    const total = t.type === 'series' ? 2700 : 8100;
    const href = t.id === 'dahmer' ? URL_.play('dahmer', 1, 3) : URL_.play(t.id);
    return '<div class="card wide cw-card" data-id="' + t.id + '"><a class="ph" href="' + href + '" style="display:block">' + img(t.wide, t.title) + '<span class="play-badge play-abs">' + ic.play + '</span><span class="prog"><i style="width:' + (p * 100) + '%"></i></span><span class="dur">' + fmt(total * (1 - p)) + ' left</span></a>' +
      '<div class="meta-row"><a href="' + URL_.title(t.id) + '" style="min-width:0"><div class="t">' + esc(t.short || t.title) + '</div><div class="m">' + (t.ep || meta(t)) + '</div></a><button class="dots" data-act="cw-menu" data-id="' + t.id + '" aria-label="More">' + ic.more + '</button></div></div>';
  };
  const genreCard = (g) => '<a class="genre-card" href="' + URL_.genre(g.name) + '">' + g.name + img(g.img, g.name) + '</a>';
  const personMini = (p) => '<a class="person" href="' + URL_.person(p.id) + '">' + img(p.img, p.name) + '<div><div class="n">' + esc(p.name) + '</div><div class="r">' + p.role + '</div></div></a>';
  const rvCard = (r) => '<div class="rv"><div class="rv-h">' + img(r.avatar) + '<div><div class="n">' + esc(r.name) + '</div><div class="d">' + r.date + '</div></div><div class="s">' + r.score + '</div></div>' + (r.title ? '<div class="rv-t">' + esc(r.title) + '</div>' : '') + (r.text ? '<p class="rv-p">' + esc(r.text) + '</p>' : '') + '</div>';
  const rowSection = (title, inner, o = {}) => '<section class="sec' + (o.cls ? ' ' + o.cls : '') + '"' + (o.id ? ' id="' + o.id + '"' : '') + '><div class="sec-h"><h2>' + esc(title) + '</h2><div class="r">' + (o.href ? '<a class="text-btn" href="' + o.href + '">See all' + ic.chevronRight + '</a>' : '') +
    '<div class="row-arrows"><button data-row="-1" aria-label="Previous">' + ic.chevronLeft + '</button><button data-row="1" aria-label="Next">' + ic.chevronRight + '</button></div></div></div><div class="row ' + (o.row || 'posters') + '">' + inner + '</div></section>';
  const seg = (opts, active, attrs = '') => '<div class="seg" ' + attrs + '><i class="thumb"></i>' + opts.map((o) => { const [v, l] = Array.isArray(o) ? o : [o.toLowerCase(), o]; return '<button type="button" data-v="' + v + '"' + (v === active ? ' class="on"' : '') + '>' + l + '</button>'; }).join('') + '</div>';
  const typeSeg = (active = 'all', attrs = '') => seg([['all', 'All'], ['movie', 'Movies'], ['series', 'Series'], ['cartoon', 'Cartoons']], active, attrs);
  const filterType = (ids, type) => ids.map((id) => byId[id]).filter((t) => t && (type === 'all' || !type || t.type === type));
  const empty = (icon, h, p, cta = '') => '<div class="empty">' + (ic[icon] || '') + '<h3>' + h + '</h3><p>' + p + '</p>' + cta + '</div>';

  /* ---------- interactive primitives ---------- */
  function initSeg(segEl, onChange) {
    if (!segEl || segEl._init) return; segEl._init = true;
    const th = $('.thumb', segEl), btns = $$('button', segEl);
    const place = (b, anim) => {
      if (!b) return;
      if (!anim) th.style.transition = 'none';
      th.style.width = b.offsetWidth + 'px'; th.style.transform = 'translateX(' + (b.offsetLeft - 3) + 'px)';
      if (!anim) requestAnimationFrame(() => { th.style.transition = ''; });
    };
    const cur = () => btns.find((b) => b.classList.contains('on')) || btns[0];
    requestAnimationFrame(() => place(cur(), false));
    window.addEventListener('resize', () => place(cur(), false));
    btns.forEach((b) => b.addEventListener('click', () => {
      if (b.classList.contains('on')) return;
      btns.forEach((x) => x.classList.toggle('on', x === b)); place(b, true);
      onChange && onChange(b.dataset.v);
    }));
  }
  function initPills(root, onChange) {
    $$('.pill', root).forEach((b, _, all) => b.addEventListener('click', () => { all.forEach((x) => x.classList.toggle('on', x === b)); onChange && onChange(b.dataset.v); }));
  }
  function slider(el, { steps, value, onChange }) {
    el.classList.add('slider');
    el.innerHTML = '<div class="track">' + '<i></i>'.repeat(steps - 1) + '</div><div class="fill"></div><div class="knob"></div>';
    const fill = $('.fill', el), knob = $('.knob', el);
    const set = (v, fire) => { value = clamp(Math.round(v), 0, steps - 1); const p = value / (steps - 1) * 100; fill.style.width = p + '%'; knob.style.left = p + '%'; if (fire && onChange) onChange(value); };
    const fromE = (e) => { const r = el.getBoundingClientRect(); return (e.clientX - r.left) / r.width * (steps - 1); };
    let d = false;
    el.addEventListener('pointerdown', (e) => { d = true; el.setPointerCapture(e.pointerId); set(fromE(e), true); });
    el.addEventListener('pointermove', (e) => { if (d) set(fromE(e), true); });
    el.addEventListener('pointerup', () => { d = false; });
    set(value); return { set };
  }
  function range(el, { min, max, value, onChange }) {
    el.classList.add('rng');
    const n = max - min;
    el.innerHTML = '<div class="track">' + '<i></i>'.repeat(n) + '</div><div class="fill"></div><div class="k"></div><div class="k"></div>';
    const ks = $$('.k', el), fill = $('.fill', el); let v = value.slice(), a = null;
    const draw = () => { const p = v.map((x) => (x - min) / n * 100); ks[0].style.left = p[0] + '%'; ks[1].style.left = p[1] + '%'; fill.style.left = p[0] + '%'; fill.style.width = (p[1] - p[0]) + '%'; };
    const mv = (e) => { if (a == null) return; const r = el.getBoundingClientRect(); let x = Math.round(min + clamp((e.clientX - r.left) / r.width, 0, 1) * n); x = a ? Math.max(x, v[0] + 1) : Math.min(x, v[1] - 1); if (x !== v[a]) { v[a] = x; draw(); onChange && onChange(v.slice()); } };
    el.addEventListener('pointerdown', (e) => { const r = el.getBoundingClientRect(); const x = min + (e.clientX - r.left) / r.width * n; a = Math.abs(x - v[0]) < Math.abs(x - v[1]) ? 0 : 1; el.setPointerCapture(e.pointerId); mv(e); });
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', () => { a = null; });
    draw(); return { set: (nv) => { v = nv.slice(); draw(); } };
  }
  function initRows(root = document) {
    $$('.sec', root).forEach((sec) => {
      const row = $('.row', sec), arrows = $$('[data-row]', sec);
      if (!row || !arrows.length || row._r) return; row._r = true;
      const upd = () => { arrows[0].disabled = row.scrollLeft < 8; arrows[1].disabled = row.scrollLeft + row.clientWidth >= row.scrollWidth - 8; };
      arrows.forEach((b) => b.addEventListener('click', () => row.scrollBy({ left: +b.dataset.row * row.clientWidth * 0.85, behavior: 'smooth' })));
      row.addEventListener('scroll', upd, { passive: true }); setTimeout(upd, 60); window.addEventListener('resize', upd);
      // drag with mouse
      let x0 = null, s0 = 0, moved = false;
      row.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; x0 = e.clientX; s0 = row.scrollLeft; moved = false; });
      window.addEventListener('pointermove', (e) => { if (x0 == null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 5) { moved = true; row.style.scrollSnapType = 'none'; row.scrollLeft = s0 - dx; } });
      window.addEventListener('pointerup', () => { if (x0 == null) return; x0 = null; row.style.scrollSnapType = ''; });
      row.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
      row.addEventListener('dragstart', (e) => e.preventDefault());
    });
  }

  /* ---------- modal / drawer / toast ---------- */
  function modal(html, o = {}) {
    const scrim = document.createElement('div'); scrim.className = 'scrim';
    const m = document.createElement('div'); m.className = (o.drawer ? 'drawer' : 'modal') + (o.wide ? ' wide' : '') + (o.cls ? ' ' + o.cls : '');
    m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.innerHTML = (o.noClose ? '' : '<button class="x" data-close aria-label="Close">' + ic.close + '</button>') + html;
    document.body.append(scrim, m);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => requestAnimationFrame(() => { scrim.classList.add('open'); m.classList.add('open'); }));
    let done = false;
    const close = () => {
      if (done) return; done = true;
      scrim.classList.remove('open'); m.classList.remove('open');
      setTimeout(() => { scrim.remove(); m.remove(); if (!$('.modal,.drawer')) document.body.style.overflow = ''; }, 380);
      document.removeEventListener('keydown', onKey);
      o.onClose && o.onClose();
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    scrim.addEventListener('click', close);
    m.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) close(); });
    m.close = close;
    o.mount && o.mount(m, close);
    const f = $('input,textarea', m); if (f && !o.noFocus) setTimeout(() => f.focus(), 350);
    return close;
  }
  const closeAll = () => $$('.modal,.drawer').forEach((m) => m.close && m.close());
  function confirmModal(title, text, okLabel, onOk, danger = true) {
    modal('<h2>' + title + '</h2>' + (text ? '<p class="sub">' + text + '</p>' : '') + '<div class="modal-foot"><button class="btn ghost" data-close>Cancel</button><button class="btn' + (danger ? ' danger' : '') + '" data-ok>' + okLabel + '</button></div>', {
      noFocus: true, mount(m, close) { $('[data-ok]', m).addEventListener('click', () => { close(); onOk(); }); }
    });
  }
  let toastT;
  function toast(msg, icon = 'check') {
    let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.innerHTML = (icon && ic[icon] ? ic[icon] : '') + '<span>' + esc(msg) + '</span>';
    requestAnimationFrame(() => t.classList.add('show'));
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2400);
  }

  /* ---------- action registry (data-act) ---------- */
  const A = {};
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-act]');
    if (t && A[t.dataset.act]) { e.preventDefault(); A[t.dataset.act](t, e); }
  });

  /* ---------- library helpers & shared actions ---------- */
  const inLibrary = (id) => S().favorites.includes(id) || S().playlists.some((p) => p.items.includes(id));
  const isDownloaded = (id) => S().downloads.some((d) => d.tid === id);
  const plCount = (ids) => { const l = ids.map((x) => byId[x]).filter(Boolean); const m = l.filter((t) => t.type !== 'series').length; return l.length ? m + ' movies \u2022 ' + (l.length - m) + ' series' : 'Empty'; };
  const plThumb = (ids) => { const l = ids.slice(0, 4).map((x) => byId[x]).filter(Boolean); return '<span style="width:58px;height:58px;border-radius:10px;overflow:hidden;display:grid;grid-template-columns:1fr 1fr;gap:2px;padding:3px;background:var(--fill2);flex:none">' + (l.length ? l.map((t) => img(t.poster)).join('').replace(/<img /g, '<img style="width:100%;height:100%;object-fit:cover;border-radius:3px" ') : '<span style="grid-column:1/-1;display:grid;place-items:center;color:var(--c3)">' + ic.folder + '</span>') + '</span>'; };

  A['add-lib'] = (b) => {
    const id = b.dataset.id, s = S();
    const sel = new Set(s.playlists.filter((p) => p.items.includes(id)).map((p) => p.id));
    let fav = s.favorites.includes(id);
    const mark = (on) => on ? ic.checkCircle : '<span class="radio"></span>';
    modal('<h2>Add to Library</h2><div class="list"><button class="item" data-k="fav" style="padding:10px 18px 10px 10px">' + plThumb(s.favorites) + '<span class="grow"><div>Favorites</div><div class="hint">' + plCount(s.favorites) + '</div></span><span class="mk">' + mark(fav) + '</span></button></div>' +
      '<div class="lbl-s">My playlists</div><button class="btn ghost block" data-k="new" style="margin-bottom:8px">' + ic.plus + 'Add New</button><div class="list">' +
      s.playlists.map((p) => '<button class="item" data-k="' + p.id + '" style="padding:10px 18px 10px 10px">' + plThumb(p.items) + '<span class="grow"><div>' + esc(p.name) + '</div><div class="hint">' + plCount(p.items) + '</div></span><span class="mk">' + mark(sel.has(p.id)) + '</span></button>').join('') +
      '</div><div class="modal-foot"><button class="btn" data-k="add">Save</button></div>', {
      noFocus: true,
      mount(m, close) {
        m.addEventListener('click', (e) => {
          const k = e.target.closest('[data-k]'); if (!k) return;
          const key = k.dataset.k;
          if (key === 'fav') { fav = !fav; $('.mk', k).innerHTML = mark(fav); }
          else if (key === 'new') { close(); setTimeout(() => A['pl-create']({ dataset: { add: id } }), 300); }
          else if (key === 'add') {
            s.favorites = s.favorites.filter((x) => x !== id); if (fav) s.favorites.unshift(id);
            s.playlists.forEach((p) => { p.items = p.items.filter((x) => x !== id); if (sel.has(p.id)) p.items.unshift(id); });
            save(); close();
            const on = fav || sel.size > 0;
            toast(on ? 'Saved to your library' : 'Removed from library', on ? 'check' : 'trash');
            $$('[data-act=add-lib][data-id="' + id + '"]').forEach((x) => { x.classList.toggle('on', on); x.innerHTML = on ? ic.check + (x.classList.contains('btn') ? 'In My List' : '') : ic.plus + (x.classList.contains('btn') ? 'My List' : ''); });
          } else { sel.has(key) ? sel.delete(key) : sel.add(key); $('.mk', k).innerHTML = mark(sel.has(key)); }
        });
      }
    });
  };
  A['pl-create'] = (b) => {
    const s = S();
    const ren = b.dataset && b.dataset.rename ? s.playlists.find((x) => x.id === b.dataset.rename) : null;
    modal('<h2>' + (ren ? 'Rename playlist' : 'Give your playlist name') + '</h2><label class="field"><input id="pl-name" placeholder="Playlist name" maxlength="40" value="' + esc(ren ? ren.name : '') + '"></label><div class="modal-foot"><button class="btn ghost" data-close>Cancel</button><button class="btn" id="pl-save">Save</button></div>', {
      mount(m, close) {
        const inp = $('#pl-name', m);
        const go = () => {
          const n = inp.value.trim(); if (!n) { inp.closest('.field').classList.add('err'); return; }
          if (ren) ren.name = n; else s.playlists.push({ id: uid(), name: n, items: b.dataset && b.dataset.add ? [b.dataset.add] : [] });
          save(); close(); toast(ren ? 'Playlist renamed' : 'Playlist \u201c' + n + '\u201d created');
          document.dispatchEvent(new CustomEvent('library-change'));
        };
        $('#pl-save', m).addEventListener('click', go);
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
      }
    });
  };
  function dlModal(onGo) {
    const s = S();
    const q = [['Full HD (1080)', '4.2GB'], ['HD (720)', '3.5GB'], ['SD (480)', '2.8GB']];
    modal('<h2>Download Settings</h2><div class="lbl-s">Quality</div><div class="list" id="dq">' + q.map((x) => '<button class="item' + (s.dlQuality === x[0] ? ' on' : '') + '" data-v="' + x[0] + '"><span class="grow">' + x[0] + '</span><span class="val">' + x[1] + '</span><span class="radio"></span></button>').join('') + '</div>' +
      '<div class="lbl-s">Language</div><div class="list" id="dlang">' + ['English', 'Italian', 'Spanish'].map((x) => '<button class="item' + (s.dlLang === x ? ' on' : '') + '" data-v="' + x + '"><span class="grow">' + x + '</span><span class="radio"></span></button>').join('') + '</div>' +
      '<div class="modal-foot"><button class="btn" id="dl-go">' + ic.download + 'Download</button></div>', {
      noFocus: true,
      mount(m, close) {
        const pick = (box, key) => $$('.item', box).forEach((b) => b.addEventListener('click', () => { s[key] = b.dataset.v; $$('.item', box).forEach((x) => x.classList.toggle('on', x === b)); }));
        pick($('#dq', m), 'dlQuality'); pick($('#dlang', m), 'dlLang');
        $('#dl-go', m).addEventListener('click', () => { save(); close(); onGo(); });
      }
    });
  }
  function startDownload(entry) {
    const s = S();
    if (s.downloads.some((d) => d.tid === entry.tid && d.season == entry.season && d.ep == entry.ep)) { toast('Already in downloads', 'download'); return false; }
    Object.assign(entry, { id: uid(), state: 'loading', pct: 0 });
    s.downloads.unshift(entry); save(); toast('Download started', 'download'); tickDownloads(); return true;
  }
  A['dl-start'] = (b) => {
    const t = byId[b.dataset.id];
    if (S().downloads.some((d) => d.tid === t.id && !d.season)) { location.href = 'library.html#downloads'; return; }
    dlModal(() => { if (startDownload({ tid: t.id, label: meta(t), size: +(1 + Math.random() * 2).toFixed(1), img: t.wide || t.poster })) $$('[data-act=dl-start][data-id="' + t.id + '"]').forEach((x) => x.classList.add('on')); });
  };
  A['dl-ep'] = (b) => {
    const t = byId[b.dataset.t], k = b.dataset.s, n = +b.dataset.e;
    const e = seasons[k].find((x) => x.n === n);
    dlModal(() => { if (startDownload({ tid: t.id, season: +k, ep: n, label: 'S' + k + '.E' + n + ' \u2022 ' + e.title, date: e.date, size: +(e.min / 45).toFixed(1), img: e.img })) { b.classList.add('done'); b.innerHTML = ic.checkCircle; } });
  };
  let dlTimer = null;
  function tickDownloads() {
    if (dlTimer) return;
    dlTimer = setInterval(() => {
      let any = false;
      S().downloads.forEach((d) => { if (d.state === 'loading') { any = true; d.pct = Math.min(100, d.pct + 2 + Math.random() * 5); if (d.pct >= 100) d.state = 'done'; } });
      save(); document.dispatchEvent(new CustomEvent('downloads'));
      if (!any) { clearInterval(dlTimer); dlTimer = null; }
    }, 700);
  }
  A.share = (b) => {
    const t = byId[b.dataset.id];
    const url = location.href.split('?')[0].replace(/[^/]*$/, '') + (t ? URL_.title(t.id) : 'index.html');
    if (navigator.share) navigator.share({ title: t ? t.title : 'Apple TV', url }).catch(() => {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Link copied to clipboard')).catch(() => toast('Link copied'));
    else toast('Link copied');
  };
  A['cw-menu'] = (b) => {
    const t = byId[b.dataset.id];
    modal('<div style="display:flex;gap:16px;align-items:center;margin:0 40px 22px 0"><div style="width:64px;aspect-ratio:2/3;border-radius:8px;overflow:hidden;flex:none">' + img(t.poster) + '</div><div><div style="font-size:18px;font-weight:500">' + esc(t.title) + '</div><div class="hint" style="margin-top:4px">' + meta(t) + '</div></div></div>' +
      '<div class="list"><a class="item" href="' + URL_.title(t.id) + '">' + ic.info + 'Information about movie</a><button class="item" data-close data-act="dl-start" data-id="' + t.id + '">' + ic.download + 'Download</button><button class="item" data-close data-act="share" data-id="' + t.id + '">' + ic.share + 'Share</button><button class="item" data-close data-act="cw-remove" data-id="' + t.id + '">' + ic.trash + 'Delete from list</button></div>', { noFocus: true });
  };
  A['cw-remove'] = (b) => {
    const id = b.dataset.id; S().continueList = S().continueList.filter((x) => x !== id); save();
    $$('.cw-card[data-id="' + id + '"]').forEach((c) => { c.style.transition = 'opacity .3s, transform .3s'; c.style.opacity = 0; c.style.transform = 'scale(.94)'; setTimeout(() => c.remove(), 300); });
    toast('Removed from Continue Watching', 'trash');
  };
  A.rate = (b) => {
    const t = byId[b.dataset.id]; let score = S().ratings[t.id] || 0;
    modal('<h2>Rate the ' + (t.type === 'series' ? 'Series' : 'Movie') + '</h2><div style="display:flex;gap:16px;align-items:center;justify-content:center;margin-bottom:22px"><div style="width:70px;aspect-ratio:2/3;border-radius:8px;overflow:hidden">' + img(t.poster) + '</div><div><div style="font-weight:500">' + esc(t.title) + '</div><div class="hint">' + t.genre + ' \u2022 ' + t.year + '</div></div></div>' +
      '<div class="score-row">' + Array.from({ length: 10 }, (_, i) => '<button data-v="' + (i + 1) + '"' + (score === i + 1 ? ' class="on"' : '') + '>' + (i + 1) + '</button>').join('') + '</div>' +
      '<div class="lbl-s">Review (optional)</div><label class="field"><input id="rv-t" placeholder="Title"></label><label class="field"><textarea id="rv-x" placeholder="What did you think?"></textarea></label>' +
      '<div class="modal-foot"><button class="btn" id="rv-go"' + (score ? '' : ' disabled') + '>Rate</button></div>', {
      noFocus: true,
      mount(m, close) {
        const go = $('#rv-go', m);
        $$('.score-row button', m).forEach((x) => x.addEventListener('click', () => { score = +x.dataset.v; $$('.score-row button', m).forEach((y) => y.classList.toggle('on', y === x)); go.disabled = false; }));
        go.addEventListener('click', () => {
          const s = S(); s.ratings[t.id] = score;
          const title = $('#rv-t', m).value.trim(), text = $('#rv-x', m).value.trim();
          if (title || text) s.myReviews.push({ tid: t.id, name: STORE.profile().name, avatar: STORE.profile().avatar, date: new Date().toLocaleDateString('ru-RU'), score, title, text });
          save(); close();
          setTimeout(() => modal('<div style="text-align:center">' + ic.heartFill.replace('class="ic"', 'class="ic success-ic"') + '<h2 style="margin-bottom:8px">Thank You!</h2><p class="sub" style="margin:0 0 6px">Your rating helps others choose what to watch.</p></div><div class="modal-foot"><button class="btn" data-close>Done</button></div>', { noFocus: true, onClose: () => document.dispatchEvent(new CustomEvent('rated')) }), 300);
        });
      }
    });
  };
  A.privacy = () => modal('<h2>Privacy Policy</h2><div style="font-size:14px;line-height:1.65;color:var(--c2);display:flex;flex-direction:column;gap:12px"><p>Apple TV respects your privacy. We collect only the information required to create your account, personalise recommendations and process payments.</p><p>Your viewing history is used exclusively to improve the selections in \u201cSelected For You\u201d. You can clear it at any time in Account \u2192 Settings.</p><p>We never sell your personal data to third parties. Payment data is processed by certified providers and is not stored on our servers.</p></div><div class="modal-foot"><button class="btn" data-close>Accept</button></div>', { noFocus: true });
  A.tog = (b) => b.classList.toggle('on');
  A['pw-eye'] = (b) => { const i = b.parentElement.querySelector('input'); const show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.innerHTML = show ? ic.eye : ic.eyeOff; };

  /* ---------- layout: header / menu / footer / tab bar ---------- */
  function applyTheme() {
    const pref = S().theme;
    const t = pref === 'system' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : pref;
    document.documentElement.setAttribute('data-theme', t);
    $$('.mode-btn').forEach((b) => { $('.i-sun', b).classList.toggle('on', t === 'light'); $('.i-moon', b).classList.toggle('on', t === 'dark'); $('.lbl', b).textContent = t === 'dark' ? 'Dark Mode' : 'Light Mode'; });
    const meta = $('meta[name=theme-color]'); if (meta) meta.content = t === 'dark' ? '#060606' : '#ffffff';
  }
  const LANG_TG = '<div class="lang-tg" data-i18n-skip><button type="button" data-lang="en">English</button><button type="button" data-lang="tr">Türkçe</button></div>';
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-lang]'); if (b && window.I18N) { e.preventDefault(); window.I18N.set(b.dataset.lang); } });
  function markLang() { const L = (window.I18N && window.I18N.lang) || 'en'; document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === L)); }
  function buildHeader(el) {
    const active = el.dataset.nav || '';
    const u = S().user, me = STORE.profile();
    const links = [['index.html', 'Home', 'home'], ['catalog.html', 'Catalog', 'catalog'], ['catalog.html?type=series', 'Series', 'series'], ['catalog.html?type=movie', 'Movies', 'movies'], ['library.html', 'My Library', 'library']];
    el.innerHTML = '<div class="container"><a class="brand" href="index.html" aria-label="Apple TV home">' + ic.brand + '</a>' +
      '<nav class="nav" aria-label="Primary">' + links.map((l) => '<a href="' + l[0] + '"' + (l[2] === active ? ' class="on" aria-current="page"' : '') + '>' + l[1] + '</a>').join('') + '</nav>' +
      '<div class="head-r"><form class="head-search" action="catalog.html" role="search"><button type="button" class="icon-btn" data-search aria-label="Search">' + ic.search + '</button><input name="q" placeholder="Movies, series, people\u2026" autocomplete="off"></form>' +
      '<button class="mode-btn" data-mode aria-label="Toggle theme">' + ic.sun.replace('class="ic"', 'class="ic i-sun"') + ic.moon.replace('class="ic"', 'class="ic i-moon"') + '<span class="lbl">Dark Mode</span></button>' +
      (u ? '<button class="icon-btn" data-act="notifs" aria-label="Notifications">' + ic.bell + '</button><button class="avatar-btn" data-menu aria-expanded="false" aria-label="Account menu">' + img(me.avatar, me.name) + '</button>'
         : '<a class="btn sm ghost" href="signin.html">Sign In</a><a class="btn sm" href="signup.html">Get Started</a>') +
      '</div>' +
      (u ? '<div class="menu" role="menu"><div class="who">' + S().profiles.map((p) => '<button data-act="switch-prof" data-id="' + p.id + '"' + (p.id === me.id ? ' class="on"' : '') + '>' + img(p.avatar) + esc(p.name.split(' ')[0]) + '</button>').join('') + '<a href="profile-edit.html" style="display:flex;flex-direction:column;align-items:center;gap:6px;width:64px;font-size:11px;color:var(--c3);padding:0"><span class="plus">' + ic.plus + '</span>Add</a></div>' +
        '<a href="account.html">' + ic.account + 'Account</a><a href="library.html">' + ic.bookmark + 'My Library</a><a href="account.html#subscription">' + ic.ticket + 'Subscription</a><a href="account.html#settings">' + ic.settings + 'Settings</a><a href="account.html#support">' + ic.support + 'Help & Support</a><div class="sep"></div>' + LANG_TG + '<div class="sep"></div><a href="profiles.html">' + ic.userCircle + 'Switch profile</a><button class="danger" data-act="signout">' + ic.signout + 'Sign Out</button></div>' : '') +
      '</div>';
    const search = $('.head-search', el), sInp = $('input', search);
    $('[data-search]', el).addEventListener('click', () => { if (search.classList.contains('open') && sInp.value.trim()) search.submit(); else { search.classList.add('open'); sInp.focus(); } });
    sInp.addEventListener('blur', () => { if (!sInp.value) search.classList.remove('open'); });
    $('[data-mode]', el).addEventListener('click', () => { const s = S(); const cur = document.documentElement.getAttribute('data-theme'); s.theme = cur === 'dark' ? 'light' : 'dark'; save(); applyTheme(); document.dispatchEvent(new CustomEvent('theme')); });
    const mb = $('[data-menu]', el), menu = $('.menu', el);
    if (mb) {
      mb.addEventListener('click', (e) => { e.stopPropagation(); const o = !menu.classList.contains('open'); menu.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); });
      document.addEventListener('click', (e) => { if (!e.target.closest('.menu')) { menu.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); } });
    }
    const onScroll = () => el.classList.toggle('solid', scrollY > 30);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
  A['switch-prof'] = (b) => { S().profile = b.dataset.id; save(); toast('Switched to ' + STORE.profile().name.split(' ')[0], 'userCircle'); setTimeout(() => location.reload(), 500); };
  A.signout = () => confirmModal('Sign out of Apple TV?', 'You can sign back in any time.', 'Sign Out', () => { S().user = null; save(); location.href = 'signin.html'; });
  A.notifs = () => modal('<h2>Notifications</h2><div class="list">' + [['dahmer', 'New episode of Dahmer is available', '2h ago'], ['dune2', 'Dune: Part Two is now streaming', 'Yesterday'], ['crown', 'Your download of The Crown is ready', '2 days ago']].map((n) => '<a class="item" href="' + URL_.title(n[0]) + '" style="padding:10px 16px 10px 10px"><span style="width:44px;aspect-ratio:2/3;border-radius:6px;overflow:hidden;flex:none">' + img(byId[n[0]].poster) + '</span><span class="grow"><div style="font-size:14px">' + n[1] + '</div><div class="hint">' + n[2] + '</div></span></a>').join('') + '</div>', { noFocus: true });

  function buildFooter(el) {
    el.innerHTML = '<div class="container"><div class="cols"><div><a class="brand" href="index.html">' + ic.brand + '</a><p style="max-width:320px;line-height:1.6">Your ideal online cinema. Stream or download movies and TV series with personalized recommendations.</p>' +
      '<div class="stores"><a href="#" aria-label="App Store">' + ic.apple + '<span><small>Download on the</small>App Store</span></a><a href="#" aria-label="Google Play">' + ic.gplay + '<span><small>Get it on</small>Google Play</span></a></div></div>' +
      '<div><h4>Browse</h4><a href="index.html">Home</a><a href="catalog.html?type=movie">Movies</a><a href="catalog.html?type=series">Series</a><a href="catalog.html?type=cartoon">Cartoons</a><a href="genres.html">Genres</a></div>' +
      '<div><h4>Account</h4><a href="account.html">Account</a><a href="library.html">My Library</a><a href="plans.html">Plans & Pricing</a><a href="profiles.html">Profiles</a><a href="account.html#devices">Devices</a></div>' +
      '<div><h4>Company</h4><a href="landing.html">About Apple TV</a><a href="account.html#support">Help Center</a><a href="#" data-act="privacy">Privacy Policy</a><a href="#" data-act="privacy">Terms of Use</a></div></div>' +
      '<div class="bottom"><span>\u00a9 ' + new Date().getFullYear() + ' Apple TV \u2014 not for commercial purposes, all materials belong to their owners.</span><span style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">' + LANG_TG + '<span>Made with HTML, CSS & JavaScript</span></span></div></div>';
  }
  function buildTabbar() {
    const page = document.body.dataset.page;
    const map = { home: 'home', catalog: 'catalog', genre: 'catalog', genres: 'catalog', title: 'home', person: 'home', library: 'library', playlist: 'library', account: 'account' };
    const cur = map[page];
    const t = document.createElement('nav'); t.className = 'tabbar'; t.setAttribute('aria-label', 'Tabs');
    t.innerHTML = [['index.html', 'home', cur === 'home' ? ic.homeFill : ic.home], ['catalog.html', 'catalog', ic.catalog], ['library.html', 'library', cur === 'library' ? ic.bookmarkFill : ic.bookmark], ['account.html', 'account', '<span class="ava">' + img(STORE.profile().avatar) + '</span>']]
      .map((x) => '<a href="' + x[0] + '"' + (x[1] === cur ? ' class="on"' : '') + ' aria-label="' + x[1] + '">' + x[2] + '</a>').join('');
    document.body.appendChild(t); document.body.classList.add('has-tabbar');
  }

  /* ---------- boot ---------- */
  const pages = {};
  document.addEventListener('DOMContentLoaded', () => {
    const h = $('.site-header'); if (h) buildHeader(h);
    const f = $('.site-footer'); if (f) buildFooter(f);
    if (document.body.dataset.tabbar !== 'off' && S().user) buildTabbar();
    applyTheme();
    const p = pages[document.body.dataset.page]; if (p) p();
    if (!document.querySelector('.lang-tg')) { const fc = document.querySelector('.form-card, .auth, main'); if (fc) fc.insertAdjacentHTML('beforeend', '<div style="display:flex;justify-content:center;margin:22px 0">' + LANG_TG + '</div>'); }
    markLang();
    initRows();
    if (S().downloads.some((d) => d.state === 'loading')) tickDownloads();
  });

  window.UI = { $, $$, esc, img, qs, uid, clamp, fmt, parseDur, meta, now, typeLabel, url: URL_, card, cwCard, genreCard, personMini, rvCard, rowSection, seg, typeSeg, filterType, empty,
    initSeg, initPills, slider, range, initRows, modal, closeAll, confirmModal, toast, A, inLibrary, isDownloaded, plCount, startDownload, tickDownloads, applyTheme, pages, S, save };
})();
