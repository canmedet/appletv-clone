/* Account center: profile / settings / subscription / billing / devices / support / about */
UI.pages.account = function () {
  const { I } = MM;
  const { $, $$, esc, img, S, save, toast, confirmModal, modal, slider, uid } = UI;
  const ic = ICON;
  const nav = [['account', 'account', 'Account'], ['settings', 'settings', 'Settings'], ['subscription', 'ticket', 'Subscription'], ['billing', 'layers', 'Billing history'], ['devices', 'devices', 'Devices'], ['support', 'support', 'Support'], ['about', 'info', 'About service']];
  $('#acc-nav').innerHTML = nav.map((n) => '<a href="#' + n[0] + '" data-sec="' + n[0] + '">' + ic[n[1]] + n[2] + '</a>').join('') + '<a href="#" class="signout" data-act="signout">' + ic.signout + 'Sign Out</a>';
  const main = $('#acc-main');
  const card = (c) => c.brand === 'visa' ? '<span class="visa">VISA</span>' : ic.mastercard;

  const V = {
    account() {
      const s = S(), me = STORE.profile(), u = s.user || { name: '', email: '' };
      return '<h2>Account</h2><p class="lead">Manage profiles, personal details and security.</p>' +
        '<h3>Profiles</h3><div class="profiles-row">' + s.profiles.map((p) => '<a class="prof' + (p.id === me.id ? ' on' : '') + '" href="profile-edit.html?id=' + p.id + '"><span class="av">' + img(p.avatar, p.name) + '</span><span class="n">' + esc(p.name) + '</span><span class="k">' + (p.kid ? 'Kid' : 'Adult') + '</span></a>').join('') +
        (s.profiles.length < 5 ? '<a class="prof" href="profile-edit.html"><span class="av">' + ic.plus + '</span><span class="n faint">Add profile</span></a>' : '') + '</div>' +
        '<a class="btn sm ghost" href="profiles.html?edit=1">' + ic.edit + 'Manage profiles</a>' +
        '<h3>Personal details</h3><form id="acc-form" novalidate><div class="two"><label class="field lbl"><span>Username</span><input name="name" value="' + esc(u.name) + '"></label><label class="field lbl"><span>E-mail</span><input name="email" type="email" value="' + esc(u.email) + '"></label></div><button class="btn" style="margin-top:6px">Save changes</button></form>' +
        '<h3>Security</h3><div class="list"><a class="item" href="newpass.html"><span class="grow">Change password</span>' + ic.chevronRight + '</a><button class="item" data-act="del-acc"><span class="grow" style="color:var(--danger)">Delete account</span>' + ic.chevronRight + '</button></div>';
    },
    settings() {
      const st = S().settings;
      const ql = ['Low (240)', 'Good (480)', 'HD (720)', 'Full HD (1080)'];
      const row = (k, l, d) => '<div class="item"><span class="grow"><div>' + l + '</div>' + (d ? '<div class="hint">' + d + '</div>' : '') + '</span><button class="tog' + (st[k] ? ' on' : '') + '" data-set="' + k + '" aria-label="' + l + '"></button></div>';
      return '<h2>Settings</h2><p class="lead">Notifications, playback, downloads and appearance.</p>' +
        '<h3>Notifications</h3><div class="list">' + row('push', 'PUSH notifications', 'New episodes and recommendations') + row('email', 'E-mail newsletter', 'Weekly selections from Apple TV') + '</div>' +
        '<h3>Player</h3><div class="list">' + row('autoplay', 'Episode autoplay', 'Play the next episode automatically') + row('autoplayPreviews', 'Autoplay previews', 'Play trailers while browsing') + '</div>' +
        '<h3>Downloads</h3><div class="list">' + row('wifi', 'Download only via Wi-fi') + '<div class="panel" style="padding:18px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><span>Video Quality</span><span class="faint" id="vq">' + ql[st.quality] + '</span></div><div id="vq-s"></div></div></div>' +
        '<h3>Mode</h3><div class="modes">' + [['system', 'settings', 'System'], ['light', 'sun', 'Light'], ['dark', 'moon', 'Dark']].map((m) => '<button data-mode-v="' + m[0] + '"' + (S().theme === m[0] ? ' class="on"' : '') + '>' + ic[m[1]] + m[2] + '</button>').join('') + '</div>' +
        '<h3>Demo</h3><div class="list"><button class="item" data-act="reset-demo"><span class="grow">Reset demo data</span>' + ic.chevronRight + '</button></div>';
    },
    subscription() {
      const s = S(), p = s.plan, c = s.cards.find((x) => x.id === s.payMethod);
      return '<h2>Subscription</h2><p class="lead">You can change your plan at any time. Subscriptions are available for 1 or 12 months.</p>' +
        '<div class="plan-card"><div class="n">' + (p ? (p.id === 'annual' ? 'Annual' : 'Monthly') : 'No active plan') + '</div><div class="p">' + (p ? '$' + p.price.toFixed(2) : 'Free') + '</div><div class="d">' + (p ? 'Next payment: <span style="color:var(--c1)">' + p.next + '</span>' : 'Subscribe to watch without limits') + '</div><div class="shapes">' + (p && p.id === 'annual' ? '<i class="half"></i><i></i>' : '<i></i>') + '</div></div>' +
        '<div class="list" style="margin-top:12px"><a class="item" href="plans.html"><span class="grow">Change Plan</span>' + ic.chevronRight + '</a><a class="item" href="checkout.html"><span class="grow">Payment method</span><span class="val">' + (c ? '**** ' + c.last : 'Apple Pay') + ic.chevronRight + '</span></a><a class="item" href="#billing"><span class="grow">Billing history</span>' + ic.chevronRight + '</a></div>' +
        (p ? '<button class="btn outline" style="margin-top:22px;color:var(--danger);border-color:rgba(255,69,58,.4)" data-act="unsub">' + ic.ban + 'Unsubscribe</button>' : '<a class="btn" style="margin-top:22px" href="plans.html">Choose a plan</a>');
    },
    billing() {
      const b = S().billing;
      const row = (x) => '<div class="bill-row"><span class="a">' + x.date + '</span><span class="b">$' + x.amount.toFixed(2) + '</span><span class="c">Subscription payment</span><span class="e">' + card(x) + '**** ' + x.last + '</span></div>';
      return '<h2>Billing History</h2><p class="lead">All payments of your subscription.</p><h3>Scheduled</h3><div class="list">' + b.filter((x) => x.scheduled).map(row).join('') + '</div><h3>Paid</h3><div class="list">' + b.filter((x) => !x.scheduled).map(row).join('') + '</div>';
    },
    devices() {
      const d = S().devices;
      return '<h2>My Devices</h2><p class="lead">Manage devices connected to your account.</p><h3>Current device</h3><div class="list"><div class="dev">' + ic.laptop + '<div class="grow"><div class="n">This browser</div><div class="m">Web \u2022 Active now</div></div></div></div>' +
        '<h3>Other devices</h3><div class="list">' + (d.length ? d.map((x) => '<div class="dev">' + (ic[x.kind] || ic.devices) + '<div class="grow"><div class="n">' + esc(x.name) + '</div><div class="m">' + esc(x.os) + (x.last ? ' \u2022 ' + x.last : '') + '</div></div><button class="btn sm ghost" data-act="dev-rm" data-id="' + x.id + '">Remove</button></div>').join('') : '<p class="faint">No other devices.</p>') + '</div>' +
        '<div class="panel" style="margin-top:26px;display:flex;align-items:center;gap:20px;flex-wrap:wrap"><div style="flex:1;min-width:220px"><div style="font-size:18px;font-weight:500">Watch on the big screen</div><div class="hint" style="margin-top:4px">Connect your smart TV to your account and watch movies on the screen.</div></div><button class="btn" data-act="tv">' + ic.tv + 'Connect Smart TV</button></div>';
    },
    support() {
      return '<h2>Support</h2><p class="lead">We usually reply within a few minutes.</p><div class="chat"><div class="chat-head"><span class="av">' + ic.logo + '</span><div><div class="n">Apple TV Support</div><div class="m">\u25cf Online</div></div></div><div class="chat-body" id="chat-body"></div>' +
        '<div class="quick">' + ['How do I change my plan?', 'Downloads not working', 'Add a kids profile'].map((q) => '<button class="chip" data-q="' + q + '">' + q + '</button>').join('') + '</div>' +
        '<div class="composer"><button class="round" data-act="attach" aria-label="Attach">' + ic.clip + '</button><label class="in"><input id="chat-in" placeholder="Message" autocomplete="off"><button class="icon-btn" id="chat-send" aria-label="Send">' + ic.send + '</button></label></div></div>';
    },
    about() {
      return '<h2>About service</h2><p class="lead">Apple TV \u2014 your ideal online cinema.</p><div class="panel" style="display:flex;gap:22px;align-items:center;margin-bottom:22px">' + ic.logo.replace('class="logo"', 'class="logo" style="width:72px;flex:none"') + '<div><div style="font-size:22px;font-weight:500">Apple TV</div><div class="hint">Version 1.0.0 \u2022 Web</div></div></div>' +
        '<p class="muted" style="line-height:1.65;margin-bottom:22px">Apple TV is an app for streaming or downloading movies and TV series with a minimalist interface, easy navigation, large visuals and personalized recommendations.</p>' +
        '<div class="list"><button class="item" data-act="privacy"><span class="grow">Privacy Policy</span>' + ic.chevronRight + '</button><button class="item" data-act="privacy"><span class="grow">Terms of Use</span>' + ic.chevronRight + '</button><a class="item" href="landing.html"><span class="grow">About Apple TV</span>' + ic.chevronRight + '</a><a class="item" href="#support"><span class="grow">Contact support</span>' + ic.chevronRight + '</a></div>' +
        '<p class="hint" style="margin-top:26px">The project was not made for commercial purposes, all materials belong to their owners.</p>';
    }
  };
  const mounts = {
    account() {
      $('#acc-form').addEventListener('submit', (e) => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.target)); S().user = { name: d.name.trim() || 'User', email: d.email.trim() }; save(); toast('Changes saved'); });
    },
    settings() {
      const st = S().settings;
      $$('[data-set]').forEach((b) => b.addEventListener('click', () => { b.classList.toggle('on'); st[b.dataset.set] = b.classList.contains('on'); save(); }));
      const ql = ['Low (240)', 'Good (480)', 'HD (720)', 'Full HD (1080)'];
      slider($('#vq-s'), { steps: 4, value: st.quality, onChange: (q) => { st.quality = q; $('#vq').textContent = ql[q]; save(); } });
      $$('[data-mode-v]').forEach((b) => b.addEventListener('click', () => { S().theme = b.dataset.modeV; save(); UI.applyTheme(); $$('[data-mode-v]').forEach((x) => x.classList.toggle('on', x === b)); }));
    },
    support() {
      const s = S(), body = $('#chat-body'), inp = $('#chat-in');
      const bubble = (m) => '<div class="msg' + (m.me ? ' me' : '') + '"><span class="av">' + (m.me ? img(STORE.profile().avatar) : ic.logo) + '</span><div class="b">' + esc(m.text) + '<div class="tm">' + (m.me && m.read ? ic.doubleCheck : '') + m.t + '</div></div></div>';
      body.innerHTML = '<div class="chat-day">Today</div>' + s.chat.map(bubble).join('');
      const down = () => { body.scrollTop = body.scrollHeight; };
      down();
      const R = [[/plan|subscri|price/i, 'You can change your plan in Account \u2192 Subscription \u2192 Change Plan. Subscriptions are available for 1 or 12 months.'], [/download|offline/i, 'Downloads are available in the mobile app. Check Library \u2192 Downloads and make sure \u201cDownload only via Wi-fi\u201d fits your connection.'], [/kid|profile/i, 'Go to Account \u2192 Add profile and turn on \u201cKids profile\u201d for kid-friendly content.'], [/hi|hello|hey/i, 'Hello! How can I help you today?']];
      const send = (text) => {
        text = (text || inp.value).trim(); if (!text) return;
        const m = { me: true, text, t: UI.now(), read: false }; s.chat.push(m); save(); body.insertAdjacentHTML('beforeend', bubble(m)); inp.value = ''; down();
        const ty = document.createElement('div'); ty.className = 'msg'; ty.innerHTML = '<span class="av">' + ic.logo + '</span><div class="b"><div class="typing"><i></i><i></i><i></i></div></div>';
        setTimeout(() => { body.appendChild(ty); down(); }, 500);
        setTimeout(() => { ty.remove(); m.read = true; const a = { me: false, text: (R.find((r) => r[0].test(text)) || [0, 'Thanks for your message! An operator will reply in a few minutes.'])[1], t: UI.now() }; s.chat.push(a); save(); body.innerHTML = '<div class="chat-day">Today</div>' + s.chat.map(bubble).join(''); down(); }, 1800);
      };
      $('#chat-send').addEventListener('click', () => send());
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });
      $$('[data-q]').forEach((b) => b.addEventListener('click', () => send(b.dataset.q)));
    }
  };
  const show = () => {
    let k = location.hash.slice(1); if (!V[k]) k = 'account';
    $$('#acc-nav [data-sec]').forEach((a) => a.classList.toggle('on', a.dataset.sec === k));
    main.innerHTML = V[k](); main.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' });
    mounts[k] && mounts[k]();
    document.title = nav.find((n) => n[0] === k)[2] + ' \u2014 Apple TV';
  };
  addEventListener('hashchange', show); show();

  UI.A.unsub = () => confirmModal('Cancel subscription?', 'You can keep watching until the end of the paid period.', 'Unsubscribe', () => { S().plan = null; save(); toast('Subscription cancelled'); show(); });
  UI.A['dev-rm'] = (b) => { S().devices = S().devices.filter((d) => d.id !== b.dataset.id); save(); toast('Device removed'); show(); };
  UI.A.tv = () => { const code = String(Math.floor(100000 + Math.random() * 899999)); modal('<h2>Connect Smart TV</h2><p class="sub">Open Apple TV on your TV, choose \u201cSign in with phone\u201d and enter the code:</p><div style="text-align:center;font-size:46px;font-weight:600;letter-spacing:.2em;margin:8px 0 10px">' + code.slice(0, 3) + ' ' + code.slice(3) + '</div><div class="modal-foot"><button class="btn" data-ok>Done</button></div>', { noFocus: true, mount(m, close) { $('[data-ok]', m).addEventListener('click', () => { close(); S().devices.push({ id: uid(), name: 'Smart TV', kind: 'tv', os: 'Tizen TV', last: 'Just now' }); save(); toast('TV connected', 'tv'); show(); }); } }); };
  UI.A.attach = () => toast('Attachments are coming soon', 'clip');
  UI.A['del-acc'] = () => confirmModal('Delete account?', 'All profiles, playlists and downloads will be removed.', 'Delete', () => { STORE.reset(); location.href = 'signup.html'; });
  UI.A['reset-demo'] = () => confirmModal('Reset demo data?', 'All local changes will be cleared.', 'Reset', () => { STORE.reset(); location.reload(); }, false);
};
