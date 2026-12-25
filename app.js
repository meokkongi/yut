(() => {
  const { K, yard, sound } = YUT, { C, cl } = K, { floor, round, ceil, min, max, abs, sin, PI } = Math, $ = id => document.getElementById(id);
  const TEXT = window.YUT_TEXT || { 331: { name: ['물고기가 변해', '용이 되다'], say: ['어제까지는 분명히', '지느러미였는데.'], luck: 'good', year: '묵힌 실력이 크게 솟아나요', scene: 'dragon', vary: 'carp' } }, BASE = YUT.BASE;
  const spots = YUT.spots, inkOf = YUT.ink, L = YUT.times;
  const still = matchMedia('(prefers-reduced-motion: reduce)'), stage = $('stage'), view = $('view'), say = $('say'), go = $('go'), pic = $('pic'), again = $('again'), mute = $('mute'), pane = $('pane'), back = $('back'), opened = () => pane.hasAttribute('open');
  let calm = YUT.calm = still.matches; still.addEventListener && still.addEventListener('change', e => calm = YUT.calm = e.matches);

  let V = null, buf = null, Z = 1, soft = 0, dpr = 1, box = null, lastW = 0;
  function fit() {
    const r = stage.getBoundingClientRect(); dpr = window.devicePixelRatio || 1; const dw = round(r.width * dpr), dh = round(r.height * dpr); if (dw < 40 || dh < 40) return;
    const f = min(dw / K.SW, dh / K.SH); let z = floor(f + .001), s = 0;
    if (lastW === dw + '/' + dpr && !soft && Z <= f && f / Z < 1.2) z = Z;
    if (z < 1 || (z / dpr < 1.3 && f / z > 1.08) || (dpr >= 2 && f / z > 1.22)) { z = f; s = 1; }
    lastW = dw + '/' + dpr; Z = z; soft = s; const wide = dw > dh; let H = min(400, s ? max(K.SH, round(dh / z)) : max(K.SH, ceil(dh / z))), W = min(wide ? max(K.SW, round(H * .6)) : 235, s ? max(K.SW, round(dw / z)) : max(K.SW, ceil(dw / z)));
    if (!V || V.W !== W || V.H !== H) { V = K.view(W, H); buf = K.mkc(W, H); YUT.forget(); }
    const k = s ? ceil(z) : 1; if (view.width !== W * k || view.height !== H * k) { view.width = W * k; view.height = H * k; } for (const e of [view, $('img'), $('note')]) e.style.imageRendering = s ? 'auto' : 'pixelated';
    const mid = (d, n, off, safe) => { const c = floor((d - n * z) / 2); return (c < 0 ? min(max(c, ceil(-off * z)), floor(d - (off + safe) * z)) : c) / dpr; }, cw = W * z / dpr, ch = H * z / dpr, left = mid(dw, W, -V.x0, K.SW), top = mid(dh, H, -V.y0, K.SH);
     box = { left, top, u: z / dpr, cw, ch }; for (const e of [view, pane]) Object.assign(e.style, { left: left + 'px', top: top + 'px', width: cw + 'px', height: ch + 'px' });
    const by = spots(V).btn - 3, bh = min(21, V.y1 - by - 1); place(pic, 5, by, 71, bh); place(again, 78, by, 71, bh); place(mute, V.x1 - 25, V.y0, 25, 22); Object.assign(back.style, { left: -V.x0 * box.u + 'px', top: (by - V.y0) * box.u + 'px', width: K.SW * box.u + 'px', height: bh * box.u + 'px' });
  }
  const place = (e, x, y, w, h) => Object.assign(e.style, { left: box.left + (x - V.x0) * box.u + 'px', top: box.top + (y - V.y0) * box.u + 'px', width: w * box.u + 'px', height: h * box.u + 'px' });

  let mode = 'open', t = 0, title = 1, head = 0, p = null, T = 0, rate = 1, got = [], old = 0, evs = [], queued = 0, hold = 0, from = 1, idle = 0, poke = 99, lastPress = -9, clock = 0, fresh = 9, touched = -9, armed = 0;
  let F = 0, key = '', name = '', vary = '', plans = null, sheet = null, wrote = 0, rung = 0, loaded = 0;
  const tell = s => { if (say.textContent !== s) say.textContent = s; };
  const reset = () => { mode = 'open'; title = 1; head = 0; p = null; T = 0; got = []; old = 0; queued = 0; rate = 1; idle = 0; from = 1; armed = 0; tell(''); buttons(); };
  const buttons = () => { const on = mode === 'tell' && armed > 0; for (const b of [pic, again]) if (b.hidden === on) b.hidden = !on; go.hidden = false; go.setAttribute('aria-label', mode === 'open' || mode === 'throw' ? (got.length ? '눌러서 다시 던진다' : '눌러서 던진다') : '점괘 장면'); };

  const flip = () => { try { return crypto.getRandomValues(new Uint8Array(1))[0] & 1; } catch (e) { return Math.random() < .5 ? 1 : 0; } }, num = n => min(4, n);
  function toss() {
    const face = [flip(), flip(), flip(), flip()], sum = () => face.reduce((a, b) => a + b, 0) || 5; if (got.length === 2) { const k = got.map(num).join(''); if (!TEXT[k + num(sum())] && Object.keys(TEXT).length > 9) face[3] ^= 1; }
    old = got[got.length - 1] || 0; p = yard.plan(face, got.length, calm); evs = p.ev.slice(); if (got.length < 2) evs.push(...p.grabEv); T = 0; rate = 1; mode = 'throw'; idle = 0; queued = 0; if (got.length === 2) want(got.map(num).join('') + num(p.n));
  }
  function settle() { got.push(p.n); p = null; old = got[got.length - 1]; mode = 'open'; idle = 0; from = 1; buttons(); if (queued) { queued = 0; toss(); } }

  const sceneOf = k => TEXT[k] || TEXT[331] || Object.values(TEXT)[0];
  const asked = {}, parsed = document.readyState !== 'loading' ? Promise.resolve() : new Promise(ok => document.addEventListener('DOMContentLoaded', ok, { once: true }));
  const fetchScene = n => new Promise(ok => { const s = document.createElement('script'), done = () => { clearTimeout(T); ok(YUT.scenes[n] ? n : BASE); }, T = setTimeout(done, 5000); s.src = 'scenes/' + n + '.js'; s.onload = s.onerror = done; document.head.appendChild(s); });
  const load = n => YUT.scenes[n] ? Promise.resolve(n) : asked[n] = asked[n] || Promise.race([parsed.then(() => YUT.scenes[n] ? n : fetchScene(n)), new Promise(ok => setTimeout(() => ok(YUT.scenes[n] ? n : BASE), 7000))]);
  function want(k) { key = k; loaded = 0; plans = null; const want = sceneOf(k); load(want.scene).then(n => { if (key !== k) return; name = n; vary = n === want.scene ? want.vary : ''; loaded = 1; }); }
  function open(k, list, at = 0) { if (key !== k) want(k); got = list; mode = 'tell'; F = at; wrote = 0; rung = 0; sheet = null; plans = null; poke = 99; armed = 0; buttons(); }
  const whole = q => [q.name.join(' ') + '.', YUT.luck[q.luck] ? YUT.luck[q.luck] + '.' : '', q.year ? q.year + '.' : '', q.say.join(' ')].filter(Boolean).join(' ');

  YUT.picture = (k, o = {}) => { const v = o.V || K.view(o.W || K.SW, o.H || K.SH), z = o.z || 1, c = K.mkc(v.W, v.H); K.into(c, v, () => YUT.still(k, sceneOf(k), o.scene || name, o)); if (z === 1) return c; const b = K.mkc(v.W * z, v.H * z), g = b.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, b.width, b.height); return b; };
  YUT.load = load; YUT.step = dt => { tick(dt); draw(); }; YUT.text = TEXT; YUT.fit = () => ({ W: V.W, H: V.H, Z, soft, dpr }); YUT.where = () => ({ mode, T, F, got: got.slice(), end: p && p.end, ready: p && p.ready, key, name });

  function tick(dt) {
    clock += dt; t += dt; poke += dt; fresh += dt; if (hold) hold += dt;
    if (mode === 'open') { idle += dt; if (got.length || p) title = max(0, title - dt / .3); }
    if (mode === 'throw') {
      title = max(0, title - dt / .3); if (title < .5) head = min(1, head + dt / .3); T += dt * rate; while (evs.length && evs[0][0] <= T) { const e = evs.shift(); sound.play(...e.slice(1)); }
      if (T > p.word && !p.told) { p.told = 1; if (rate > 2) rate = 1; tell(['첫', '두', '세'][got.length] + ' 번째, ' + yard.NAME[p.n] + '.'); }
      if (got.length < 2 ? T >= p.ready : T >= p.end + 1.65) { if (got.length < 2) settle(); else { const all = [...got, p.n]; open(all.map(num).join(''), all); } }
    }
    if (mode === 'tell') {
      const before = F; if (F + dt >= L.eyes && !loaded) F = min(F + dt, L.eyes - .01); else F += dt; if (before < L.eyes && F >= L.eyes) { sound.play('bell'); t = 0; } const q = sceneOf(key);
      if (F > L.name && F < L.nameEnd) { const n = q.name.join('').replace(/ /g, '').length, i = floor((F - L.name) / (L.nameEnd - L.name) * n); if (i >= wrote) { wrote = i + 1; sound.play('ink'); } } if (!rung && F >= L.sign) { rung = F; sound.play('sign', q.luck); tell(whole(q)); } if (!armed && F >= L.live && clock - touched > .5) { armed = 1; buttons(); }
    }
  }
  function draw() {
    K.use(buf.getContext('2d'), V); const dark = mode === 'tell' && F < L.eyes, st = { p, T, grab: got.length < 2, hold, from, marks: got, title, head: mode === 'open' && !got.length && title >= 1 ? 0 : head, old, calm, poke, prompt: '' };
    st.low = got.length > 0 || mode === 'throw'; if (mode === 'throw' && T > p.end + .45) st.prompt = ['눌러서 한 번 더', '마지막으로 한 번', '옛 점괘를 펼쳐 본다'][got.length];
    if (mode === 'open') { st.prompt = title > .5 && !got.length ? '눌러서 던진다' : got.length === 1 ? '눌러서 한 번 더' : got.length === 2 ? '마지막으로 한 번' : ''; st.dim = idle > 5 && !calm && floor(idle * 1.6) % 4 === 0; }
    if (mode !== 'tell') { yard.draw(t, st); YUT.icon(yard.tone().icon, !sound.mute); if (fresh < .5) K.veil(fresh / .5, yard.MX, yard.eyes[0][1], C[0], calm); }
    else if (dark) {
      if (F < L.dark && last) { K.use(buf.getContext('2d'), V); yard.draw(t, last); } const k = 1 - F / L.dark; K.veil(k, yard.MX, yard.eyes[0][1], C[0], calm); if (F > L.dark * .7 && F < L.eyes - (loaded ? .07 : 0)) { const e = K.mod(F < L.eyes - .02 ? F : clock, 1.4), s = e > .64 && e < .82 ? (e < .68 || e > .78 ? 2 : 1) : 6; for (const [x, y0] of yard.eyes) { const y = y0 - (s >> 1); if (s < 3) K.RC(x - 2, y, 4, s, C[9]); else { K.RC(x - 1, y, 2, s, C[9]); K.RC(x - 2, y + 1, 4, s - 2, C[9]); } } }
    } else {
      const q = sceneOf(key), S = spots(V); if (!plans || !sheet || sheet.width !== V.W || sheet.height !== V.H) { plans = K.brushTitle(q.name, { y: S.name }); sheet = K.mkc(V.W, V.H); sheet.at = 0; }
      YUT.show(name, F - L.eyes, vary, { calm, poke, lift: S.lift, mood: rung && !calm ? { luck: q.luck, t: F - rung } : null }); YUT.letters(q, got, F, inkOf(name, vary), { btn: F > L.btn, down, plans, sheet }); const k = (F - L.eyes) / .8, f = (YUT.scenes[name].focus || [77, 130]); if (k < 1) K.veil(calm ? k : 1 - (1 - k) * (1 - k), f[0], f[1] - S.lift, C[0], calm); YUT.icon(inkOf(name, vary).icon, !sound.mute);
    }
    if (mode !== 'tell') last = { ...st, prompt: '' };
    const g = view.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(buf, 0, 0, view.width, view.height);
  }
  let last = null, down = '', prev = 0, dead = 0;
  function frame(now) { if (!dead) requestAnimationFrame(frame); const dt = (now - prev) / 1000; if (dt < .012) return; prev = now; if (!V || opened()) return; try { tick(min(.05, dt)); draw(); } catch (e) { if (!dead) { dead = 1; console.error(e); if (mode === 'tell' && name !== BASE) { name = BASE; vary = ''; dead = 0; return; } setTimeout(() => { dead = 0; reset(); requestAnimationFrame(frame); }, 400); } } }

  function press() {
    sound.wake(); const gap = clock - lastPress; if (gap < .28) return; lastPress = clock;
    if (mode === 'open') { from = hold ? .87 : 1; hold = 0; toss(); buttons(); return; }
    if (mode === 'throw') {
      if (T < p.word) { if (T > .3) rate = 3.2; return; }
      if (T < p.word + .35) return; if (got.length < 2) { queued = 1; rate = 2.4; if (T < p.grab) { evs = evs.filter(e => e[0] > p.grab); T = p.grab; } } else { const all = [...got, p.n]; open(all.map(num).join(''), all); } return;
    }
    if (mode === 'tell') { if (F < L.eyes - .1 && F > .3) { if (loaded) F = L.eyes - .01; } else if (F > L.eyes + .5 && F < L.btn) { F = L.btn; } else if (F > L.live) poke = 0; }
  }
  go.addEventListener('pointerdown', () => { if (mode === 'open') hold = .001; }); for (const e of ['pointerup', 'pointercancel', 'pointerleave']) go.addEventListener(e, () => setTimeout(() => { hold = 0; }, 30));
  go.addEventListener('pointerup', e => { if (e.isPrimary && !e.button) press(); }); go.addEventListener('click', press);
  for (const [b, n] of [[pic, 'pic'], [again, 'again']]) { b.addEventListener('pointerdown', () => { down = n; }); for (const e of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(e, () => { down = ''; }); }
  stage.addEventListener('pointerdown', e => { touched = clock; hand = e.pointerType; }, true);
  again.addEventListener('click', () => { if (mode !== 'tell' || !armed || performance.now() - shutAt < 450) return; sound.wake(); sound.play('press'); lastPress = clock; key = ''; if (location.hash) try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { } reset(); fresh = 0; go.focus({ preventScroll: true }); });
  const muteName = () => { mute.setAttribute('aria-label', sound.mute ? '소리 켜기' : '소리 끄기'); }; mute.addEventListener('click', () => { sound.wake(); sound.mute = !sound.mute; muteName(); if (!sound.mute) setTimeout(() => sound.play('press'), 40); }); muteName();

  let at = 0, menu = 0, openAt = -999, shutAt = -999, shot = '', hand = '', hint = 0, pushed = 0, skip = 0; const now = () => performance.now();
  pic.addEventListener('click', () => {
    if (mode !== 'tell' || !armed || now() - shutAt < 450) return; openAt = now(); sound.wake(); sound.play('press'); shoot(); note(); pane.classList.add('hint'); pane.showModal ? pane.showModal() : pane.setAttribute('open', ''); clearTimeout(hint); hint = setTimeout(reveal, 1900);
    try { history.pushState({ pic: 1 }, ''); pushed = 1; } catch (e) { }
  });
  const reveal = () => { clearTimeout(hint); if (pane.classList.contains('hint')) { pane.classList.remove('hint'); openAt = now(); } };
  function shoot() { shot = V.id; const z = max(1, round(1080 / V.W)), img = $('img'), q = sceneOf(key); img.src = YUT.picture(key, { V, z, list: got, scene: name, vary, calm, foot: 1 }).toDataURL('image/png'); img.alt = '어둑시니 먹콩이의 새해 윷점 ' + got.map(n => yard.NAME[n]).join(' ') + ': ' + whole(q); if (pane.classList.contains('hint')) note(); }
  function note() {
    const c = $('note'), k = soft ? ceil(Z) : 1, L = (hand ? hand === 'mouse' : matchMedia('(hover:hover) and (pointer:fine)').matches) ? ['오른쪽 단추를 눌러', '저장한다', '누르면 돌아간다'] : ['길게 눌러 저장하거나', '화면을 찍는다', '톡 누르면 돌아간다']; c.setAttribute('aria-label', L[0] + ' ' + L[1] + '. ' + L[2]);
    const b = K.into(K.mkc(V.W, V.H), V, () => { K.RC(V.x0, V.y0, V.W, V.H, C[0]); for (const x of [65, 85]) { K.RC(x + 1, 104, 2, 6, C[9]); K.RC(x, 105, 4, 4, C[9]); } K.say(L[0], 12, C.c, 77, 128); K.say(L[1], 12, C.c, 77, 143); K.say(L[2], 12, C.y, 77, 166); }); c.width = V.W * k; c.height = V.H * k; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(b, 0, 0, c.width, c.height);
  }
  const closed = () => { clearTimeout(hint); pane.classList.remove('hint'); prev = shutAt = now(); pic.focus({ preventScroll: true }); if (pushed) { pushed = 0; skip = 1; setTimeout(() => { skip = 0; }, 600); try { history.back(); } catch (e) { } } };
  const shut = () => { if (pane.close) pane.close(); else { pane.removeAttribute('open'); closed(); } }; pane.addEventListener('close', closed);
  addEventListener('popstate', () => { if (skip) { skip = 0; return; } pushed = 0; if (opened()) shut(); });
  pane.addEventListener('pointerdown', () => { at = now(); }); pane.addEventListener('contextmenu', () => { menu = now(); }); pane.addEventListener('click', () => { const n = now(); if (n - at > 420 || n - menu < 700 || n - openAt < 450) return; if (pane.classList.contains('hint')) reveal(); else shut(); });
  back.addEventListener('click', e => { e.stopPropagation(); if (now() - openAt < 450) return; if (pane.classList.contains('hint') && e.detail) reveal(); else shut(); });

  function byHash() { const m = /^#g([1-4]{3})$/.exec(location.hash); if (!m || !TEXT[m[1]]) return 0; title = 0; p = null; open(m[1], [...m[1]].map(d => +d === 4 ? 5 : +d), L.dark); return 1; }
  let wait = 0; const refit = () => { clearTimeout(wait); wait = setTimeout(() => { fit(); if (opened() && V && shot !== V.id) shoot(); }, 90); };
  addEventListener('resize', refit); if (window.ResizeObserver) new ResizeObserver(refit).observe(stage); if (window.visualViewport) visualViewport.addEventListener('resize', refit);
  const renew = () => { if (!V) return; buf = K.mkc(V.W, V.H); sheet = null; YUT.forget(); if (pane.classList.contains('hint')) note(); };
  document.addEventListener('visibilitychange', () => { sound.rest(document.hidden); prev = performance.now(); if (!document.hidden) renew(); }); addEventListener('pageshow', e => { if (e.persisted) renew(); }); view.addEventListener('contextrestored', renew); addEventListener('hashchange', byHash);
  fit(); buttons(); byHash();  requestAnimationFrame(n => { prev = n; frame(n + 13); });
})();
