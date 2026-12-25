(() => {
  const { K } = YUT, { C, cl } = K, { floor, round, min, max, abs, sin, PI } = Math, MID = 77, NAME = ['', '도', '개', '걸', '윷', '모'];
  const INK = { head: C.y, mark: C.c, name: C.c, year: C[9], say: C.y, btn: C[2], btnText: C.c, icon: C.y, edge: '#e9b56a', rim: '' }, hex = o => { const r = {}; for (const k in o) r[k] = o[k] && o[k][0] !== '#' ? '#' + o[k] : o[k]; return r; };
  const inkOf = YUT.ink = (s, v = '') => { const i = (YUT.scenes[s] || {}).ink; return { ...INK, ...hex((typeof i === 'function' ? i(v) : i) || {}) }; };

  const spots = YUT.spots = v => {
    const top = max(0, -v.y0), r = max(0, v.y1 - 274), lift = max(0, 10 - r), e = min(36, max(0, r - 10)), D = 10 - lift, p = k => round(e * k), up = min(16, round(top * .5));
    return { lift, head: 4 - up, marks: 16 - up + min(4, round(top * .12)), sign: 148 + D + p(.06), name: 166 + D + p(.16), year: 215 + D + p(.3), say: 230 + D + p(.46), btn: 255 + D + p(.72), tall: 15 };
  };
  YUT.busy = v => { if (YUT.bare) return []; const n = v.lift || 0, S = spots({ ...v, y0: v.y0 - n, y1: v.y1 - n }); return [[18, S.head + n, 118, 10], [8, S.marks + n, 138, 13], [v.x1 - 18, v.y0 + 4, 14, 11]]; };

  const BELLY = '.ccc.\nccccd\ncfcfd\nccfcd\ncfcfd\nccccd\nccccd\ncfcfd\nccfcd\ncfcfd\nccccd\nccccd\n.cdd.', WOOD = '.eee.\neeeef\neeeef\neeeef\neeeef\neeeef\neeeef\neeeef\neeeef\neeeef\neeeef\neeeef\n.eff.';
  const small = (A, x, y) => { for (const [i, j, w, q] of K.rowsOf(A).runs) K.RC(x + i, y + j, w, 1, C[q]); };
  YUT.marks = (list, now, col, y) => {
    const put = (n, i, t) => { const x = 11 + i * 47, up = n === 5 ? 0 : n; for (let k = 0; k < 4; k++) { const u = (t - k * .045) / .09; if (u > 0) small(k < up ? BELLY : WOOD, x + k * 6, y - (u < 1 ? round(4 * (1 - u)) : 0)); } if (t > .24) K.say(NAME[n], 12, col, x + 26, y + 1, 0); };
    list.forEach((n, i) => put(n, i, 9)); if (now) put(now.n, list.length, now.t);
  };

  const LUCK = YUT.luck = { good: '좋은 괘', even: '그저 그런 괘', care: '조심할 괘' }, DYE = { good: [C.r, C.q, C.c], even: ['#e3b27e', '#9a5f45', '#3a1f2b'], care: ['#26397a', '#141d4a', C[9]] };
  const wide = YUT.wide = (s, c, z = 10) => (K.text(s, z, c) || { w: s.length * z * .85 }).w;
  const sign = YUT.sign = (luck, y, u, edge) => {
    const s = LUCK[luck]; if (!s || u < 0) return; const [a, b, c] = DYE[luck], w = wide(s, c, 12) + 22, x = MID - (w >> 1), Y = y + (u < .05 ? -3 : u < .11 ? 1 : 0), n = floor((luck === 'even' ? 12 : 16) * cl((u - .06) / .22, 0, 1)), line = luck === 'care' && edge || a;
    const band = (dx, dy, c) => { for (let j = 0; j < 15; j++) { const z = round(abs(j - 7) * 5 / 7), e = luck === 'good' ? 5 - z : luck === 'care' ? z : j % 14 ? 2 : 3; K.RC(x + e + dx, Y + j + dy, w - e * 2, 1, c || (j > 12 ? b : a)); } }; if (line !== a) for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) band(dx, dy, line); band(0, 0);
    K.say(s, 12, c, MID, Y + 2);
    if (n) for (const d of [-1, 1]) { const o = luck === 'good' ? 3 : 5, k = d < 0 ? x - o : x + w + o - 1, m = y + 7; K.RC(d < 0 ? k - 4 - n : k + 5, m, n, 1, line); if (luck === 'good') { for (const [p, q] of [[0, -3], [-3, 0], [3, 0], [0, 3]]) K.RC(k + p - 1, m + q - 1, 3, 3, a); K.RC(k - 1, m - 1, 3, 3, b); K.RC(k, m, 1, 1, c); } else if (luck === 'even') { K.RC(k - 2, m - 1, 5, 3, a); K.RC(k - 1, m - 2, 3, 5, a); K.RC(k, m, 1, 1, b); } else { K.RC(k - 3, m, 7, 1, line); K.RC(k - 1, m - 1, 3, 3, line); } }
  };

  const FACE = '....KKKKKKK....\n..KKKKKKKKKKK..\n.KKKKKKKKKKKKK.\n.KKKKKKKKKKKKK.\nKKKKKKKKKKKKKKK\nKKKKKKKKKKKKKKK\nKKKKKKKKKKKKKKK\nKKKKKKKKKKKKKKK\n.KKKKKKKKKKKKK.\n..KKKKKKKKKKK..\n...KKK...KKK...';
  const face = YUT.face = (luck, x, y, t, u, rim) => {
    const a = t ? K.life(t, 12).shut : 0, b = y - (luck === 'good' && !YUT.calm && t && u < .66 ? round(3 * abs(sin(u / .33 * PI))) : 0), body = (dx, dy, c) => { for (const [i, j, w] of K.rowsOf(FACE).runs) K.RC(x + i + dx, b + j + dy, w, 1, c); }; if (rim) for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) body(dx, dy, rim); body(0, 0, C[0]);
    for (const X of [x + 3, x + 10]) { if (a > 1 || luck === 'care') K.RC(luck === 'care' ? X - (X > x + 5 ? 0 : 1) : X, b + 5, luck === 'care' ? 3 : 2, 1, C[9]); else K.RC(X, b + 3 + a, 2, 4 - a * 2, C[9]); }
  };

  const L = YUT.times = { dark: .36, eyes: 1.02, sign: 1.55, name: 1.9, nameEnd: 3, year: 3.25, say1: 3.8, say2: 4.15, btn: 4.6, live: 5 };
  const yearSize = YUT.yearSize = (s, c) => wide(s, c, 12) > 142 ? 10 : 12;
  const lum = h => { const [r, g, b] = K.rgb(h); return .3 * r + .59 * g + .11 * b; }, far = (c, a, b) => abs(lum(c) - lum(a)) >= abs(lum(c) - lum(b)) ? a : b;
  const BTNS = YUT.btns = { own: [['send', '친구에게 보내기', 5, 82, 1], ['pic', '저장', 89, 29, 0], ['again', '다시', 120, 29, 0]], gift: [['again', '나도 던져 본다', 5, 92, 1], ['pic', '그림 저장', 99, 50, 0]] };
  YUT.letters = (q, list, f, ink, o = {}) => {
    const S = spots(K.V), calm = YUT.calm, two = S.btn + 23 < K.V.y1; if (!o.card) K.say(o.gift ? '친구가 뽑은 괘' : o.foot && !two ? '먹콩이의 2027 새해 윷점' : '2027 새해 윷점', 10, ink.head, MID, S.head);
    if (!o.card) YUT.marks(list, null, ink.mark, S.marks);
    const P = o.plans || K.brushTitle(q.name, { y: S.name }), k1 = calm && f >= L.name ? 1 : cl((f - L.name) / (L.nameEnd - L.name), 0, 1), c = o.sheet;
    if (!c) P.forEach(x => x.put(0, 1, ink.name)); else if (k1 > 0) {
      const all = P.reduce((a, x) => a + x.len, 0), to = k1 * all, from = c.at || 0; let s = 0; if (to > from) { K.into(c, K.V, () => P.forEach(x => { if (to > s && from < s + x.len) x.put(max(0, (from - s) / x.len - .004), min(1, (to - s) / x.len), ink.name); s += x.len; })); c.at = to; } K.paste(c);
    }
    const rise = a => calm ? 0 : 1 - (f - a) / .28; if (f >= L.sign) sign(q.luck, S.sign, calm ? 9 : f - L.sign, ink.edge); if (o.card) return;
    if (q.year && f > L.year) { const z = yearSize(q.year, ink.year); K.melt(() => K.say(q.year, z, ink.year, MID, S.year + (z < 12 ? 1 : 0)), rise(L.year)); }
    const w = 20 + max(...q.say.map(s => wide(s, ink.say))), x0 = MID - (w >> 1), y0 = S.say + (q.say.length > 1 ? 0 : 6); if (f > L.say1) K.melt(() => face(q.luck, x0, S.say + 5, c ? f : 0, f - L.say1, ink.rim), rise(L.say1)); q.say.forEach((s, i) => { const a = i ? L.say2 : L.say1; if (f > a) K.melt(() => K.say(s, 10, ink.say, x0 + 20, y0 + i * 12, 0), rise(a)); });
    if (o.btn) K.melt(() => { for (const [k, s, x, w, main] of o.note ? [['', o.note, 5, 144, 0]] : BTNS[o.gift ? 'gift' : 'own']) { const y = S.btn + (k && o.down === k ? 1 : 0), h = S.tall, a = main ? ink.name : ink.btn; K.RC(x + 1, y, w - 2, h, a); K.RC(x, y + 1, w, h - 2, a); K.say(s, 10, main ? far(ink.name, ink.btn, ink.btnText) : ink.btnText, x + (w >> 1), y + 3); } }, rise(L.btn));
    if (o.foot) { const three = S.btn + 37 < K.V.y1, at = 'meokkongi.github.io/yut'; if (two) K.say('어둑시니 먹콩이의 새해 윷점', 10, ink.name, MID, S.btn); if (three) K.say('점괘는 이백 년 전 옛 책에서', 10, ink.say, MID, S.btn + 13); K.say(at, 10, ink.say, MID, S.btn + (three ? 26 : two ? 13 : 4)); }
  };
  YUT.icon = (col, on) => { const x = K.V.x1 - 16, y = K.V.y0 + 4; K.RC(x, y + 3, 2, 3, col); K.RC(x + 2, y + 2, 1, 5, col); K.RC(x + 3, y + 1, 1, 7, col); K.RC(x + 4, y, 1, 9, col); if (on) { K.RC(x + 6, y + 3, 1, 3, col); K.RC(x + 8, y + 1, 1, 1, col); K.RC(x + 9, y + 2, 1, 5, col); K.RC(x + 8, y + 7, 1, 1, col); } else for (let i = 0; i < 4; i++) { K.RC(x + 6 + i, y + 3 + i, 1, 1, col); K.RC(x + 9 - i, y + 3 + i, 1, 1, col); } };
  YUT.still = (k, q, name, o = {}) => { const v = o.vary == null ? q.vary : o.vary; YUT.show(name, o.t || 0, v, { still: !o.t, calm: o.calm, lift: o.lift == null ? spots(K.V).lift : o.lift, poke: o.poke, mood: o.mood }); if (!o.bare) YUT.letters(q, o.list || [...k].map(d => +d === 4 ? 5 : +d), 99, inkOf(name, v), o); if (o.btn && !o.bare) YUT.icon(inkOf(name, v).icon, 1); };
})();
