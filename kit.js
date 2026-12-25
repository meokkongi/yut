(() => {
  const { floor, round, sin, cos, abs, min, max, sqrt, PI } = Math;
  const SW = 154, SH = 274, YUT = window.YUT = window.YUT || {}, K = YUT.K = {};
  const C = { 0: '#0b0d15', 1: '#14203f', 2: '#22356b', 9: '#f6f4ea', c: '#fdeacb', d: '#eebd8e', e: '#c48a58', f: '#74433f', r: '#cf3329', q: '#7d1a2a', y: '#d9c79c' };
  const rgb = h => { const n = parseInt(h.replace('#', ''), 16); return [n >> 16, n >> 8 & 255, n & 255]; };

  let g = null, V = null;
  const mkc = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const view = (W = SW, H = SH) => { const ox = floor((W - SW) / 2), oy = floor((H - SH) * .46); return { W, H, ox, oy, x0: -ox, x1: W - ox, y0: -oy, y1: H - oy, id: W + 'x' + H }; };
  const use = (ctx, v) => { g = K.g = ctx; V = K.V = v; g.imageSmoothingEnabled = false; g.setTransform(1, 0, 0, 1, v.ox, v.oy); };
  const into = (c, v, f) => { const a = g, b = V; use(c.getContext('2d'), v); try { f(); } finally { if (a) { g = K.g = a; V = K.V = b; } } return c; };
  const RC = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(round(x), round(y), w, h); };
  const paste = c => g.drawImage(c, V.x0, V.y0);
  const cl = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a) * k, mod = (a, n) => (a % n + n) % n;
  const hs = (x, y = 0) => { let h = (x | 0) * 374761393 + (y | 0) * 668265263 | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };

  const seen = new Map();
  function rowsOf(A) {
    const s = Array.isArray(A) ? A.join('\n') : A; let r = seen.get(s); if (r) return r;
    const L = s.split('\n').map(q => q.trim()).filter(q => q), w = L[0].length, runs = [];
    L.forEach((q, y) => { if (q.length !== w) throw new Error(`글자 배열 ${y + 1}째 줄의 길이가 ${q.length}이다(첫 줄은 ${w}): ${q}`); for (let x = 0; x < w;) { let n = 1; while (q[x + n] === q[x]) n++; if (q[x] !== '.') runs.push([x, y, n, q[x]]); x += n; } });
    r = { w, h: L.length, runs, L }; if (seen.size > 400) seen.clear(); seen.set(s, r); return r;
  }
  const hexOf = {}, hex = h => hexOf[h] || (hexOf[h] = h[0] === '#' ? h : '#' + h);

  const STAND = { eyes: [[8, 7], [24, 7]], grow: 14, feet: 2, hat: [8, -5], rows: `
    ............KKKKKKKKKKKKKKKK............
    .........KKKKKKKKKKKKKKKKKKKKKK.........
    .......KKKKKKKKKKKKKKKKKKKKKKKKKK.......
    .....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.....
    ....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK....
    ...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...
    ..KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..
    ..KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..
    .KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.
    .KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.
    .KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.
    .KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK
    jKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj
    jKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj
    .jKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj.
    .jKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj.
    ..jjKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKjj..
    ...jjKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKjj...
    .....jjjKKKKKKKKKKKKKKKKKKKKKKKKjjj.....
    ........jjjjKKKKKKKKKKKKKKKKjjjj........
    ...........KKKKKK.......KKKKKK..........
    ...........KKKKKK.......KKKKKK..........` };
  const GOURD = `
    ........hhheee.........
    .....hhhhheeeeeee......
    ...hhhhhheeeeeeeeee.ex.
    ..hhhhheeeeeeeeeeeeex..
    ..xxxxxxxxxxxxxxxxxxx..`;
  const SKIN = { K: '#0b0d15', j: '#2b2145', 9: '#f6f4ea', h: '#f6cf9c', e: '#c48a58', x: '#74433f' };

  const KID = { pal: { N: '#2f4a9a', n: '#1f2c66', v: '#4f6cc0', f: '#f6ead0', F: '#d9b48f', s: '#f6c79a', t: '#d98a6a', R: '#d8402f', r: '#9b2038', O: '#f07a4a', b: '#e9dcc0', B: '#74433f', K: '#1a1426' }, rows: `
    ....vvNN...
    ..vvNNNNNn.
    .vNNNNNNNnn
    .NNNNNNNNnn
    .fffffffFFF
    .ffsssssfF.
    ..ssKssKs..
    ..ssKssKs..
    ..sssssst..
    ...sssst...
    ..ORRRRrr..
    .vRRRRRrrn.
    .NNNNNNnnn.
    .NNNNNNnnn.
    ..NNNNNnn..
    ...bb.bb...
    ...BB.BB...` };
  const DOG = { pal: { o: '#d98f4a', y: '#f2b76c', d: '#9a5238', w: '#fbe6c2', K: '#1a1426' }, rows: `
    .o...o.....
    .oo.oo.....
    .yyoooo....
    yyKooKoo...
    ywwwoooo..y
    .Kwwooo..yo
    ..wwoooo.oo
    ..wwooooood
    ..yooooood.
    ..yoooood..
    ..yo..od...
    ..ww..dd...` };

  const paper = v => ({ ...v, d: new Uint8Array(v.W * v.H), hex: [''], ix: new Map() });
  const lay = l => { const P = l.hex.map(h => h ? rgb(h) : [0, 0, 0]), c = mkc(l.W, l.H), q = c.getContext('2d'), im = q.createImageData(l.W, l.H), d = im.data; for (let i = 0; i < l.d.length; i++) if (l.d[i]) { const p = P[l.d[i]]; d[i * 4] = p[0]; d[i * 4 + 1] = p[1]; d[i * 4 + 2] = p[2]; d[i * 4 + 3] = 255; } q.putImageData(im, 0, 0); return c; };
  function pen(v, pal, l) {
    const put = l ? (x, y, w, h, c) => { let n = l.ix.get(c); if (!n) { n = l.hex.length; if (n > 255) throw new Error('색이 너무 많다'); l.hex.push(c); l.ix.set(c, n); } x = round(x) + l.ox; y = round(y) + l.oy; const a = max(0, x), e = min(l.W, x + w); if (e > a) for (let j = max(0, y); j < min(l.H, y + h); j++) l.d.fill(n, j * l.W + a, j * l.W + e); } : (x, y, w, h, c) => { const a = max(v.x0, round(x)), e = min(v.x1, round(x) + w); if (e > a) RC(a, y, e - a, h, c); };
    const col = (c, p) => { const h = p && p[c] || pal[c]; if (!h) throw new Error(`색표에 '${c}'가 없다`); return hex(h); };
    const d = { V: v, x0: v.x0, x1: v.x1, y0: v.y0, y1: v.y1, col,
      fill(c) { put(v.x0, v.y0, v.W, v.H, col(c)); },
      box(x, y, w, h, c) { put(x, y, w, h, col(c)); },
      runs(L, c, o = {}) { const h = col(c); for (const [y, x, w = 1] of L) { let a = x, e = x + w; if (o.edge !== 0) { if (x === 0) a -= w; if (x + w === SW) e += w; } put(a, y, e - a, 1, h); } },
      below(L, bot, c, o = {}) { if (typeof bot === 'string') { o = c || {}; c = bot; bot = v.y1; } const h = col(c), B = bot == null || bot >= SH ? v.y1 : bot; edges(L, o, (x, w, y) => { if (B > y) put(x, y, w, B - y, h); }); },
      above(L, top, c, o = {}) { if (typeof top === 'string') { o = c || {}; c = top; top = v.y0; } const h = col(c), T = top == null || top <= 0 ? v.y0 : top; edges(L, o, (x, w, y) => { if (y > T) put(x, T, w, y - T, h); }); },
      art(x, y, A, o = {}) { const R = rowsOf(A.rows || A), p = A.pal || o.pal ? { ...A.pal, ...o.pal } : null; for (const [i, j, n, q] of R.runs) { if (o.only && !o.only.includes(q)) continue; const Y = y + j + (j < (o.nod || 0) ? 1 : 0); if (o.till != null && Y >= o.till) continue; put(x + (o.flip ? R.w - i - n : i), Y, n, 1, col(o.swap && o.swap[q] || q, p)); } return R; },
      stamp(L, S, o) { for (const [x, y, n = 0] of L) d.art(x, y, Array.isArray(S) ? S[n] : S, o); },
      stars(L, c) { const h = col(c), B = YUT.busy ? YUT.busy(v) : []; for (const [y, x, w = 1] of L) if (!B.some(([a, b, m, n]) => x + w > a - 2 && x < a + m + 2 && y > b - 3 && y < b + n + 2)) put(x, y, w, 1, h); },
      me: (x, y, o) => me(put, x, y, o || {}), gourd: (x, y, o = {}) => { d.art(x, y, GOURD, { ...o, pal: { ...SKIN, ...o.pal } }); return y; },
      snow(t, c, o = {}) { const h = col(c), B = YUT.busy ? YUT.busy(v) : [], fall = o.fall == null ? 8 : o.fall, wind = o.wind == null ? -1.6 : o.wind; for (const [X, Y, s = 1] of o.list || FLAKES) for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const k = s > 1 ? 1.25 : .7 + (X % 5) * .1, x = floor(mod(X + wind * k * t, SW)) + a * SW, y = floor(mod(Y + fall * k * t, SH)) + b * SH; if (x < v.x0 || x >= v.x1 || y < v.y0 || y >= v.y1 || B.some(q => x > q[0] - 3 && x < q[0] + q[2] + 2 && y > q[1] - 3 && y < q[1] + q[3] + 2) || o.no && o.no(x, y)) continue; put(x, y, s, s, h); } }
    }; return d;
  }
  const edges = (L, o, f) => { const n = L.reduce((a, q) => a + q[0], 0); if (n !== SW) throw new Error(`경계의 너비를 다 더하면 ${SW}여야 하는데 ${n}이다`); let x = 0; for (const [w, y] of L) { f(x, w, y); x += w; } let a = 0; for (const [w, y] of o.l || L) { a += w; f(-a, w, y); } a = SW; for (const [w, y] of o.r || [...L].reverse()) { f(a, w, y); a += w; } };
  const FLAKES = [[12, 9], [47, 4], [88, 14, 2], [131, 7], [149, 22], [29, 27], [70, 31], [107, 25], [5, 44, 2], [58, 49], [96, 43], [140, 51], [22, 63], [81, 60], [119, 68], [150, 77, 2], [39, 82], [66, 90], [102, 87], [10, 98], [133, 101], [53, 112], [85, 117, 2], [27, 124], [146, 128], [112, 133], [6, 143], [72, 147], [44, 158], [98, 161], [136, 166], [18, 175, 2], [61, 182], [122, 187], [87, 194], [35, 203], [148, 207], [9, 216], [75, 221], [107, 228, 2], [50, 236], [130, 243], [25, 249], [91, 257], [143, 264], [63, 269]];

  function me(put, x, y, o) {
    const P = o.pose || STAND, R = rowsOf(P.rows), n = R.h, up = o.up || 0, feet = P.feet || 0, leg = o.leg == null ? feet : o.leg, bn = n - feet, col = { ...SKIN, ...(o.rim ? { j: hex(o.rim) } : {}), ...o.pal }, z = o.pz || 1, h = z === 1 ? bn + up : max(12, round(bn * z)) + up, wz = 1 + (1 - z) * .55, half = R.w / 2, X0 = round(x - half), top = y - leg - h, grow = P.grow == null ? bn >> 1 : P.grow;
    const src = j => z === 1 ? (j < grow ? j : j < grow + up ? grow : j - up) : min(bn - 1, floor((j + .5) * bn / h)), by = R.byRow || (R.byRow = R.L.map((_, j) => R.runs.filter(q => q[1] === j))), fx = (i, w) => o.flip ? R.w - i - w : i;
    for (let j = 0; j < h; j++) { const row = by[src(j)]; if (wz === 1) { for (const [i, , w, q] of row) put(X0 + fx(i, w), top + j, w, 1, hex(col[q])); continue; }
      const a = min(...row.map(q => fx(q[0], q[2]))), e = max(...row.map(q => fx(q[0], q[2]) + q[2])), l = round(half + (a - half) * wz), r = round(half + (e - half) * wz); put(X0 + l, top + j, r - l, 1, hex(col.K)); for (const [i, , w, q] of row) if (q !== 'K') put(X0 + (fx(i, w) < half ? l : r - w), top + j, w, 1, hex(col[q])); }
    for (let j = 0; j < leg; j++) for (const [i, , w, q] of by[min(n - 1, bn + min(j, feet - 1))]) put(X0 + round(half + (fx(i, w) - half) * wz), y - leg + j, w, 1, hex(col[q]));
    const at = r => z === 1 ? r + (r >= grow ? up : 0) : round(r * h / bn);
    for (const c in o.glow || {}) for (const [r, i, w] of o.glow[c]) put(X0 + fx(i, w), top + at(r), w, 1, hex(SKIN[c] || c));
    const s = o.shut || 0, B = o.big ? 1 : 0, eye = hex(col[9]); (P.eyes || []).forEach(([i, r], k) => {
      const q = (o.sq || 0) & 1 << (o.flip ? 1 - k : k), ex = X0 + round(half + (fx(i, 4) + 2 - half) * wz) - 2 + (o.lx || 0), ey = top + at(r) + (o.ly || 0);
      if (s > 1) put(ex, ey + 4, 4, 1, eye); else if (q) put(ex - 1, ey + 3, 6, 2, eye); else if (s) put(ex, ey + 2, 4, 3, eye); else if (B) { put(ex, ey - 1, 4, 8, eye); put(ex - 1, ey, 6, 6, eye); } else { put(ex + 1, ey, 2, 6, eye); put(ex, ey + 1, 4, 4, eye); }
    });
    if (o.gourd === 0 || !P.hat) return top; const G = rowsOf(GOURD), gx = X0 + fx(P.hat[0], G.w), gy = top + P.hat[1]; for (const [i, j, w, q] of G.runs) put(gx + (o.flip ? G.w - i - w : i), gy + j, w, 1, hex(col[q])); return gy;
  }
  function life(t, seed = 0, poke = 99, slow = 2.9) {
    if (poke < .32) return { up: 0, shut: poke < .05 || poke > .26 ? 1 : 2 }; const m = poke !== 99 || arguments.length > 2 ? K.mood : null; if (m && m.luck === 'good' && m.t < .64) return { up: round(2 * abs(sin(m.t / .32 * PI))), shut: 0 }; if (m && m.luck === 'care' && m.t < 1.5) return { up: 0, shut: 1 }; const up = round((1 - cos(t / slow * PI * 2)) / 2), T = 3.7, k = floor(t / T), a = k * T + 1.1 + hs(k, 700 + seed) * 2.1, two = hs(k, 800 + seed) > .72 ? .26 : 0; let shut = 0;
    for (const s of two ? [a, a + two] : [a]) { const q = t - s; if (q >= 0 && q < .17) shut = q < .04 || q > .12 ? 1 : 2; } return { up, shut };
  }
  function gar(x, y, L, s, belly, up = 0, T = 5) {
    const h = (T - 1) / 2, P = (i, j, c) => up ? RC(x + j, y + i, 1, 1, c) : RC(x + i, y + j, 1, 1, c), A = belly ? (K.bae || C).c : C.e, B = belly ? (K.bae || C).d : C.f, off = i => round(-i * s), e = floor(L / 2);
    for (let i = -e; i <= e; i++) for (let j = -h; j <= h; j++) { if (abs(j) > h - 1 && abs(i) === e) continue; P(i, j + off(i), j > h - 1 ? B : A); }
    if (belly && T > 3) for (const q of L > 14 ? [-.6, 0, .6] : [0]) { const i = round(e * q), o = off(i); for (const [a, b] of [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]]) P(i + a, o + b, C.f); }
  }

  const FONT = { 10: 'Galmuri9', 12: 'Galmuri11' }, ready = { 10: 0, 12: 0 }, texts = new Map(), baked = {};
  const bakedOf = z => { if (baked[z]) return baked[z]; const m = baked[z] = new Map(), G = (YUT.GLYPH || {})[z]; if (G) { const b = atob(G.b), cs = [...G.c]; cs.forEach((c, i) => m.set(c, { w: parseInt(G.w[i], 36), at: i * 32, b })); } return m; };
  function text(s, size, col, raw) {
    const m0 = bakedOf(size), cs = [...s], dot = !raw && cs.every(c => m0.has(c)); if (!dot && !raw && !ready[size]) { fonts(); return null; }
    const k = s + '|' + size + col + (dot ? 'd' : ready[size]), old = texts.get(k); if (old) return old; if (texts.size > 160) texts.clear(); const p = rgb(col);
    if (dot) { const w = cs.reduce((a, c) => a + m0.get(c).w, 0), c = mkc(w + 18, size + 8), q = c.getContext('2d'), im = q.createImageData(c.width, c.height), d = im.data; let X = 0; for (const h of cs) { const G = m0.get(h); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if (G.b.charCodeAt(G.at + y * 2 + (x >> 3)) >> (7 - (x & 7)) & 1 && y + 2 < c.height) { const n = ((y + 2) * c.width + X + x) * 4; d[n] = p[0]; d[n + 1] = p[1]; d[n + 2] = p[2]; d[n + 3] = 255; } X += G.w; } q.putImageData(im, 0, 0); const o = { c, w }; texts.set(k, o); return o; }
    const ok = ready[size] === 1, c = mkc(s.length * size + 8, size + 8), q = c.getContext('2d', { willReadFrequently: true }); q.font = size + 'px ' + FONT[size] + ',"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif'; q.textBaseline = 'top'; q.fillStyle = col; q.fillText(s, 2, 3); const w = Math.ceil(q.measureText(s).width);
    const m = q.getImageData(0, 0, c.width, c.height), d = m.data; for (let i = 3; i < d.length; i += 4) { const on = d[i] > (ok ? 170 : 105); d[i] = on ? 255 : 0; if (on) { d[i - 3] = p[0]; d[i - 2] = p[1]; d[i - 1] = p[2]; } } q.putImageData(m, 0, 0);
    const o = { c, w }; texts.set(k, o); return o;
  }
  const say = (s, size, col, x, y, al = .5) => { const t = text(s, size, col); if (!t) return 0; g.drawImage(t.c, round(x - t.w * al) - 2, round(y) - 3); return t.w; };
  let calling = null; const fonts = (wait = 2600) => calling = calling || Promise.all([10, 12].map(z => new Promise(done => { const T = setTimeout(() => { if (!ready[z]) ready[z] = 2; done(); }, wait), end = v => { clearTimeout(T); ready[z] = v; done(); }; try { document.fonts.load(z + 'px ' + FONT[z], '윷').then(a => end(a.length ? 1 : 2), () => end(2)); } catch (e) { end(2); } })));

  let tmp = null; const melt = (f, k) => { if (k <= 0) { f(); return; } if (k >= 1) return; if (!tmp || tmp.width !== V.W || tmp.height !== V.H) tmp = mkc(V.W, V.H); const v = V, w = max(1, round((1 - k) * v.W)), q = tmp.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, v.W, v.H); into(tmp, v, f); g.drawImage(tmp, 0, 0, w, v.H, v.x0, v.y0, w, v.H); };
  const veil = (k, fx, fy, col = C[0], flat) => {
    if (k >= 1) return; if (k <= 0) { RC(V.x0, V.y0, V.W, V.H, col); return; } if (flat) { g.save(); g.globalAlpha = 1 - floor(k * 5) / 5; RC(V.x0, V.y0, V.W, V.H, col); g.restore(); return; }
    const R = Math.hypot(max(fx - V.x0, V.x1 - fx), max(fy - V.y0, V.y1 - fy)), r = k * (R + 6); for (let y = V.y0; y < V.y1; y += 3) { const b = y + 1 - fy, w = r > abs(b) ? round(sqrt(r * r - b * b) / 2) * 2 : 0, h = min(3, V.y1 - y), a = cl(round(fx) - w, V.x0, V.x1), e = cl(round(fx) + w, V.x0, V.x1); if (a > V.x0) RC(V.x0, y, a - V.x0, h, col); if (e < V.x1) RC(e, y, V.x1 - e, h, col); }
  };

  Object.assign(K, { SW, SH, C, SKIN, STAND, GOURD, FLAKES, KID, DOG, rgb, mkc, view, use, into, RC, cl, lerp, mod, hs, pen, paper, lay, rowsOf, paste, life, gar, text, say, fonts, ready, melt, veil });

  YUT.BASE = 'dragon';
  YUT.scenes = {}; YUT.scene = (name, o) => { YUT.scenes[name] = o; };
  const backs = {}, wipe = o => { for (const k in o) delete o[k]; };
  YUT.forget = () => { wipe(backs); texts.clear(); tmp = null; for (const k in YUT.scenes) if (YUT.scenes[k].forget) YUT.scenes[k].forget(); };
  const palOf = (s, vary) => (typeof s.pal === 'function' ? s.pal(vary) : s.pal) || {};
  YUT.show = (name, t, vary = '', o = {}) => {
    if (o.lift) { const v = V, n = o.lift; use(g, { ...v, oy: v.oy - n, y0: v.y0 + n, y1: v.y1 + n, lift: n, id: v.id + '^' + n }); try { YUT.show(name, t, vary, { ...o, lift: 0 }); } finally { use(g, v); } return; }
    if (!YUT.scenes[name]) name = YUT.BASE; const s = YUT.scenes[name], key = V.id + '|' + name + '|' + vary, n = s.frames || 1, pal = palOf(s, vary); let b = backs[key]; if (!b) { const ks = Object.keys(backs); if (ks.length > 3) delete backs[ks[0]]; b = backs[key] = []; }
    const i = n > 1 && !o.calm && s.frame ? cl(s.frame(t) | 0, 0, n - 1) : 0; if (!b[i]) { const l = paper(V); s.back(pen(V, pal, l), V, vary, i); b[i] = lay(l); }
    paste(b[i]); if (s.live) { g.save(); K.mood = o.mood || null; s.live(pen(V, pal), t, V, vary, { calm: !!o.calm, poke: o.poke == null ? 99 : o.poke, still: !!o.still }); K.mood = null; g.restore(); }
  };
})();
