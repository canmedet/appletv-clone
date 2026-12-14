/* ==========================================================================
   Lightweight i18n layer: translates page text with a dictionary + pattern rules.
   Language: ?lang=tr | ?lang=en or the language switch in the account menu / footer (localStorage).
   ========================================================================== */
(function () {
  'use strict';
  const KEY = 'atv_lang';
  const base = document.documentElement.getAttribute('lang') || 'en';
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* yok */ }
  if (q) { try { localStorage.setItem(KEY, JSON.stringify(q)); } catch (e) { /* yok */ } }
  const lang = q || saved || base;
  const I = window.I18N = { base, lang, dict: {}, rules: [], t: (s) => s,
    set(l) { try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) { /* yok */ } const u = new URL(location.href); u.searchParams.delete('lang'); location.href = u.href; } };
  document.documentElement.setAttribute('lang', lang);

  const SEPS = [' • ', ' · ', ' — ', ' – ', ', ', ' | '];
  function core(s) {
    if (Object.prototype.hasOwnProperty.call(I.dict, s)) return I.dict[s];
    for (let i = 0; i < I.rules.length; i++) {
      const m = s.match(I.rules[i][0]);
      if (m) { const f = I.rules[i][1]; return typeof f === 'function' ? f(m, t) : s.replace(I.rules[i][0], f); }
    }
    for (let i = 0; i < SEPS.length; i++) {
      if (s.indexOf(SEPS[i]) > -1) { const p = s.split(SEPS[i]), o = p.map(t); if (o.some((x, j) => x !== p[j])) return o.join(SEPS[i]); }
    }
    return s;
  }
  function t(s) {
    if (s == null || lang === base) return s;
    const m = String(s).match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!m[2]) return s;
    let r = core(m[2]);
    if (r === m[2]) { const p = m[2].match(/^([·—•\-\s]*)([\s\S]*?)([·—•\-\s]*)$/); if (p[2] && p[2] !== m[2]) { const c = core(p[2]); if (c !== p[2]) r = p[1] + c + p[3]; } }
    return m[1] + r + m[3];
  }
  I.t = t;
  if (lang === base) return;

  const ATTR = ['placeholder', 'aria-label', 'title', 'alt'];
  const SKIP = 'script,style,code,textarea,[data-i18n-skip]';
  function txt(n) {
    const v = n.nodeValue; if (!v || !v.trim()) return;
    const p = n.parentNode; if (!p || (p.closest && p.closest(SKIP))) return;
    const r = t(v); if (r !== v) n.nodeValue = r;
  }
  function attrs(el) { ATTR.forEach((a) => { const v = el.getAttribute(a); if (v) { const r = t(v); if (r !== v) el.setAttribute(a, r); } }); }
  function walk(n) {
    if (n.nodeType === 3) { txt(n); return; }
    if (n.nodeType !== 1) return;
    if (n.matches && n.matches(SKIP)) { if (n.tagName === 'TEXTAREA') attrs(n); return; }
    attrs(n);
    for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  function start() {
    walk(document.documentElement);
    new MutationObserver((ms) => {
      ms.forEach((m) => {
        if (m.type === 'characterData') txt(m.target);
        else if (m.type === 'attributes') attrs(m.target);
        else m.addedNodes.forEach(walk);
      });
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  }
  // the dictionary file (lang-xx.js) loads after this file and calls I.ready()
  I.ready = start;
})();

