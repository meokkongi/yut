(() => {
  const { K } = YUT, { C, RC, cl, lerp, hs } = K, { floor, round, sin, cos, tan, abs, min, max, exp, PI } = Math;
  const MX = 66, MY = 218, S = .713, LEN = 27, LOW = 257, NAME = ['', '도', '개', '걸', '윷', '모'];
  const TONE = { title: C[9], sub: C.c, head: C.y, mark: C.c, icon: C.y, prompt: C[1], dim: C[2], shadow: '#5f7f9a', shade: '#8a9fb0', puff: C[9], snow: C[9] }, tone = () => { const t = (YUT.scenes.yard || {}).tone || {}, r = { ...TONE }; for (const k in t) r[k] = t[k][0] === '#' ? t[k] : '#' + t[k]; return r; };

  function stick(x, y, ang, roll, len = LEN) {
    const q = PI / 8, a = round(ang / q) * q, c = cos(a), s = sin(a), up = abs(c) > .7 ? 0 : 1, k = up ? c / s : s / c, L = max(5, round(len * (up ? abs(s) : abs(c))) | 1);
    if (abs(cos(roll)) > .42) K.gar(round(x), round(y), L, k, cos(roll) > 0 ? 1 : 0, up, 5); else side(round(x), round(y), L, k, up, sin(roll) > 0 ? 0 : 1);
  }
  const SIDE = [['c', 'c', 'e', 'f'], ['e', 'f', 'c', 'd']];
  function side(x, y, L, s, up, turn) { const e = L >> 1; for (let i = -e; i <= e; i++) for (let j = -2; j < 2; j++) { if (abs(i) === e && (j === -2 || j === 1)) continue; const v = j + round(-i * s); RC(up ? x + v : x + i, up ? y + i : y + v, 1, 1, (K.bae && K.bae[SIDE[turn][j + 2]]) || C[SIDE[turn][j + 2]]); } }
  function upright(x, y, th) { const n = LEN, k = tan(th); for (let i = 0; i < n; i++) { const X = round(x + i * k * cos(th)), Y = y - round(i * cos(th)), e = i === 0 || i === n - 1 ? 1 : 0; RC(X - 2 + e, Y, 2 - e, 1, (K.bae || C).c); RC(X, Y, 2 - e, 1, C.e); RC(X + 2 - e, Y, 1, 1, C.f); if (!e && i % 8 === 4) RC(X - 2, Y, 1, 1, C.f); } }

  const HEAD = [{ x: -1, y: -3, L: 27, s: 0, b: 1 }, { x: 2, y: -8, L: 27, s: 0, b: 0 }, { x: -1, y: -16, L: 25, s: .34, b: 0 }, { x: 1, y: -16, L: 25, s: -.34, b: 1 }];

  const BUNDLE = { rows: `
    .........ooo.........ooo.........
    ........orrlo.......olrro........
    .......orrrrlo.....olrrrro.......
    .......orDrrro.....orrrDro.......
    ........oDDrrro...orrrDDo........
    .........ooDrrrooorrrDoo.........
    ...........ooDrrrrrDoo...........
    .........oooorDrrrDroooo.........
    .......oolllyoDDrDDocggooo.......
    .....oollrrlyyoorooccgggmmoo.....
    ....olrrrrrlyyyyscccgggmmmmmo....
    ...olrrrrrrsyyyyscccggmmmmmmmo...
    ..olrrrrrrrsyyyysccccgmmmmmmmmo..
    .olrrrrrrrsyyyyyscccccsmmmmmmmmo.
    .orrrrrrrrsyyyyyscccccsmmmmmmmMo.
    orrrrrrrrssssssssssssssssmmmmmMMo
    orrrrrDDskbbbbbssttttttssyyyymMMo
    orrDDDDDsbbbbbbsstttttttsyyyyyYMo
    oDDDDDDDsbbbbbbsstttttttsyyyyyYYo
    .oDDDDDDsBbbbbbsstttttTTsyyyyYYo.
    .oDDDDDDsBBBbbbssttTTTTTsyyYYYYo.
    ..oDDDDDsBBBBBBssTTTTTTTsYYYYYo..
    ...ooDDDsBBBBBBssTTTTTTTsYYYoo...
    .....ooooBBBBBBssTTTTTTToooo.....
    .........oooooooooooooooo........`, pal: { o: '#3a1530', r: '#d8433a', l: '#f58a64', D: '#9a2440', y: '#f4b94a', Y: '#c9853a', s: '#ffe9c4', c: '#fff3dc', g: '#8fc7a0', m: '#3f9a86', M: '#256a70', k: '#6f95dc', b: '#3f63b8', B: '#2a3f86', t: '#e88fa0', T: '#b85a80' } };

  function plan(face, nth, calm, rnd = Math.random) {
    const j = n => (rnd() - .5) * 2 * n, n = face.reduce((a, b) => a + b, 0), wob = calm ? .12 : [.62, .72, .95][nth] + rnd() * .16, STAND = 1.28, fell = STAND + wob + .17;
    const spot = [[25 + j(3), 234 + j(2), .2], [54 + j(3), 243 + j(2), -.12], [82 + j(3), 236 + j(2), .3]], ord = rnd() < .5 ? [0, 1, 2] : [2, 1, 0], o = { face, n: n || 5, nth, calm, fell, end: fell + .05, st: [], ev: [], puffs: [] };
    for (let i = 0; i < 3; i++) { const [x, y, s] = spot[ord[i]], sg = rnd() < .5 ? -1 : 1; o.st.push({ x, y, s: s * sg, ang: Math.atan(s * sg), roll: face[i] ? 0 : PI, go: .165 + (3 - i) * .014, at: 1 + i * .095, hi: [150, 134, 142][i] + rnd() * 6, spin: (rnd() < .5 ? -1 : 1) * PI * (1 + (i + nth) % 3), turn: (rnd() < .5 ? -1 : 1) * PI * 2 }); }
    const bx = 107 + round(j(2)), by = 243 + round(j(2)); o.st.push({ x: bx + 12, y: by - 2, s: .12, ang: .12, roll: face[3] ? 0 : PI, go: .165 - .002, at: STAND, hi: 140, spin: PI * 2, turn: PI * 2, bx, by, wob });
    const E = (t, ...a) => o.ev.push([t, ...a]); E(.13, 'toss'); E(.16, 'clack', .9, .6); E(.19, 'clack', 1.1, .5); E(.57, 'step', .8); o.st.forEach((s, i) => { E(s.at, 'snow', .7); if (i && i < 3) E(s.at + .012, 'clack', .85 + i * .14, .8); }); E(STAND + .01, 'clack', 1.25, .7);
    if (!calm) for (let i = 0; i < 9; i++) { const t = STAND + (i + 1) * wob / 6.5; if (t < fell - .2) E(t, 'tok', 1 + (i & 1) * .12); } E(fell, 'clack', .8, 1); E(fell + .01, 'snow', .8); E(o.end + .02, 'pick', o.n);
    [[MX, MY, .57, 9], ...o.st.map(s => [s.bx || s.x, (s.by || s.y) + 2, s.at, 6]), [bx + 14, by, fell, 8]].forEach(p => o.puffs.push(p));
    o.react = [0, .8, .95, .9, 1.25, 1.35][o.n]; o.word = o.end + .02; o.mark = o.end + .4; o.grab = o.end + max(.92, o.react + .02); o.ready = o.grab + 1.02;
    if (o.n > 3) { E(o.end + (o.n > 4 ? .8 : .5), 'step', 1); E(o.end + 1.02, 'step', .7); } else if (o.n === 3) E(o.end + .5, 'step', .7); else if (o.n === 2) { E(o.end + .34, 'step', .4); E(o.end + .62, 'step', .4); }
    for (let k = 0; k < 4; k++) E(o.mark + k * .045, 'clack', 1.5 + k * .06, .22);
    o.grabEv = [[o.grab + .28, 'step', 1], ...[0, 1, 2, 3].map(i => [o.grab + .74 + i * .06, 'clack', .9 + i * .12, .6])]; o.ev.sort((a, b) => a[0] - b[0]); return o;
  }
  const legOf = z => z > 2 ? 4 : 2, crown = (p, T) => { const b = body(p, T, 0, {}); return MY - round(b.z) - legOf(b.z) - max(16, round(26 * b.sq)) - 5; };
  const hop = (t, a, d, h) => t > a && t < a + d ? 4 * h * S * ((t - a) / d) * (1 - (t - a) / d) : 0, thud = (t, a, k = .2) => t > a && t < a + .6 ? -k * exp(-9 * (t - a)) * cos(24 * (t - a)) : 0, ease = u => 1 - (1 - u) * (1 - u), seg = (t, a, b) => cl((t - a) / (b - a), 0, 1);

  function body(p, T, t, o) {
    const b = { z: 0, sq: 1, dx: 0, lx: 0, ly: 0, big: 0, shut: 0, wink: 0, br: 0 };
    if (!p) { const a = K.life(t, 2, o.poke); b.br = a.up; b.shut = a.shut; if (o.hold) b.sq = 1 - .13 * ease(cl(o.hold / .12, 0, 1)); const g = floor(t / 5.3), q = t - g * 5.3; if (g && q < 1.5 && !b.shut) { const k = floor(hs(g, 77) * 4); b.lx = [1, -3, 1, 0][k]; b.ly = [0, 0, -1, -2][k]; } if (o.untie) { b.z += hop(o.untie, .1, .26, 12); b.sq += (o.untie < .1 ? -.16 * seg(o.untie, 0, .1) : 0) + thud(o.untie, .36, .2); b.lx = 0; b.ly = o.untie > .1 ? -2 : 0; } return b; }
    const land = p.calm ? 10 : 24; if (T < .13) b.sq = lerp(o.from || 1, .74, ease(T / .13)); else if (T < .2) b.sq = lerp(.74, 1.17, (T - .13) / .07); else if (T < .57) b.sq = lerp(1.17, 1, seg(T, .2, .5)); b.z += hop(T, .15, .42, land); b.sq += thud(T, .57, .24);
    if (T > .16 && T < .62) b.ly = -2; else if (T < 1.02 && T > .16) { b.ly = -2 + round(3 * seg(T, .62, 1)); b.lx = 0; } else if (T >= 1.02 && T < 1.28) { b.ly = 1; b.lx = 1; } else if (T >= 1.28 && T < p.end) { b.lx = 2; b.ly = 1; b.sq += .03 * seg(T, 1.3, 1.6); b.big = T > p.fell - .3 ? 1 : 0; }
    const r = T - p.end; if (r > 0 && T < p.grab) {
      if (p.n === 1) { b.ly = r < .5 ? 1 : 0; b.lx = r < .5 ? 1 : 0; b.sq += -.06 * sin(PI * seg(r, .12, .5)); b.shut = r > .56 && r < .74 ? r < .6 || r > .7 ? 1 : 2 : 0; }
      if (p.n === 2) { b.z += hop(r, .1, .24, 6) + hop(r, .38, .24, 6); b.dx = r > .1 && r < .36 ? -2 : r > .38 && r < .64 ? 2 : 0; b.sq += thud(r, .34, .1) + thud(r, .62, .1); }
      if (p.n === 3) { b.sq += r < .14 ? -.14 * sin(PI * r / .14) : 0; b.z += hop(r, .14, .36, 15); b.sq += thud(r, .5, .2); b.wink = r > .54 && r < .86 ? 1 : 0; }
      if (p.n === 4) { b.big = r < .95 ? 2 : 0; b.sq += r < .12 ? -.2 * sin(PI * r / .12) : 0; b.z += hop(r, .12, .38, p.calm ? 10 : 25) + hop(r, .66, .36, p.calm ? 5 : 14); b.sq += thud(r, .5, .24) + thud(r, 1.02, .16); }
      if (p.n === 5) { b.big = r < 1.1 ? 2 : 0; b.sq += r < .34 ? .12 * seg(r, 0, .06) : r < .46 ? -.24 * seg(r, .34, .46) : 0; if (!p.calm && r < .34) b.dx = floor(r * 30) & 1; b.z += hop(r, .46, .34, p.calm ? 10 : 29) + hop(r, .84, .18, 6); b.sq += thud(r, .8, .26) + thud(r, 1.02, .12); }
    }
    const c = T - p.grab; if (o.grab && c > 0) { b.sq += c < .08 ? -.14 * seg(c, 0, .08) : 0; b.z += hop(c, .08, .2, p.calm ? 5 : 11); b.sq += thud(c, .28, .22); for (let i = 0; i < 4; i++) b.sq += thud(c, .74 + i * .06, .045); if (c > .3 && c < .86) b.ly = -2; else if (c > .1 && c <= .3) b.ly = 1; }
    return b;
  }
  const puff = (x, y, a, n, c) => { if (a <= 0 || a > .42) return; for (let i = 0; i < n; i++) { const u = (i + .5) / n * 2 - 1, v = 15 + hs(i, n) * 18, X = x + u * (4 + a * 44), Y = y - v * a * 1.5 + 86 * a * a; if (Y < y + 2) RC(X, Y, i % 3 ? 1 : 2, i % 3 ? 1 : 2, c); } };
  const SHADOW = [[13, 19, 22, 21, 17, 10], [10, 15, 17, 14, 8], [7, 11, 12, 8], [5, 8, 6]], shadow = (x, y, n, c) => { const L = SHADOW[min(3, n)]; L.forEach((w, i) => RC(x - w, y - (L.length >> 1) + i, w * 2, 1, c)); }, flat = (x, y, w, c) => { RC(x - w + 2, y - 1, w * 2 - 4, 1, c); RC(x - w, y, w * 2, 1, c); RC(x - w + 3, y + 1, w * 2 - 6, 1, c); };

  function draw(t, st) {
    const { p, T } = st, V = K.V, Q = tone(); K.bae = Q.bae ? { c: Q.bae, d: Q.baeEdge } : null; const W = YUT.spots(V), b = body(p, T, t, st), d = K.pen(V, { s: Q.snow }), py = st.low ? LOW : 247; YUT.show('yard', t, '', { calm: st.calm }); d.snow(st.calm ? t * .4 : t, 's', { no: (x, y) => st.title > 0 && y > 11 && y < 94 && x > 5 && x < 149 || st.prompt && y > py - 4 && y < py + 13 && x > 32 && x < 122 });
    const z = round(b.z), x = MX + b.dx;
    shadow(MX + 2, MY, floor(z / 7), Q.shadow);
    if (p) p.st.forEach((s, i) => { const c = T - p.grab, away = st.grab && c > .3; if (away) return; if (T >= s.at) { if (i < 3 || T > p.fell) flat(round(s.x) + 1, round(s.y) + 3, 12, Q.shade); else flat(s.bx + 2, s.by, 6, Q.shade); } else if (T > s.at - .5) flat(round(s.bx || s.x), round(s.by || s.y) + 1, 4 + round(6 * (1 - (s.at - T) / .5)), Q.shade); });
    const hat = d.me(x, MY - z, { pz: abs(b.sq - 1) < .03 ? 1 : max(.62, b.sq), up: b.br, leg: legOf(z), shut: b.shut, lx: 2 + b.lx, ly: b.ly, big: b.big, sq: b.wink ? 2 : 0, gourd: 0 }), gift = st.gift, lift = p && p.n > 3 && T > p.end ? round(hop(T - p.end, .3, .34, 7)) : 0, gy = hat - 5 - lift; if (!gift) d.gourd(x - 12, gy);
    const pose = (i, on) => { const q = HEAD[i]; if (on) K.gar(x + q.x, gy + q.y, q.L, q.s, q.b); return [x + q.x, gy + q.y]; };
    if (gift) d.art(x - 16, hat - 23 - (st.untie ? round(hop(st.untie, .16, .34, 16)) : 0), BUNDLE.rows, { pal: BUNDLE.pal });
    else if (!p) for (let i = 0; i < 4; i++) pose(i, 1);
    else {
      puff(p.puffs[0][0], p.puffs[0][1], T - p.puffs[0][2], p.puffs[0][3], Q.puff);
      for (let i = 0; i < 4; i++) {
        const s = p.st[i], q = HEAD[i], c = T - p.grab - .3 - i * .03, dur = .44 + i * .03;
        if (T < s.go) { pose(i, 1); continue; }
        if (st.grab && c > 0) {
          const u = c / dur; if (u >= 1) { pose(i, 1); continue; } const [hx, hy] = pose(i, 0); stick(lerp(s.x, hx, u), lerp(s.y, hy, u) - 4 * (56 + i * 7) * u * (1 - u), lerp(s.ang, Math.atan(q.s) + PI, u), lerp(s.roll, q.b ? 0 : PI, u) + PI * 2 * u); continue;
        }
        if (T < s.at) { const u = (T - s.go) / (s.at - s.go), hx = MX + q.x, hy = (s.hy = s.hy || crown(p, s.go)) + q.y, tx = s.bx || s.x, ty = s.by ? s.by - 13 : s.y, a1 = s.by ? PI / 2 : s.ang, a0 = Math.atan(q.s), v = u ** .85, w = max(0, (u - .12) / .88); stick(lerp(hx, tx, u ** .7), lerp(hy, ty, u) - 4 * s.hi * v * (1 - v), lerp(a0 - s.spin, a1, u), lerp((q.b ? 0 : PI) - s.turn, s.by ? PI / 2 : s.roll, w), LEN - 6 * abs(sin(u * PI * 3)) * (u < .9 ? 1 : 0)); continue; }
        if (s.by && T < p.fell) {
          const c2 = T - s.at, k = c2 / s.wob, fall = seg(T, p.fell - .17, p.fell), A = p.calm ? 0 : .05 + .3 * k * k, th = (T < p.fell - .17 ? A * sin(c2 / s.wob * PI * 6.5) : lerp(A * sin(PI * 6.5), PI / 2 - .1, fall * fall)); if (fall < .72) upright(s.bx, s.by - (c2 < .1 ? round(2 * sin(PI * c2 / .1)) : 0), th); else stick(s.x, s.y - 2, s.ang, s.roll + PI * .4 * (1 - fall)); continue;
        }
        const e = T - (s.by ? p.fell : s.at), r = T - p.end, jolt = p.n > 3 && r > .4 ? hop(r, p.n > 4 ? .8 : .5, .16, p.calm ? 0 : 5) : p.n === 3 ? hop(r, .5, .12, p.calm ? 0 : 2) : 0, y = s.y - hop(e, 0, .15, 6) - hop(e, .15, .09, 2) - jolt; K.gar(round(s.x), round(y), LEN, s.s, p.face[i]);
      }
      p.puffs.slice(1).forEach(q => puff(q[0], q[1], T - q[2], q[3], Q.puff)); if (p.n > 2 && !p.calm) puff(MX, MY, T - p.end - (p.n > 4 ? .8 : .5), 12, Q.puff); if (st.grab) puff(MX, MY, T - p.grab - .28, 10, Q.puff);
    }
    if (gift) { K.say('2027 새해 윷점', 10, Q.head, 77, W.head); K.say('먹콩이가 이고 왔다', 12, Q.sub, 77, 18); K.brushTitle(['친구가', '뽑은 괘'], { y: 35 }).forEach(l => l.put(0, 1, Q.title)); }
    else if (st.title > 0) K.melt(() => { K.brush('새해 윷점', Q.title, 8, 31, { big: 1, zx: .69, gap: 3, ph: 1 }); K.say('어둑시니 먹콩이의', 12, Q.sub, 77, 15); K.say('세 번 던져 한 해를 본다', 12, Q.sub, 77, 78); }, 1 - st.title);
    if (st.head > 0) K.melt(() => K.say('2027 새해 윷점', 10, Q.head, 77, W.head), 1 - st.head);
    if (!p && st.old) word(st.old, 1, Q.title); if (p) { if (st.old && T < .25) K.melt(() => word(st.old, 1, Q.title), T / .22); if (T > p.word) word(p.n, st.calm ? 1 : seg(T, p.word, p.word + .2), Q.title); }
    YUT.marks(st.marks || [], p && T > p.mark ? { n: p.n, t: T - p.mark } : null, Q.mark, W.marks);
    if (st.prompt) K.say(st.prompt, 12, st.dim ? Q.dim : Q.prompt, 77, py);
  }
  const word = (n, k, c) => K.brushPlan(NAME[n], 61, 48, { big: 1, zx: .72, ph: 1 }).put(0, k, c);
  YUT.yard = { plan, draw, tone, NAME, MX, MY, eyes: [[MX - 8, MY - 18], [MX + 8, MY - 18]] };
})();
