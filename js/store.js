/* Apple TV — persistent demo state (localStorage) */
(function () {
  const { I, shelves } = MM;
  const KEY = 'appletv-web-v1';
  const defaults = () => ({
    theme: 'dark',
    user: { name: 'Jeromy Bell', email: 'name@gmail.com' },
    profiles: [
      { id: 'p1', name: 'Jeromy Bell', avatar: I('av-mark'), kid: false },
      { id: 'p2', name: 'Alice', avatar: I('av-sasha'), kid: true }
    ],
    profile: 'p1',
    prefs: ['her', 'chernobyl', 'musaranas'],
    plan: { id: 'monthly', price: 27, next: '11.09.2024' },
    payMethod: 'apple',
    cards: [{ id: 'c1', brand: 'mc', last: '8765' }],
    favorites: shelves.favorites.slice(),
    playlists: [
      { id: 'pl1', name: 'Must-Watch', items: shelves.mustWatch.slice() },
      { id: 'pl2', name: 'Recommendation', items: ['romulus', 'chernobyl', 'lady', 'got', 'dark', 'her'] },
      { id: 'pl3', name: 'Drama', items: ['presumed', 'imitation', 'quietplace', 'got'] },
      { id: 'pl4', name: 'For traveling', items: [] }
    ],
    progress: { oppenheimer: 0.38, nightagent: 0.32, you: 0.22, dune1: 0.4, dahmer: 0.26 },
    continueList: ['oppenheimer', 'nightagent', 'dahmer', 'you', 'dune1'],
    watched: shelves.watched.slice(),
    downloads: [
      { id: 'd1', tid: 'crown', label: 'S1.E1 \u2022 Wolferton Splash', size: 1.4, img: I('p-crown'), state: 'loading', pct: 25 },
      { id: 'd2', tid: 'dune2', label: 'Sci-Fi \u2022 2024', size: 2.1, img: I('p-dune2'), state: 'failed', pct: 61 },
      { id: 'd3', tid: 'oppenheimer', label: 'Drama \u2022 2023', size: 1.4, img: I('cw-oppenheimer'), state: 'done', pct: 100 },
      { id: 'd4', tid: 'you', season: 1, ep: 1, label: 'S1.E1 \u2022 Pilot', date: 'Dec 26 \u2022 2018', size: 1.1, img: I('cw-you'), state: 'done', pct: 100 },
      { id: 'd5', tid: 'you', season: 1, ep: 3, label: 'S1.E3 \u2022 Maybe', date: 'Dec 26 \u2022 2018', size: 1.3, img: I('d-maybe'), state: 'done', pct: 100 },
      { id: 'd6', tid: 'you', season: 2, ep: 1, label: 'S2.E1 \u2022 A Fresh Start', date: 'Dec 26 \u2022 2019', size: 1.2, img: I('d-s2e1'), state: 'done', pct: 100 },
      { id: 'd7', tid: 'you', season: 2, ep: 2, label: 'S2.E2 \u2022 Just the Tip', date: 'Dec 26 \u2022 2019', size: 1.1, img: I('d-s2e2'), state: 'done', pct: 100 }
    ],
    dlQuality: 'Full HD (1080)', dlLang: 'English',
    searches: ['dark', 'her', 'romulus', 'split'],
    ratings: {}, myReviews: [],
    settings: { push: true, autoplay: true, wifi: false, quality: 2, autoplayPreviews: true, email: false },
    player: { speed: 1, quality: 3, audio: 'English (Original)', subtitle: 'Off', volume: 0.8 },
    chat: [
      { me: false, text: 'Hi, this is Apple TV support, how can we help you?', t: '15:07' },
      { me: true, text: 'Hi, I would like to change my current subscription. But I don\u2019t know where', t: '15:07', read: true }
    ],
    devices: [
      { id: 'dv1', name: 'iPad M1', kind: 'tablet', os: 'iOS tablet', last: 'Today, 12:40' },
      { id: 'dv2', name: 'MacBook Pro', kind: 'laptop', os: 'macOS \u2022 Safari', last: 'Yesterday' }
    ],
    billing: [
      { date: '13 Aug 2024', amount: 27, card: 'mc', last: '7654', scheduled: true },
      { date: '13 Jul 2024', amount: 27, card: 'mc', last: '7654' },
      { date: '13 Jun 2024', amount: 27, card: 'mc', last: '7654' },
      { date: '13 May 2024', amount: 27, card: 'visa', last: '2241' }
    ]
  });
  let S;
  try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = defaults(); }
  window.STORE = {
    get S() { return S; },
    save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} },
    reset() { localStorage.removeItem(KEY); S = defaults(); },
    profile() { return S.profiles.find((p) => p.id === S.profile) || S.profiles[0]; }
  };
  // apply theme ASAP to avoid flash
  document.documentElement.setAttribute('data-theme', S.theme === 'system' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : S.theme);
})();
