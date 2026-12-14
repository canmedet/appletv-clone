/* Player */
UI.pages.player = function () {
  const { byId, seasons } = MM;
  const { $, $$, esc, img, qs, fmt, parseDur, url, S, save, initPills, slider, toast } = UI;
  const ic = ICON;
  const t = byId[qs('id')] || byId.dahmer;
  const trailer = !!qs('trailer');
  const isEp = !!(qs('s') && seasons[qs('s')]) && t.type === 'series';
  let season = isEp ? +qs('s') : 1, epN = isEp ? +qs('e') : 1;
  const ep = isEp ? (seasons[season].find((e) => e.n === epN) || seasons[season][0]) : null;
  const frame = ep ? ep.img : (t.wide || t.hero);
  let total = trailer ? 185 : ep ? parseDur(ep.dur) : (t.id === 'oppenheimer' ? 10800 : 7260);
  let pos = trailer ? 0 : ep ? total * (ep.progress || (ep.n === 3 ? 0.26 : 0)) : total * (S().progress[t.id] || 0);
  const sub = ep ? 'S' + season + '.E' + epN + ' \u2022 ' + ep.title : trailer ? 'Official trailer' : t.year + ' \u2022 ' + t.genre;
  document.title = (t.short || t.title) + ' \u2014 ' + sub;
  const ps = S().player;
  const SUBS = ['I just wanted to keep you safe.', 'You don\u2019t know what it\u2019s like.', 'We should talk about it.', 'Don\u2019t worry, everything is fine.', 'Where were you last night?', 'I\u2019m doing the best I can.'];

  const P = $('#player');
  P.innerHTML = '<div class="frame"><div class="amb" style="background-image:url(' + frame + ')"></div>' + img(frame) + '</div><div class="shade"></div><div class="p-sub" id="p-sub"></div>' +
    '<div class="ui"><div class="p-title"><b>' + esc(t.short || t.title) + '</b><span>' + esc(sub) + '</span></div>' +
    '<div class="p-top"><div class="grp"><a class="round glass" href="' + url.title(t.id) + '" id="p-back" aria-label="Back">' + ic.back + '</a></div><div class="grp"><button class="round glass" data-p="cast" aria-label="Cast">' + ic.cast + '</button><button class="round glass" data-p="settings" aria-label="Settings">' + ic.settings + '</button><button class="round glass" data-p="full" aria-label="Fullscreen">' + ic.full + '</button></div></div>' +
    '<div class="p-mid"><button class="sk" data-p="rw" aria-label="Back 10 seconds">' + ic.rewind + '</button><button class="pp" data-p="pp" aria-label="Play / Pause">' + ic.pause + '</button><button class="sk" data-p="ff" aria-label="Forward 10 seconds">' + ic.forward + '</button></div>' +
    '<div class="p-bot"><div class="p-times"><span id="p-cur"></span><span id="p-tot"></span></div><div class="scrub" id="scrub"><div class="bg"></div><div class="buf"></div><div class="fg"></div><div class="kn"></div><div class="tip"></div></div>' +
    '<div class="p-acts"><div class="l">' + (isEp ? '<button class="p-pill" data-p="eps">' + ic.layers + '<span>Episodes</span></button>' : '') + '<button class="p-pill" data-p="lock">' + ic.unlock + '<span>Block</span></button><div class="vol"><button class="round glass sm" data-p="mute" aria-label="Mute">' + ic.volume + '</button><input type="range" min="0" max="1" step="0.05" id="vol" aria-label="Volume"></div></div>' +
    '<div class="r"><button class="p-pill" data-p="subs">' + ic.globe + '<span id="sub-lbl">' + esc(ps.subtitle === 'Off' ? 'Subtitles' : ps.subtitle) + '</span></button>' + (isEp ? '<button class="p-pill" data-p="next">' + ic.nextEp + '<span>Next episode</span></button>' : '') + '</div></div></div>' +
    '<button class="round glass lock-btn" data-p="lock" aria-label="Unlock">' + ic.lock + '</button></div>' +
    '<div class="p-flash" id="p-flash"></div><div class="up-next" id="up-next"></div><aside class="p-panel" id="p-panel"></aside>';

  let playing = true, idleT, locked = false, upShown = false;
  const cur = $('#p-cur'), tot = $('#p-tot'), scrub = $('#scrub'), fg = $('.fg', scrub), kn = $('.kn', scrub), buf = $('.buf', scrub), subEl = $('#p-sub'), flashEl = $('#p-flash'), panel = $('#p-panel'), vol = $('#vol');
  vol.value = ps.volume;
  const nextEp = () => { if (!isEp) return null; const l = seasons[season]; const k = l.findIndex((e) => e.n === epN); if (l[k + 1]) return [season, l[k + 1]]; if (seasons[season + 1]) return [season + 1, seasons[season + 1][0]]; return null; };
  const paint = () => {
    const p = Math.min(1, pos / total);
    fg.style.width = p * 100 + '%'; kn.style.left = p * 100 + '%'; buf.style.width = Math.min(100, p * 100 + 10) + '%';
    cur.textContent = fmt(pos); tot.textContent = '-' + fmt(total - pos);
    subEl.textContent = ps.subtitle !== 'Off' && playing ? SUBS[Math.floor(pos / 4) % SUBS.length] : '';
    const nx = nextEp();
    if (nx && total - pos < 25 && !upShown) { upShown = true; const u = $('#up-next'); u.innerHTML = img(nx[1].img) + '<div style="flex:1;min-width:0"><div class="hint" style="color:rgba(255,255,255,.5)">Up next</div><div style="font-size:14px;font-weight:500">S' + nx[0] + '.E' + nx[1].n + ' \u2022 ' + esc(nx[1].title) + '</div><a class="p-pill" style="margin-top:8px;height:32px" href="' + url.play(t.id, nx[0], nx[1].n) + '">' + ic.play + 'Play now</a></div>'; u.classList.add('show'); }
  };
  const flash = (m) => { flashEl.textContent = m; flashEl.classList.add('show'); clearTimeout(flashEl._t); flashEl._t = setTimeout(() => flashEl.classList.remove('show'), 900); };
  const wake = () => { P.classList.remove('idle'); clearTimeout(idleT); if (playing && !panel.classList.contains('open')) idleT = setTimeout(() => P.classList.add('idle'), 3000); };
  const setPlay = (on) => { playing = on; P.classList.toggle('paused', !on); $('[data-p=pp]', P).innerHTML = on ? ic.pause : ic.play; wake(); };
  const persist = () => { if (!ep && !trailer) { const s = S(); s.progress[t.id] = Math.min(.98, pos / total); if (!s.continueList.includes(t.id)) s.continueList.unshift(t.id); save(); } };
  setInterval(() => {
    if (!playing) return;
    pos += 0.25 * ps.speed;
    if (pos >= total) { pos = total; setPlay(false); const nx = nextEp(); if (nx && S().settings.autoplay) location.href = url.play(t.id, nx[0], nx[1].n); }
    paint();
  }, 250);
  addEventListener('beforeunload', persist);
  $('#p-back').addEventListener('click', (e) => { persist(); if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); } });

  // scrub
  let drag = false;
  const seek = (e) => { const r = scrub.getBoundingClientRect(); pos = UI.clamp((e.clientX - r.left) / r.width, 0, 1) * total; paint(); };
  scrub.addEventListener('pointerdown', (e) => { drag = true; scrub.setPointerCapture(e.pointerId); seek(e); });
  scrub.addEventListener('pointermove', (e) => { const r = scrub.getBoundingClientRect(); const x = UI.clamp((e.clientX - r.left) / r.width, 0, 1); const tip = $('.tip', scrub); tip.style.left = x * 100 + '%'; tip.textContent = fmt(x * total); if (drag) seek(e); });
  scrub.addEventListener('pointerup', () => { drag = false; persist(); });
  vol.addEventListener('input', () => { ps.volume = +vol.value; save(); $('[data-p=mute]', P).innerHTML = ps.volume > 0 ? ic.volume : ic.mute; });

  // panel content
  const openPanel = (html, after) => { panel.innerHTML = '<button class="round glass sm x" data-p="close" aria-label="Close">' + ic.close + '</button>' + html; panel.classList.add('open'); wake(); after && after(); };
  const closePanel = () => { panel.classList.remove('open'); wake(); };
  const eps = () => openPanel('<h3>Seasons & Episodes</h3><div class="pills" id="pp-s">' + Object.keys(seasons).map((k) => '<button class="pill' + (+k === season ? ' on' : '') + '" data-v="' + k + '">Season ' + k + '</button>').join('') + '</div><div class="ep-list" id="pp-l"></div>', () => {
    const draw = (k) => { $('#pp-l').innerHTML = seasons[k].map((e) => '<a class="ep-row' + (+k === season && e.n === epN ? ' cur' : '') + '" href="' + url.play(t.id, k, e.n) + '"><span class="th">' + img(e.img) + '</span><span><div class="t">S' + k + '.E' + e.n + ' \u2022 ' + esc(e.title) + '</div><div class="m">' + e.date + ' \u2022 ' + e.dur + '</div></span></a>').join(''); };
    initPills($('#pp-s'), draw); draw(String(season));
  });
  const settings = () => {
    const qual = ['240p', '480p', '720p', '1080p'];
    openPanel('<h3>Settings</h3><div class="grp-t">Video Quality \u2014 <span id="q-l">' + qual[ps.quality] + '</span></div><div id="q-s"></div>' +
      '<div class="grp-t">Playback speed</div><div class="speed">' + [0.5, 1, 1.25, 1.5, 2].map((x) => '<button data-sp="' + x + '"' + (ps.speed === x ? ' class="on"' : '') + '>' + x + 'X</button>').join('') + '</div>' +
      '<div class="grp-t">Audio</div>' + ['English (Original)', 'Italian', 'Spanish'].map((o) => '<button class="opt' + (ps.audio === o ? ' on' : '') + '" data-au="' + o + '">' + o + '<span class="radio' + (ps.audio === o ? ' on' : '') + '" style="border-color:rgba(255,255,255,.4)"></span></button>').join('') +
      '<div class="grp-t">Subtitle</div>' + ['Off', 'English', 'Italian', 'Spanish'].map((o) => '<button class="opt' + (ps.subtitle === o ? ' on' : '') + '" data-sb="' + o + '">' + o + '<span class="radio' + (ps.subtitle === o ? ' on' : '') + '" style="border-color:rgba(255,255,255,.4)"></span></button>').join(''), () => {
      slider($('#q-s'), { steps: 4, value: ps.quality, onChange: (q) => { ps.quality = q; $('#q-l').textContent = qual[q]; save(); } });
    });
  };
  panel.addEventListener('click', (e) => {
    const sp = e.target.closest('[data-sp]'), au = e.target.closest('[data-au]'), sb = e.target.closest('[data-sb]');
    if (sp) { ps.speed = +sp.dataset.sp; $$('[data-sp]', panel).forEach((x) => x.classList.toggle('on', x === sp)); flash(ps.speed + 'x'); }
    if (au || sb) { const k = au ? 'audio' : 'subtitle'; const v = (au || sb).dataset[au ? 'au' : 'sb']; ps[k] = v; $$(au ? '[data-au]' : '[data-sb]', panel).forEach((x) => { const on = x === (au || sb); x.classList.toggle('on', on); $('.radio', x).classList.toggle('on', on); }); $('#sub-lbl').textContent = ps.subtitle === 'Off' ? 'Subtitles' : ps.subtitle; paint(); }
    save();
  });

  // controls
  const act = {
    pp: () => { if (pos >= total) pos = 0; setPlay(!playing); flash(playing ? 'Play' : 'Pause'); },
    rw: () => { pos = Math.max(0, pos - 10); paint(); flash('\u2212 10 sec'); },
    ff: () => { pos = Math.min(total, pos + 10); paint(); flash('+ 10 sec'); },
    eps, settings, subs: settings,
    close: closePanel,
    cast: () => openPanel('<h3>Cast to device</h3>' + ['Living Room TV', 'Bedroom Chromecast', 'Apple TV'].map((d) => '<button class="opt" data-cast="' + d + '">' + d + ic.tv + '</button>').join(''), () => $$('[data-cast]', panel).forEach((b) => b.addEventListener('click', () => { closePanel(); toast('Casting to ' + b.dataset.cast, 'cast'); }))),
    lock: () => { locked = !locked; P.classList.toggle('locked', locked); flash(locked ? 'Controls locked' : 'Controls unlocked'); },
    mute: () => { ps.volume = ps.volume > 0 ? 0 : 0.8; vol.value = ps.volume; save(); $('[data-p=mute]', P).innerHTML = ps.volume > 0 ? ic.volume : ic.mute; flash(ps.volume ? 'Sound on' : 'Muted'); },
    next: () => { const nx = nextEp(); if (nx) location.href = url.play(t.id, nx[0], nx[1].n); else toast('This was the last episode', 'info'); },
    full: () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}); }
  };
  P.addEventListener('click', (e) => {
    const b = e.target.closest('[data-p]');
    if (b) { e.preventDefault(); act[b.dataset.p] && act[b.dataset.p](); wake(); return; }
    if (e.target.closest('.p-panel, a, .scrub, input')) return;
    if (panel.classList.contains('open')) { closePanel(); return; }
    if (!locked) act.pp();
  });
  P.addEventListener('dblclick', (e) => { if (e.target.closest('button, .p-panel, .scrub')) return; act.full(); });
  addEventListener('mousemove', wake);
  addEventListener('touchstart', wake, { passive: true });
  addEventListener('keydown', (e) => {
    if (e.target.closest && e.target.closest('input')) return;
    const k = e.key.toLowerCase();
    if (e.code === 'Space' || k === 'k') { e.preventDefault(); act.pp(); }
    else if (e.key === 'ArrowLeft' || k === 'j') act.rw();
    else if (e.key === 'ArrowRight' || k === 'l') act.ff();
    else if (k === 'f') act.full();
    else if (k === 'm') act.mute();
    else if (k === 'n') act.next();
    else if (e.key === 'Escape') { if (panel.classList.contains('open')) closePanel(); else { persist(); location.href = url.title(t.id); } }
    wake();
  });
  paint(); wake();
};
