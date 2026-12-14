/* Profiles, profile editor, preferences, plans, checkout, landing */
(function () {
  const { I, byId, shelves, avatars } = MM;
  const { $, $$, esc, img, S, save, toast, qs, uid, modal, confirmModal } = UI;
  const ic = ICON;

  UI.pages.profiles = () => {
    let editing = qs('edit') === '1';
    const draw = () => {
      const s = S();
      $('#who').innerHTML = '<h1>Who\u2019s Watching?</h1><div class="profiles-row' + (editing ? ' editing' : '') + '">' +
        s.profiles.map((p) => '<a class="prof" href="' + (editing ? 'profile-edit.html?id=' + p.id : '#') + '" data-id="' + p.id + '"><span class="av">' + img(p.avatar, p.name) + '<span class="pen">' + ic.edit + '</span></span><span class="n">' + esc(p.name) + '</span><span class="k">' + (p.kid ? 'Kid' : 'Adult') + '</span></a>').join('') +
        (s.profiles.length < 5 ? '<a class="prof" href="profile-edit.html"><span class="av">' + ic.plus + '</span><span class="n faint">Add Profile</span></a>' : '') +
        '</div><div style="margin-top:56px"><button class="btn outline" id="edit-t">' + (editing ? 'Done' : ic.edit + 'Manage profiles') + '</button></div>';
      $('#edit-t').addEventListener('click', () => { editing = !editing; draw(); });
      $$('.prof[data-id]').forEach((a) => a.addEventListener('click', (e) => {
        if (editing) return; e.preventDefault();
        const p = s.profiles.find((x) => x.id === a.dataset.id); s.profile = p.id; save();
        $('#who').innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;gap:14px"><div class="prof"><span class="av" style="width:150px;height:150px">' + img(p.avatar) + '</span><span class="n">' + esc(p.name) + '</span></div>' + ic.spinner + '</div>';
        setTimeout(() => { location.href = s.prefs.length ? 'index.html' : 'preferences.html'; }, 1100);
      }));
    };
    draw();
  };

  UI.pages['profile-edit'] = () => {
    const s = S(); const id = qs('id');
    const p = s.profiles.find((x) => x.id === id);
    const isNew = !p;
    const d = p ? Object.assign({}, p) : { name: '', avatar: I('av-james'), kid: false };
    const draw = () => {
      $('#pe').innerHTML = '<div class="form-card" style="max-width:520px;text-align:center"><h1 style="font-size:44px;margin-bottom:34px">' + (isNew ? 'Create Profile' : 'Edit Profile') + '</h1>' +
        '<button class="prof" id="ava" style="margin:0 auto 34px;width:auto"><span class="av" style="width:140px;height:140px">' + img(d.avatar) + '<span class="pen" style="display:grid">' + ic.edit + '</span></span><span class="n">' + esc(d.name || 'New profile') + '</span></button>' +
        '<div style="text-align:left"><label class="field lbl"><span>Profile name</span><input id="pn" placeholder="Nickname" value="' + esc(d.name) + '" maxlength="24"></label>' +
        '<div class="item"><span class="grow"><div>Kids profile</div><div class="hint">Turn on for kid-friendly content</div></span><button class="tog' + (d.kid ? ' on' : '') + '" id="kid" aria-label="Kids profile"></button></div>' +
        '<div class="modal-foot" style="margin-top:28px"><a class="btn ghost" href="profiles.html">Cancel</a><button class="btn" id="save">' + (isNew ? 'Create' : 'Save changes') + '</button></div>' +
        (isNew ? '' : '<button class="text-btn" id="del" style="margin:24px auto 0;display:flex;color:var(--danger)">' + ic.trash + 'Delete Profile</button>') + '</div></div>';
      const nm = $('#pn');
      nm.addEventListener('input', () => { d.name = nm.value; $('#ava .n').textContent = nm.value || 'New profile'; });
      $('#kid').addEventListener('click', (e) => { e.currentTarget.classList.toggle('on'); d.kid = e.currentTarget.classList.contains('on'); });
      $('#ava').addEventListener('click', pickAvatar);
      $('#save').addEventListener('click', () => {
        if (!d.name.trim()) { nm.closest('.field').classList.add('err'); nm.focus(); return; }
        if (isNew) { const np = { id: uid(), name: d.name.trim(), avatar: d.avatar, kid: d.kid }; s.profiles.push(np); s.profile = np.id; }
        else Object.assign(p, { name: d.name.trim(), avatar: d.avatar, kid: d.kid });
        save(); toast(isNew ? 'Profile created' : 'Profile saved'); setTimeout(() => { location.href = 'profiles.html'; }, 500);
      });
      const del = $('#del');
      if (del) del.addEventListener('click', () => { if (s.profiles.length < 2) { toast('You need at least one profile', 'info'); return; } confirmModal('Delete profile?', 'The viewing history of \u201c' + esc(p.name) + '\u201d will be lost.', 'Delete', () => { s.profiles = s.profiles.filter((x) => x !== p); if (s.profile === p.id) s.profile = s.profiles[0].id; save(); location.href = 'profiles.html'; }); });
    };
    const pickAvatar = () => modal('<h2>Select an Avatar</h2><div class="two" style="margin-bottom:10px"><button class="item" style="flex-direction:column;justify-content:center;height:100px;gap:8px" data-up>' + ic.camera + '<span class="hint">Take a photo</span></button><button class="item" style="flex-direction:column;justify-content:center;height:100px;gap:8px" data-up>' + ic.gallery + '<span class="hint">Choose from gallery</span></button></div>' +
      Object.keys(avatars).map((k) => '<div class="lbl-s">' + k + '</div><div class="avatar-grid">' + avatars[k].map((a) => '<button data-src="' + a + '"' + (a === d.avatar ? ' class="on"' : '') + '>' + img(a) + '</button>').join('') + '</div>').join('') + '<input type="file" accept="image/*" hidden id="ava-file">', {
      wide: true, noFocus: true,
      mount(m, close) {
        $$('[data-src]', m).forEach((b) => b.addEventListener('click', () => { d.avatar = b.dataset.src; close(); draw(); }));
        const f = $('#ava-file', m);
        $$('[data-up]', m).forEach((b) => b.addEventListener('click', () => f.click()));
        f.addEventListener('change', () => { const file = f.files[0]; if (!file) return; const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 240; const k = Math.max(240 / im.width, 240 / im.height); c.getContext('2d').drawImage(im, (240 - im.width * k) / 2, (240 - im.height * k) / 2, im.width * k, im.height * k); d.avatar = c.toDataURL('image/jpeg', .85); close(); draw(); }; im.src = r.result; }; r.readAsDataURL(file); });
      }
    });
    draw();
  };

  UI.pages.preferences = () => {
    const sel = new Set(S().prefs);
    const ids = [...shelves.prefs, 'dune2', 'oppenheimer', 'got', 'blackmirror', 'ozark', 'split'].filter((x, i, a) => a.indexOf(x) === i);
    $('#pref-grid').innerHTML = ids.map((id) => { const t = byId[id]; return '<button class="card sel-card' + (sel.has(id) ? ' on' : '') + '" data-id="' + id + '"><div class="ph">' + img(t.poster, t.title) + '<span class="ck">' + ic.check + '</span></div><div class="t">' + esc(t.short || t.title) + '</div><div class="m">' + UI.meta(t) + '</div></button>'; }).join('');
    const go = $('#pref-go'), cnt = $('#pref-count');
    const upd = () => { go.disabled = !sel.size; cnt.textContent = sel.size ? sel.size + ' selected' : 'Choose at least 1 favourite'; };
    $('#pref-grid').addEventListener('click', (e) => { const c = e.target.closest('.card'); if (!c) return; const id = c.dataset.id; sel.has(id) ? sel.delete(id) : sel.add(id); c.classList.toggle('on'); upd(); });
    $('#pref-grid').classList.add('selecting');
    const done = (skip) => { S().prefs = skip || !sel.size ? ['her'] : [...sel]; save(); location.href = S().plan ? 'index.html' : 'plans.html'; };
    go.addEventListener('click', () => done(false)); $('#pref-skip').addEventListener('click', () => done(true));
    upd();
  };

  const PLANS = { annual: { n: 'Annual', p: 127, per: '/ year', d: '12 months', save: 'Save $30.00' }, monthly: { n: 'Monthly', p: 27, per: '/ month', d: 'One month' } };
  UI.pages.plans = () => {
    let pick = (S().plan && S().plan.id) || 'annual';
    const perks = ['14 days free watching', 'Unlimited library access', 'Download and watch offline anytime', 'Watch videos on any device'];
    $('#plans').innerHTML = Object.keys(PLANS).map((k) => { const p = PLANS[k]; return '<button class="plan' + (k === pick ? ' on' : '') + '" data-id="' + k + '"><div class="shapes">' + (k === 'annual' ? '<i class="half"></i><i></i>' : '<i></i>') + '</div><div class="n"><span>' + p.n + '</span></div>' + (p.save ? '<span class="save" style="align-self:flex-start;margin:4px 0 8px">' + p.save + '</span>' : '<span style="height:34px"></span>') + '<div class="p">$' + p.p.toFixed(2) + ' <small>' + p.per + '</small></div><div class="faint">' + p.d + '</div><ul>' + perks.map((x) => '<li>' + ic.checkCircle + x + '</li>').join('') + '</ul><span class="radio' + (k === pick ? ' on' : '') + '"></span></button>'; }).join('');
    $$('.plan').forEach((b) => b.addEventListener('click', () => { pick = b.dataset.id; $$('.plan').forEach((x) => { x.classList.toggle('on', x === b); $('.radio', x).classList.toggle('on', x === b); }); }));
    $('#sub-go').addEventListener('click', () => { sessionStorage.setItem('mm-plan', pick); location.href = 'checkout.html'; });
  };

  UI.pages.checkout = () => {
    const s = S();
    const id = sessionStorage.getItem('mm-plan') || (s.plan && s.plan.id) || 'monthly';
    const plan = PLANS[id];
    const drawPay = () => {
      $('#pay-list').innerHTML = '<button class="pay' + (s.payMethod === 'apple' ? ' on' : '') + '" data-id="apple"><span class="lg">' + ic.apple.replace('class="ic"', 'class="ic" style="width:16px;height:16px"') + 'Pay</span><span class="grow"><div class="n">Apple Pay</div><div class="m">Fast and secure</div></span><span class="radio' + (s.payMethod === 'apple' ? ' on' : '') + '"></span></button>' +
        s.cards.map((c) => '<button class="pay' + (s.payMethod === c.id ? ' on' : '') + '" data-id="' + c.id + '"><span class="lg">' + (c.brand === 'visa' ? '<span class="visa">VISA</span>' : ic.mastercard) + '</span><span class="grow"><div class="n">' + (c.brand === 'visa' ? 'Visa' : 'MasterCard') + '</div><div class="m">**** ' + c.last + '</div></span><span class="radio' + (s.payMethod === c.id ? ' on' : '') + '"></span></button>').join('');
      $$('.pay').forEach((b) => b.addEventListener('click', () => { s.payMethod = b.dataset.id; save(); drawPay(); }));
    };
    drawPay();
    $('#summary').innerHTML = '<h2 style="font-size:22px;margin-bottom:12px">Order summary</h2><div class="ln"><span>Plan</span><span>' + plan.n + '</span></div><div class="ln"><span>Price</span><span>$' + plan.p.toFixed(2) + '</span></div><div class="ln"><span>Free trial</span><span>14 days</span></div><div class="ln"><span>Payment date</span><span>1 May 2024</span></div><div class="ln"><span>Expiration date</span><span>' + (id === 'annual' ? '1 May 2025' : '1 June 2024') + '</span></div>' +
      '<div class="tot"><span class="faint">Due today</span><b>$0.00</b></div><button class="btn block lg" id="pay-go">Pay $' + plan.p.toFixed(2) + ' after trial</button><p class="hint" style="text-align:center;margin-top:14px;line-height:1.5">You will be charged for renewal within 24 hours prior to the end of the current subscription period.</p>';
    const num = $('[name=num]'), exp = $('[name=exp]');
    num.addEventListener('input', () => { num.value = num.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim(); $('#brand').innerHTML = /^5/.test(num.value) ? ic.mastercard : '<span class="visa">VISA</span>'; });
    exp.addEventListener('input', () => { let d = exp.value.replace(/\D/g, '').slice(0, 4); if (d.length > 2) d = d.slice(0, 2) + '/' + d.slice(2); exp.value = d; });
    $('#card-form').addEventListener('submit', (e) => {
      e.preventDefault();
      $$('.err-msg', e.target).forEach((x) => x.remove()); $$('.field', e.target).forEach((x) => x.classList.remove('err'));
      const d = Object.fromEntries(new FormData(e.target)); const er = {};
      if (d.num.replace(/\s/g, '').length < 16) er.num = 'Enter the 16-digit card number';
      if (!/^(0[1-9]|1[0-2])\/\d\d$/.test(d.exp)) er.exp = 'Use MM/YY';
      if (!/^\d{3}$/.test(d.cvv)) er.cvv = '3 digits';
      Object.keys(er).forEach((k) => { const f = e.target.querySelector('[name=' + k + ']').closest('.field'); f.classList.add('err'); f.insertAdjacentHTML('afterend', '<div class="err-msg">' + er[k] + '</div>'); });
      if (Object.keys(er).length) return;
      const c = { id: uid(), brand: /^5/.test(d.num) ? 'mc' : 'visa', last: d.num.replace(/\s/g, '').slice(-4) };
      s.cards.push(c); s.payMethod = c.id; save(); e.target.reset(); drawPay(); toast('Card added');
    });
    $('#pay-go').addEventListener('click', (e) => {
      const b = e.currentTarget; b.innerHTML = ic.spinner; b.disabled = true;
      setTimeout(() => {
        s.plan = { id, price: plan.p, next: '11.09.2024' }; save();
        modal('<div style="text-align:center">' + ic.doubleCheck.replace('class="ic"', 'class="ic success-ic"') + '<h2 style="margin-bottom:8px">Subscription activated!</h2><p class="sub" style="margin:0">Enjoy unlimited movies and series on Apple TV.</p></div><div class="modal-foot"><a class="btn" href="index.html">Start watching</a></div>', { noClose: true, noFocus: true });
      }, 1300);
    });
  };

  UI.pages.landing = () => {
    const faq = [['What is Apple TV?', 'Apple TV is an online cinema for streaming or downloading movies and TV series, with a minimalist interface, large visuals and personalized recommendations.'], ['How much does it cost?', 'Monthly plan is $27.00 and the annual plan is $127.00 \u2014 you save $30.00. Every plan starts with 14 days of free watching.'], ['Can I watch offline?', 'Yes. Download movies and episodes in Full HD, HD or SD quality and watch them without an internet connection.'], ['Can I create profiles for my family?', 'Create up to 5 profiles with personal recommendations. Turn on Kids profile for kid-friendly content.'], ['On which devices can I watch?', 'On the web, iPhone, iPad, Android and Smart TVs. Connect your TV in Account \u2192 Devices.']];
    $('#faq').innerHTML = faq.map((f) => '<details><summary>' + f[0] + ic.plus + '</summary><p>' + f[1] + '</p></details>').join('');
    $('#landing-row').innerHTML = shelves.popularSeries.concat(shelves.toprated).map((id) => UI.card(byId[id])).join('');
  };
})();
