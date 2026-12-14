/* Auth pages: sign in / sign up / verify / forgot / new password */
(function () {
  const { $, $$, esc, S, save, toast } = UI;
  const ic = ICON;
  const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const pw = (name, ph, val = '', label) => '<label class="field' + (label ? ' lbl' : '') + '">' + (label ? '<span>' + label + '</span>' : '') + '<input type="password" name="' + name + '" placeholder="' + ph + '" value="' + val + '"><button type="button" class="suffix" data-act="pw-eye" aria-label="Show password">' + ic.eyeOff + '</button></label>';
  const socials = '<div class="or">Or Continue with</div><div class="socials"><button type="button" data-act="social">' + ic.google + 'Google</button><button type="button" data-act="social">' + ic.apple + 'Apple</button></div>';
  UI.A.social = () => { S().user = { name: 'Jeromy Bell', email: 'name@gmail.com' }; save(); toast('Signed in'); setTimeout(() => { location.href = 'profiles.html'; }, 500); };
  function bind(form, check) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      $$('.err-msg', form).forEach((x) => x.remove()); $$('.field', form).forEach((x) => x.classList.remove('err'));
      const d = Object.fromEntries(new FormData(form)); const errs = check(d) || {};
      Object.keys(errs).forEach((k) => { const i = form.querySelector('[name=' + k + ']'); if (!i) return; const f = i.closest('.field'); f.classList.add('err'); f.insertAdjacentHTML('afterend', '<div class="err-msg">' + errs[k] + '</div>'); });
    });
    $$('input', form).forEach((i) => i.addEventListener('input', () => { const f = i.closest('.field'); if (!f) return; f.classList.remove('err'); const n = f.nextElementSibling; if (n && n.classList.contains('err-msg')) n.remove(); }));
  }
  const fc = () => $('#form-card');
  const pending = () => { try { return JSON.parse(sessionStorage.getItem('mm-pending') || '{}'); } catch (e) { return {}; } };
  const setPending = (p) => sessionStorage.setItem('mm-pending', JSON.stringify(p));

  UI.pages.signin = () => {
    fc().innerHTML = '<h1>Sign In</h1><p class="sub">Welcome back! Sign in to continue watching.</p><form novalidate><label class="field lbl"><span>E-mail</span><input name="email" type="email" value="name@gmail.com" autocomplete="email"></label>' + pw('password', 'Password', 'appletv-clone', 'Password') +
      '<div class="row-r"><a class="link" href="forgot.html">Forgot Password?</a></div><button class="btn block">Sign In</button></form><p class="legal">By continuing, you accept our <a href="#" data-act="privacy">Privacy Policy</a></p>' + socials + '<p class="switch">Don\u2019t have an account? <a class="link" href="signup.html">Sign Up</a></p>';
    bind($('form', fc()), (d) => { const e = {}; if (!validEmail(d.email)) e.email = 'Enter a valid e-mail'; if (!d.password) e.password = 'Enter your password'; if (Object.keys(e).length) return e; S().user = { name: (S().user && S().user.name) || 'Jeromy Bell', email: d.email }; save(); location.href = 'profiles.html'; });
  };
  UI.pages.signup = () => {
    fc().innerHTML = '<h1>Sign Up</h1><p class="sub">Create an account and get 14 days of free watching.</p><form novalidate><label class="field"><input name="username" placeholder="Username" autocomplete="username"></label><label class="field"><input name="email" type="email" placeholder="E-mail" autocomplete="email"></label>' + pw('password', 'Create password') +
      '<button class="btn block" style="margin-top:14px">Sign Up</button></form><p class="legal">By continuing, you accept our <a href="#" data-act="privacy">Privacy Policy</a></p>' + socials + '<p class="switch">Already have an account? <a class="link" href="signin.html">Sign In</a></p>';
    bind($('form', fc()), (d) => { const e = {}; if (!d.username.trim()) e.username = 'Enter a username'; if (!validEmail(d.email)) e.email = 'Enter a valid e-mail'; if ((d.password || '').length < 6) e.password = 'At least 6 characters'; if (Object.keys(e).length) return e; setPending({ name: d.username.trim(), email: d.email.trim(), next: 'profiles' }); location.href = 'verify.html'; });
  };
  UI.pages.forgot = () => {
    fc().innerHTML = '<a class="text-btn" href="signin.html" style="margin-bottom:26px">' + ic.arrowLeft + 'Back to Sign In</a><h1>Reset Password</h1><p class="sub">Enter the e-mail associated with your account and we\u2019ll send a code to reset your password.</p><form novalidate><label class="field"><input name="email" type="email" placeholder="E-mail" value="name@gmail.com"></label><button class="btn block" style="margin-top:8px">Send Instruction</button></form>';
    bind($('form', fc()), (d) => { if (!validEmail(d.email)) return { email: 'Enter a valid e-mail' }; setPending({ email: d.email, next: 'newpass' }); location.href = 'verify.html'; });
  };
  UI.pages.verify = () => {
    const p = pending(); const email = p.email || 'name@mail.com';
    fc().innerHTML = '<a class="text-btn" href="javascript:history.back()" style="margin-bottom:26px">' + ic.arrowLeft + 'Back</a><h1>Verify Account</h1><p class="sub">Code has been send to <b>' + esc(email) + '</b>.<br>Enter the code to verify your account.</p><div class="otp">' + '<input inputmode="numeric" maxlength="1" aria-label="Digit">'.repeat(4) + '</div>' +
      '<button class="btn block" id="v-go" disabled>Verify Account</button><p class="switch" id="resend"></p><p class="hint" style="text-align:center">Demo: enter any 4 digits</p>';
    const ins = $$('.otp input'), go = $('#v-go');
    const check = () => { go.disabled = !ins.every((x) => x.value); };
    ins.forEach((inp, i) => {
      inp.addEventListener('input', () => { inp.value = inp.value.replace(/\D/g, '').slice(-1); if (inp.value && ins[i + 1]) ins[i + 1].focus(); check(); if (!go.disabled) go.focus(); });
      inp.addEventListener('keydown', (e) => { if (e.key === 'Backspace' && !inp.value && ins[i - 1]) ins[i - 1].focus(); });
      inp.addEventListener('paste', (e) => { const d = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 4); if (!d) return; e.preventDefault(); d.split('').forEach((c, k) => { if (ins[k]) ins[k].value = c; }); check(); });
    });
    ins[0].focus();
    go.addEventListener('click', () => { if (p.next === 'newpass') { location.href = 'newpass.html'; return; } S().user = { name: p.name || 'Jeromy Bell', email }; save(); location.href = 'profiles.html'; });
    let n = 59; const r = $('#resend');
    const tick = () => { r.innerHTML = 'Didn\u2019t Receive Code? <a class="link" href="#" id="rs">Resend Code</a>' + (n > 0 ? ' <span class="faint">in 00:' + String(n).padStart(2, '0') + '</span>' : ''); $('#rs').addEventListener('click', (e) => { e.preventDefault(); toast('Code sent again'); n = 59; }); if (n > 0) n--; };
    tick(); setInterval(tick, 1000);
  };
  UI.pages.newpass = () => {
    fc().innerHTML = '<h1>New Password</h1><p class="sub">Your new password must be different from previously used passwords.</p><form novalidate>' + pw('password', 'New password') + '<label class="field"><input type="password" name="confirm" placeholder="Confirm password"></label><button class="btn block" style="margin-top:8px">Reset Password</button></form>';
    bind($('form', fc()), (d) => {
      if ((d.password || '').length < 6) return { password: 'At least 6 characters' };
      if (d.password !== d.confirm) return { confirm: 'Passwords don\u2019t match' };
      UI.modal('<div style="text-align:center">' + ic.doubleCheck.replace('class="ic"', 'class="ic success-ic"') + '<h2 style="margin-bottom:8px">Password Changed!</h2><p class="sub" style="margin:0">Your password has been changed successfully.</p></div><div class="modal-foot"><a class="btn" href="signin.html">Back to Sign In</a></div>', { noClose: true, noFocus: true });
    });
  };

  // mosaic art for split pages
  document.addEventListener('DOMContentLoaded', () => {
    const m = $('.mosaic'); if (!m) return;
    const ids = ['p-crown', 'p-dahmer', 'p-her', 'p-dune2', 'p-1899', 'p-got', 'p-imitation', 'p-musaranas', 'p-chernobyl', 'p-moon', 'p-abigail', 'p-oldboy', 'p-hotd', 'p-ahs', 'p-split', 'p-thelma', 'p-ozark', 'p-dark', 'p-westworld', 'p-presumed', 'p-romulus', 'p-killbill', 'p-enemy', 'p-themaster', 'p-blackmirror'];
    m.innerHTML = Array.from({ length: 5 }, (_, c) => '<div class="col">' + Array.from({ length: 7 }, (_, r) => UI.img(MM.I(ids[(c * 7 + r * 3) % ids.length]))).join('') + '</div>').join('');
  });
})();
