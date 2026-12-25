(() => {
  const { K } = YUT, { floor, min, max } = Math;
  const pad = s => { const L = s.trim().split('\n').map(q => q.trim()), w = max(...L.map(q => q.length)); return L.map(q => q.padEnd(w, '.')).join('\n'); };
  const ROOF = pad(`
    ..........SSSSSSSSS
    .......SSSSSSSSSSSSSSS
    .....SSSSSSSSSSSSSSSSSSS
    ...SSSSSSSSSSSSSSSSSSSSSSd
    ..SSSSSSSSSSSSSSSSSSSSSSSSdd
    .SSSSSSSSSSSSSSSSSSSSSSSSSSdd
    SSSSSSSuuSSSSSSSSSSSSSuuSSSSdc
    uuuuSuuuuuuuSSSuuuuuuuuuuSuuud
    .uuuuuuuuuuuuuuuuuuuuuuuuuuud
    ...kkkkkkkkkkkkkkkkkkkkkkkdd
    ...kkkkkkkkkkkkkkkkkkkkkkkd
    ...kkkkkkkkkkkkkkkkkkkkkkkd`);
  const HUT = pad(`
    .....SSSSSSS
    ...SSSSSSSSSSS
    ..SSSSSSSSSSSSSd
    .SSSSSSSSSSSSSSdd
    SSSSuuSSSSSuuSSSdc
    uuuuuuuuuSuuuuuuud
    ..kkkkkkkkkkkkkd
    ..kkkkkkkkkkkkkd`);
  const CANDLE = pad(`
    ...k
    ...k
    .wwwwwa
    wwwwwwaa
    wwwwwwaa
    wwwwwwaa
    wwwwwwab
    wwwwwwab
    wwwwwaab
    wwwwwaab
    wwwwwaab
    wwwwwaab
    wwwwwaab
    wwwwwaab`);
  const MELT = pad(`
    ............k
    ............k
    .........ww.wwa
    ........wwwwwwaa
    ........wwwwwwab
    ........wwwwwwab
    ........wwwawwab
    ........wwwawwab
    .......wwwwawwaab
    .....wwwwwwawwwwwa
    ....wwwwwwwwwwwawwwa
    ..wwwwwawwwwwwwwwawwwwa
    .wwwa.wwa.wwwwa.wwwa.wwwa
    .wwa..wwa..wwwa..wwa..wwa
    .wwa..wwa..wwa....a...wwa
    .wwa...a...wwa........wwa
    ..a........wwa........wwa
    ...........wwa.........a
    ...........wwa
    ..........wwwa
    ..........wwaa
    ...........aa`);
  const FLAME = [`
    ....o
    ....o
    ...oo
    ...oyo
    ..ooyo
    ..oyyo
    .ooyyyo
    .oyyYyoo
    .oyYYyyo
    ooyYYYyo
    oyYYYYyo
    oyYYYYyo
    .oyYYyo
    ..booo...`, `
    .........
    .....o
    ....oo
    ....oyo
    ...ooyo
    ..ooyyo
    ..oyyyoo
    .ooyYyyo
    .oyyYYyo
    .oyYYYyoo
    ooyYYYyyo
    .oyYYYYyo
    .ooyYYyo
    ..booo`, `
    .........
    ..o
    ..oo
    ..oyo
    ..oyyo
    .ooyyo
    .oyyyoo
    ooyYyyo
    oyyYYyo
    oyYYYyoo
    oyYYYYyo
    oyYYYYyo
    .oyYYyo
    ..booo`].map(pad);
  const BUMP = [`
    .o
    ..o
    .oo
    .oyo
    .ooyo
    ..oyyo
    ..ooyyo
    ...oyyyo
    ..ooyYyyo
    ..oyyYYyo
    ..oyYYYYyo
    ..oyYYYYyo
    ...oyYYyo
    ....booo`, `
    ...........
    .o
    .oo
    ..oo
    ..oyo
    ..ooyo
    ...oyyo
    ..ooyyyo
    ..oyyYyyo
    ..oyYYYyo
    .ooyYYYYyo
    ..oyYYYYyo
    ...oyYYyo
    ....booo`].map(pad);
  const STUB = [`
    ..o
    ..oo
    .oyo
    .oyyo
    oyYyo
    oyYyo
    .oyo
    ..b..`, `
    .....
    .oo
    .oyo
    ooyo
    oyYyo
    oyYyo
    .oyo
    ..b`].map(pad);
  const PINE = [`
    ...h...
    ..hhh..
    ..hhh..
    .hhhhh.
    ..hhhh.
    .hhhhhh
    hhhhhhh`, `
    ..h..
    .hhh.
    .hhh.
    hhhh.
    hhhhh`];
  const GRASS = ['g...g..\n.g..g.g\n.gg.gg.\n..ggg..', 'G..G...\nG.G..G.\n.GG.G..\n.GGGG..', '..g..\ng.g.g\n.ggg.'];
  const SLAB = pad(`
    ...aaaaaaa
    .aaaaaaaaaaa
    aaaaaaaaaaaaa
    baaaaaaaaaabb
    .bbbbbbbbbbb`);
  const STEP = ['NNN\n.NN', 'ddd\n.dd', 'bbb\n.bb'];
  const WARM = [[52, 73], [61, 65], [94, 71], [103, 83], [47, 90], [86, 62], [66, 80], [90, 86], [106, 99], [57, 100, 2], [98, 107]].flatMap(([x, y, s]) => [[x, y, s], [x, (y + 68) % 274, s], [x, (y + 137) % 274, s], [x, (y + 205) % 274, s]]);

  const WAX = { w: 'fdeec0', a: 'f2b76c', b: 'cf6f3a' };
  const DIM = { o: 'c4763a', y: 'f0943c', d: '74433f' };
  const WAG = { pal: K.DOG.pal, rows: pad(K.DOG.rows).split('\n').map((r, i) => i === 4 ? 'ywwwoooo.y.' : i === 5 ? '.Kwwooo.yo.' : r).join('\n') };
  const NAP = { pal: K.KID.pal, rows: pad(K.KID.rows).split('\n').map((r, i) => i === 6 ? r.replace(/K/g, 's') : r).join('\n') };
  const HOP = { pal: K.DOG.pal, rows: pad(`
    ...o..o
    ...oo.oo
    ..yyoooo
    .yKooKoo
    ywwwoooo
    Kwwwooo
    ..wwoooo
    wwwwoooo
    ...wwoooo
    .wwwwoooo
    ...wwooood
    ...wwooooo..o
    ...yoooooo.oo
    ...yoooooooo
    ....yoo.oood
    ...www..ddd`) };
  const MP = { a: 'c4763a', b: 'f2b76c', c: 'fdeec0', d: '74433f', g: '74433f', G: 'c48a58', K: '0b0d15', k: '0b0d15', f: 'f2b76c' };
  const under = s => { const L = pad(s).split('\n'), n = L.length; return { pal: MP, rows: [...L, ...L.slice(0, n - 1).reverse().map(q => q.replace(/[bcak]/g, c => ({ c: 'b', b: 'a', a: 'd', k: 'd' })[c]))].join('\n') }; };
  const MOTH = [`
    ...............aakk
    .............aacckk
    ...........aabcccbad
    ..........abbcccbbad
    .........abbcccbbaad
    .f.......abcccbbaabd
    ..f.....abbccbbabbad
    f..f....abccbbabbbad
    .f...f.aabcbbbabbad
    ..ff..fGgabbbabbad
    ....KKGGGgaabbbaad
    ...KKGGGGGgGGGGGGGgd`, `
    ...............aaakk
    ...........aaabbcckk
    .........aabbcccbbad
    .f.....aabbcccbbaad
    ..f...abbcccbbaabbad
    f..f..abccbbbabbbbad
    .f...faabbbbabbbaad
    ..ff..fGgabbabbadd
    ....KKGGGgaabbbbad
    ...KKGGGGGgGGGGGGGgd`].map(under);
  const REST = [`
    ..f.....f
    ...f...f
    ww..fgf..ww
    wwwwsgswwww
    wwwwwgwwwww
    wsswsgswssw
    .sww.g.wws
    .sws.g.sws
    ..s..g..s`, `
    ..f.....f
    ...f...f
    .ww.fgf.ww
    .wwwsgswww
    .wwwwgwwww
    .wswsgswsw
    ..ww.g.ww
    ..ws.g.sw
    ..s..g..s`].map(r => ({ pal: { w: 'dccbea', s: 'a583bc', g: '4c2f3a', f: 'a583bc' }, rows: pad(r) }));
  const GP = { X: '0b0d15', x: '5c3038', q: '9b2038', s: 'f6c79a', S: 'd98a6a', K: '0b0d15', g: '7cc0a0', G: '3f8a7c', d: '22605f', C: 'fdeec0', R: 'd8402f', r: '9b2038', w: '74433f', B: '5c3038' };
  const MAN = [`
    ......XXXX
    .....xXXXX
    .....xqqqX
    ..xxXXXXXXXXX
    .xxXXXXXXXXXXX
    .....sssssS
    ....sssKssKS
    ....sssKssKS
    ....ssssBBsS
    .....ssBBBS
    ..RRR.CsBBC....w
    .RRRRgCCgCCG...w
    RRRrrggCgCgGG.ws
    RRRRrgggCggGGssw
    RRrrrggggggGGGGw
    .rrr.qqqqqqGGG.w
    .....ggggggGGG.w
    ....gggGgggGGd.w
    ....gggGgggGGd.w
    ....ggGgggGgGd.w
    ...gggGgggGgGdd.w
    ...ggGggggGgGGd.w
    ...gGGggGGgGGdd.w
    .....CB...CBB...w
    ....BBB..BBBB...w`].map(s => ({ pal: GP, rows: pad(s) }))[0];
  const FP = { ...K.KID.pal, N: '3a5cb0', n: '24397c' };
  const FAR = [`
    ...NNN
    ..NNNNN
    ..ffFFF.N
    ..ssKsK.s
    ..sssst.N
    ..RRRRrNN
    .NNNNNnN
    NNNNNNn
    ..NNNnn
    ..b..b
    .BB..B`, `
    ...NNN
    ..NNNNN.N
    ..ffFFF.s
    ..ssKsK.N
    ..sssstN
    ..RRRRrN
    .NNNNNn
    NNNNNNn
    ..NNNnn
    ...bb
    ...BB`].map(s => ({ pal: FP, rows: pad(s) }));
  const PUP = [`
    .......o.o
    o......ooo
    oo....yoKoy
    .o...ooowwK
    .ooooooww
    .yooooow
    .yoooood
    .w.d..wd`, `
    .......o.o
    .o.....ooo
    .o....yoKoy
    .o...ooowwK
    .ooooooww
    .yooooow
    .yoooood
    ..wd.w.d`].map(s => ({ pal: { ...K.DOG.pal, o: 'c98446' }, rows: pad(s) }));

  const GROW = '1101120110211011', SHRINK = '1011011101101110';
  const slab = (d, L, c, n = 0) => L.forEach(([y, x, w, h = 1], i) => { const g = n === 1 ? +GROW[i % 16] : n === 2 ? -SHRINK[i % 16] : 0; d.box(x - g, y, w + g * 2, h, c); });
  const POOL = {
    c: [[123, 56, 40], [124, 44, 66], [125, 37, 83], [126, 30, 96], [127, 22, 106], [128, 19, 116, 2], [130, 14, 125, 2], [132, 15, 122], [133, 9, 131, 2], [135, 7, 141, 2], [137, 10, 132, 2], [139, 3, 141, 3], [142, 6, 137, 3], [145, 8, 142, 3], [148, 2, 146, 3], [151, 9, 132], [152, 7, 143, 2], [154, 13, 126, 2], [156, 18, 121], [157, 16, 113], [158, 23, 106], [159, 21, 110], [160, 30, 91], [161, 34, 86], [162, 43, 64], [163, 40, 58], [164, 58, 38]],
    b: [[125, 60, 34], [126, 49, 56], [127, 41, 74], [128, 35, 86], [129, 28, 98], [130, 30, 94], [131, 23, 108, 2], [133, 20, 112], [134, 17, 118, 2], [136, 19, 118, 2], [138, 14, 121, 3], [141, 17, 117, 2], [143, 13, 126, 3], [146, 16, 126, 2], [148, 11, 127, 3], [151, 17, 117, 2], [153, 21, 114], [154, 20, 108, 2], [156, 27, 98], [157, 25, 101], [158, 33, 84], [159, 31, 88], [160, 42, 66], [161, 47, 58], [162, 61, 32]],
    a: [[127, 62, 32], [128, 52, 52], [129, 45, 66], [130, 39, 78], [131, 36, 84], [132, 31, 93, 2], [134, 27, 102, 2], [136, 29, 98], [137, 24, 108, 2], [139, 22, 110, 3], [142, 25, 107, 2], [144, 20, 116, 3], [147, 23, 111, 2], [149, 19, 114, 2], [151, 25, 103, 2], [153, 28, 98], [154, 31, 90], [155, 30, 95], [156, 38, 76], [157, 43, 70], [158, 41, 64], [159, 56, 42]],
    w: [[130, 60, 36], [131, 51, 54], [132, 46, 64], [133, 42, 73], [134, 38, 80], [135, 35, 86, 2], [137, 32, 90, 2], [139, 30, 96, 3], [142, 32, 90, 2], [144, 28, 100, 3], [147, 30, 95, 2], [149, 27, 97, 2], [151, 33, 88, 2], [153, 38, 78], [154, 36, 84], [155, 46, 62], [156, 52, 52], [157, 66, 26]]
  };
  const SPOT = {
    d: [[133, 62, 34], [134, 53, 50], [135, 47, 63], [136, 42, 74], [137, 38, 80, 2], [139, 34, 89, 2], [141, 31, 93, 3], [144, 28, 101, 3], [147, 30, 96, 3], [150, 33, 92, 2], [152, 37, 82, 2], [154, 44, 71], [155, 49, 58], [156, 57, 43], [157, 65, 26]],
    c: [[138, 58, 40], [139, 51, 53], [140, 47, 62], [141, 44, 67, 2], [143, 40, 76, 3], [146, 42, 72, 2], [148, 39, 75, 2], [150, 45, 65], [151, 49, 58], [152, 54, 48], [153, 63, 31]],
    b: [[140, 58, 41], [141, 52, 52], [142, 49, 58], [143, 46, 63, 2], [145, 48, 60, 2], [147, 45, 62, 2], [149, 51, 53], [150, 55, 46], [151, 62, 32]],
    a: [[142, 58, 42], [143, 54, 48], [144, 52, 51, 2], [146, 54, 48, 2], [148, 56, 44], [149, 61, 34]],
    w: [[145, 62, 34], [146, 60, 37], [147, 63, 31]]
  };
  const HALO = {
    5: [[76, 71, 11], [77, 66, 21], [78, 64, 26], [79, 60, 33], [80, 62, 31, 2], [82, 57, 38], [83, 55, 43, 2], [85, 58, 39, 2], [87, 53, 45, 3], [90, 56, 44, 2], [92, 54, 41, 3], [95, 51, 46], [96, 56, 42, 3], [99, 58, 36, 2], [101, 57, 38, 2], [103, 62, 30, 3], [106, 60, 31], [107, 65, 24, 5]],
    6: [[82, 74, 6], [83, 71, 12], [84, 68, 17], [85, 69, 18, 2], [87, 66, 20, 2], [89, 67, 21, 2], [91, 65, 22, 3], [94, 67, 21, 2], [96, 66, 19], [97, 69, 16, 2], [99, 71, 11]]
  };
  const up = (L, dy) => L.map(([y, x, w, h]) => [y + dy, x, w, h]);

  const PAL = {
    1: '0b1120', 2: '0e1c2a', 3: '12303a', H: '0c1f2a', h: '081622',
    5: '1c3a38', 6: '45502f',
    S: '2f6b70', u: '1d4c57', k: '0e1c2a',
    n: '1c4f59', N: '153e4a', Z: '0f2a35',
    w: 'fdeec0', a: 'f2b76c', b: 'cf6f3a', c: '9a5238', d: '5c3038',
    Y: 'fffbe6', y: 'ffd95e', o: 'f0943c'
  }, WHEN = {
    moth: { 1: '170d22', 2: '27122f', 3: '43203c', H: '210f2b', h: '150a1e', 5: '5a2638', 6: '96462f', S: '6e4a3e', u: '4c2f3a', k: '1b0f22', n: '27452f', N: '1d372d', Z: '152a26', w: 'fdf0b4', a: 'e9c553', b: 'a39a3a', c: '5c6f33', d: '33502f', g: '1a3329', G: '7f8a38' },
    traveler: { 1: '191340', 2: '2e1c58', 3: '562a68', J: 'a33f6a', L: 'ef8f62', H: '251845', h: '180f34', 5: '5a3560', 6: 'a0583f', S: '8a5fa8', u: '583d86', k: '1c1238', n: '43367e', N: '352a6a', Z: '231a4a', d: '6a2f52' },
    faraway: { 1: '081035', 2: '0c1c50', 3: '12346e', H: '0a1844', h: '071033', 5: '1f3f6a', 6: '6b6a3f', S: '3a83b8', u: '1f5590', k: '0b163e', n: '184a86', N: '143c72', Z: '0d2452', d: '40356a' },
    dark: { 1: '0f0e1c', 2: '15142a', 3: '1b1a34', 5: '2b1f36', 6: '5a3630', n: '15142a', N: '1b1a34', Z: '0f0e1c', d: '2a1a30' }
  };
  const INK = { moth: { head: 'd8b070', say: 'c9b96a', btn: '27452f', icon: 'd8b070' }, traveler: { head: 'e0a9c0', say: 'd8a3c4', btn: '43367e', icon: 'e0a9c0' }, faraway: { head: '9cc8e8', say: '8fc4e4', btn: '184a86', icon: '9cc8e8' }, dark: { head: 'a78fb0', say: 'b79ab8', btn: '2d2450', icon: 'a78fb0', rim: '4a3a68' } };

  const STARS = {
    '': [[[43, 14], [52, 133], [59, 27], [66, 145], [48, 108], [72, 10], [-8, 30], [-17, 96], [-26, 140], [-38, 62], [34, -18], [60, -30], [46, 172], [22, 186]], [[46, 58], [64, 122], [78, 34], [40, 146], [-12, 124], [-30, 14], [74, -12], [68, 164]]],
    moth: [[[44, 20], [47, 122], [57, 142], [62, 8], [-10, 40], [-24, 110], [-36, 20], [50, -20], [44, 170]], [[52, 44], [68, 130], [41, 96], [-16, 134], [-30, 70], [66, -30]]],
    traveler: [[[43, 24], [48, 118], [60, 9], [-10, 84], [-22, 28], [-36, 130], [42, -22], [50, 176]], [[53, 142], [44, 72], [66, 38], [-14, 140], [-32, 56]]],
    faraway: [[[41, 12], [45, 43], [44, 127], [51, 25, 2], [52, 25, 2], [56, 141], [59, 108], [63, 6], [68, 46], [72, 131], [77, 20], [81, 147], [48, 101], [60, 33], [87, 36], [-6, 20], [-11, 92], [-19, 54], [-23, 132], [-31, 12], [-40, 100], [-44, 38], [40, -14], [57, -28], [73, -9], [47, 169], [64, 184], [78, 163]], [[43, 59], [50, 112], [55, 12], [61, 146], [65, 24], [70, 118], [75, 40], [84, 9], [88, 126], [47, 82], [-9, 142], [-15, 8], [-28, 78], [-37, 146], [52, -20], [67, 172], [84, -26]]]
  };

  const fire = t => { if (t < 2) return t < 1 || t > 1.5 ? 0 : 1; const u = K.hs(floor(t * 3.6), 61); return u < .5 ? 0 : u < .78 ? 1 : 2; };

  const dusk = d => {
    d.below([[30, 50], [22, 48], [34, 51], [28, 49], [40, 52]], 130, '2');
    d.below([[24, 82], [30, 84], [26, 81], [36, 83], [38, 85]], 130, '3');
    d.runs([[56, 96, 34], [57, 108, 14], [62, 6, 26], [63, 12, 9]], '1'); d.runs([[76, 112, 30], [77, 120, 12], [73, 16, 22]], '3'); d.runs([[88, 4, 20], [89, 9, 8]], '2');
  };

  YUT.scene('candle', {
    pal: v => ({ ...PAL, ...WHEN[v] }),
    focus: [77, 94],
    ink: v => ({ head: '8fbfa6', mark: 'fdeacb', say: '8fbfa6', btn: '1c4f59', icon: '8fbfa6', ...INK[v] }),
    frames: 3,
    frame: fire,
    back(d, V, v, n) {
      if (!WHEN[v]) v = '';
      const moth = v === 'moth', man = v === 'traveler', far = v === 'faraway';
      d.fill('1');
      if (v === 'dark') {
        d.below([[40, 96], [26, 93], [34, 97], [54, 94]], 130, '2'); d.runs([[58, 12, 40], [59, 20, 18], [72, 98, 44], [73, 108, 20], [88, 0, 30], [89, 0, 18], [104, 112, 42], [105, 122, 32], [118, 4, 34], [119, 12, 16], [50, -36, 24], [80, 160, 26]], '3');
        d.runs([[126, 118, 36], [127, 128, 26], [131, 0, 20], [159, 8, 26], [160, 102, 40]], 'N');
        slab(d, up(HALO[5], 13).slice(5, 15).map(([y, x, w, h]) => [y, x + 7, w - 14, h]), '5', n); slab(d, [[93, 71, 9], [94, 67, 17]], '5', n); slab(d, [[104, 74, 6], [105, 71, 12], [106, 69, 15, 2], [108, 70, 14, 3], [111, 68, 17]], '6');
        for (const c of 'dcbaw') slab(d, SPOT[c], c, n);
        d.runs([[145, 60, 34], [146, 58, 38], [147, 61, 32]], 'a'); d.runs([[146, 64, 26]], 'b');
        d.runs([[148, 66, 28], [149, 63, 24], [150, 70, 20]], 'w');
        [[41, 146, 'fbe6c2', '74433f'], [23, 150, '9a5238', '5c3038'], [5, 153, '2b2748', '1b1a34'], [-14, 156, '1b1a34', '15142a']].forEach(([x, y, a, b]) => d.art(x, y, SLAB, { pal: { a, b } }));
        d.runs([[176, -34, 20], [272, 8, 18], [282, 104, 26], [296, 30, 22]], '2'); return;
      }
      dusk(d); if (man) { d.below([[26, 87], [34, 89], [40, 88], [30, 86], [24, 88]], 130, 'J'); d.below([[38, 95], [20, 94], [42, 96], [28, 94], [26, 95]], 130, 'L'); d.runs([[91, 6, 30], [92, 14, 14], [90, 112, 24]], '3'); d.runs([[92, 100, 34], [93, 108, 16], [89, 30, 18]], 'L'); }
      d.below([[10, 101], [14, 99], [18, 97], [16, 99], [20, 103], [22, 106], [16, 104], [14, 99], [12, 97], [12, 100]], 130, 'H');
      const hy = far ? -19 : moth ? 1 : man ? 5 : 0;
      if (!man) slab(d, up(HALO[5], hy), '5', n); slab(d, up(HALO[6], hy), '6');
      d.stamp([[-2, 95], [6, 96, 1], [27, 94], [36, 98, 1], [117, 97], [126, 95, 1], [132, 93], [146, 97, 1], [-16, 94], [-26, 97, 1], [164, 95], [174, 98, 1]], PINE);
      const E = { pal: { d: '5c3038', c: '9a5238' } };
      d.below([[34, 121], [28, 120], [36, 121], [30, 120], [26, 121]], 'n');
      if (!far) { d.art(-1, 109, ROOF, E); d.art(32, 113, HUT, E); d.art(-36, 112, HUT, E); } d.art(120, man ? 105 : 110, ROOF, { ...E, flip: 1 }); d.art(166, 112, HUT, { ...E, flip: 1 });
      d.runs([[122, 0, 26], [123, 0, 14], [122, 118, 36], [123, 132, 22], [150, 0, 5], [160, 0, 14], [161, 0, 22], [162, 0, 11], [158, 140, 14], [159, 132, 22], [130, 146, 8]], 'N');
      if (!moth) d.runs([[126, 0, 12], [127, 0, 7], [132, 0, 5], [127, 144, 10], [156, 0, 7], [153, 149, 5]], 'S');
      if (man) {
        d.box(124, 117, 23, 5, 'k'); d.box(130, 115, 8, 7, 'o'); d.box(131, 116, 6, 6, 'y'); d.box(134, 115, 1, 7, 'c'); d.box(141, 116, 4, 3, 'y');
        slab(d, [[122, 128, 12], [123, 126, 15], [124, 125, 17], [125, 122, 20], [126, 120, 23], [127, 117, 25], [128, 114, 28], [129, 112, 29], [130, 112, 31, 2], [132, 110, 34, 3]], 'c');
        slab(d, [[122, 130, 8], [123, 129, 10], [124, 127, 13], [125, 126, 14], [126, 123, 18], [127, 121, 19], [128, 118, 22], [129, 116, 25], [130, 113, 28, 3]], 'b');
      }
      if (moth) d.stamp([[4, 124], [22, 127, 2], [112, 122, 2], [139, 126], [148, 134, 2], [1, 142, 2], [-14, 128], [-28, 140, 2], [160, 130], [176, 140, 2]], GRASS);
      for (const c of 'cbaw') slab(d, POOL[c], c, n);
      if (man) { slab(d, [[122, 131, 6], [123, 130, 8], [124, 129, 9], [125, 128, 10], [126, 125, 14], [127, 123, 15], [128, 120, 18], [129, 118, 20], [130, 114, 23], [131, 112, 24], [132, 110, 25, 2]], 'a'); slab(d, [[124, 131, 5], [125, 130, 6], [126, 127, 9], [127, 126, 10], [128, 123, 12], [129, 120, 14], [130, 115, 17], [131, 112, 19], [132, 108, 22, 3]], 'w'); d.runs([[126, 129, 4], [129, 122, 6]], 'Y');
        slab(d, [[133, 120, 21], [134, 116, 27, 2], [136, 118, 29, 3], [139, 120, 25, 3], [142, 118, 28, 2], [144, 122, 22, 3], [147, 118, 24, 3], [150, 114, 22, 2]], 'a', n); slab(d, [[133, 112, 26], [134, 110, 30, 3], [137, 114, 29, 3], [140, 116, 25, 2], [142, 114, 28, 3], [145, 116, 24, 3], [148, 112, 23, 2]], 'w', n); }
      d.runs([[136, 46, 8], [140, 100, 12], [141, 104, 5], [153, 52, 16], [154, 58, 7]], 'a'); d.runs([[150, 66, 14], [151, 72, 20], [152, 78, 9], [137, 98, 7]], 'Y');
      d.runs([[133, 24, 5], [148, 128, 7], [156, 92, 16], [157, 98, 8]], 'b'); d.runs([[130, 34, 10], [150, 124, 9]], 'c'); d.runs([[137, 140, 6], [149, 4, 7], [126, 84, 12]], 'd');
      d.below([[26, 166], [38, 168], [30, 169], [34, 168], [26, 165]], 'Z');
      d.runs([[176, -34, 20], [190, 168, 16], [272, 8, 18], [282, 104, 26], [283, 112, 12], [296, 30, 22]], 'N');
      d.runs([[145, 58, 38], [146, 55, 44], [147, 57, 41], [148, 63, 28]], 'a'); d.runs([[146, 62, 30], [147, 66, 22]], 'b');
      if (!v) d.runs([[149, 33, 7], [150, 28, 13], [151, 24, 18], [152, 21, 17], [153, 22, 8]], 'b');
      if (!v || man) { d.runs([[150, 108, 6]], 'a'); d.runs([[149, 121, 6], [150, 114, 16], [151, 112, 19], [152, 116, 16], [153, 122, 9]], 'b'); }
      if (!v) d.stamp([[1, 163], [4, 159], [9, 162], [12, 157], [17, 159, 1], [19, 155, 1], [25, 156, 1]], STEP);
      if (moth) { d.stamp([[17, 136, 1], [122, 154, 1], [28, 155, 1], [128, 131, 1]], GRASS); d.runs([[150, 104, 26], [151, 101, 32], [152, 106, 24]], 'a'); d.runs([[151, 107, 20], [152, 112, 14]], 'b'); }
      if (man) d.stamp([[2, 129], [8, 132], [12, 128], [7, 125], [3, 137], [10, 140], [2, 145], [6, 151], [12, 155], [15, 149], [10, 147, 1], [18, 142, 1], [23, 146, 2], [18, 126], [23, 124], [-6, 134], [-12, 139]], ['ZZZ\n.ZZ', 'ddd\n.dd', 'bbb\n.bb']);
      if (far) d.stamp([[-2, 122], [3, 123], [-10, 121], [-17, 122], [-25, 121], [-33, 122]], ['NN', 'NN']);
    },
    live(d, t, V, v, o) {
      if (!WHEN[v]) v = '';
      const q = o.calm ? 0 : t, a = K.life(t, 1, o.poke), beat = (T, s) => q > 2 ? K.hs(floor(q / T), s) : 0, far = v === 'faraway', dark = v === 'dark', man = v === 'traveler';
      const st = STARS[v]; if (st) { const dim = floor(beat(.9, 21) * 9); d.stars(st[0].filter((_, i) => q < 2 || i % 9 !== dim), 'Y'); d.stars(st[1], 'S'); }
      const f = fire(q);
      if (!v || far) { const warm = (x, y) => y > 62 && y < 112 && x > 43 && x < 110 && !(x > 65 && x < 87); if (!far) d.snow(q, 'w', { list: WARM, fall: 5, wind: -1, no: (x, y) => !warm(x, y) }); }
      if (v === 'moth') {
        d.runs([[153, 24, 2], [152, 24, 2], [151, 24, 2], [150, 25, 1], [149, 25, 1], [148, 25, 1], [147, 25, 1], [146, 26, 1], [145, 26, 1], [144, 26, 1], [143, 26, 1], [142, 27, 1], [141, 27, 1], [140, 27, 1], [139, 28, 1], [138, 28, 1], [137, 29, 1], [136, 29, 1], [135, 30, 1], [134, 31, 1], [133, 32, 1], [132, 33, 2], [131, 35, 2], [130, 36, 5], [131, 41, 2], [132, 42, 2], [133, 43, 1]], 'd');
        d.runs([[151, 21, 1], [150, 20, 1], [149, 20, 1], [148, 19, 1], [147, 18, 1], [146, 17, 2], [152, 22, 1], [150, 28, 1], [149, 29, 1], [148, 30, 1], [147, 31, 2], [146, 33, 2], [151, 27, 1]], 'd');
      }
      const look = { '': { lx: 2, sq: 1 }, moth: { lx: 4, ly: -2 }, traveler: { lx: 4, sq: 1 }, faraway: { lx: -1 }, dark: { lx: 4, ly: 2 } }[v] || { lx: 2, sq: 1 };
      const y = d.me(77, 146, { up: a.up + (far ? 2 : 0), leg: far ? 5 : 2, shut: a.shut, ...look, rim: dark ? '74433f' : v === 'moth' ? '5c6f33' : '9a5238', glow: dark ? { x: [[0, 14, 14], [1, 9, 6], [1, 27, 6], [2, 6, 4], [2, 32, 3]] } : { e: [[0, 14, 3], [1, 10, 3]], x: [[0, 26, 3], [1, 29, 2], [2, 8, 2]] } });
      if (dark) { d.box(73, y - 5, 8, 6, 'w'); d.box(74, y - 6, 5, 1, 'w'); d.box(79, y - 5, 2, 6, 'a'); d.box(80, y - 3, 1, 4, 'b'); d.box(76, y - 7, 1, 2, 'k'); d.box(71, y + 1, 4, 1, 'w'); d.art(74, y - 14, STUB[f ? 1 : 0]); }
      else if (man) {
        d.art(64, y - 8, MELT); d.art(72, y - 20, FLAME[f]);
        const k = q > 2 ? K.mod(q, 3.4) : 0; if (k > 1.6 && k < 2.3) d.box(74, y + 14 + floor((k - 1.6) * 18), 3, 2, 'w');
      }
      else if (far) { d.box(72, y - 32, 8, 33, 'w'); d.box(73, y - 33, 5, 1, 'w'); d.box(78, y - 32, 2, 33, 'a'); d.box(77, y - 26, 1, 27, 'a'); d.box(79, y - 29, 1, 30, 'b'); d.box(75, y - 35, 1, 2, 'k'); d.box(73, y - 32, 2, 5, 'Y'); d.box(71, y - 28, 2, 6, 'w'); d.box(80, y - 30, 1, 9, 'a'); d.box(70, y + 1, 3, 1, 'w'); d.box(69, y + 2, 3, 1, 'w'); d.art(71, y - 46, FLAME[f]); }
      else { d.art(72, y - 13, CANDLE, { pal: WAX }); d.box(70, y + 1, 3, 1, 'w'); d.box(69, y + 2, 3, 1, 'w'); d.box(68, y + 3, 2, 1, 'w'); if (v !== 'moth') { d.box(68, y + 3, 2, 1, 'a'); d.box(80, y + 1, 2, 1, 'a'); } if (v === 'moth') d.art(69, y - 26, BUMP[f ? 1 : 0]); else d.art(71, y - 26, FLAME[f]); }
      const s2 = K.life(t, 5).shut > 1, wag = q > 2 && beat(2.1, 7) > .5 && floor(q * 6) & 1;
      if (v === 'moth') {
        const m = q > 2 ? K.mod(q, 2.4) : 0, hit = m > 2 ? 2 : m > 1.6 ? 1 : 0, w = q ? floor(q * (q < 2 ? 3 : 7)) & 1 : 0, mx = 80 + (q > 2 ? 2 - hit : 0), my = y - 33 - (q > 2 ? [0, 1, 1, 0][floor(q * 2) & 3] : 0);
        d.art(mx, my, MOTH[w]); if (!hit && q > 2) d.runs([[my + 9, 79, 2]], 'y'); else { d.runs([[my + 3, 80, 2], [my + 6, 77, 2], [my + 9, 80, 2], [my + 16, 81, 3], [my + 1, 76, 1]], 'y'); d.runs([[my + 5, 82, 1], [my, 79, 1], [my + 18, 80, 1]], 'o'); }
        d.art(33, 121 + (beat(1.7, 9) > .6 ? 1 : 0), REST[beat(1.1, 13) > .7 ? 1 : 0]); d.art(108, 136 - (q > 2 && K.mod(q, 1.9) > 1.6 ? 1 : 0), HOP, { pal: DIM });
      } else if (man) { d.art(105, 127, MAN); d.art(131, 140, wag ? WAG : K.DOG, { pal: DIM }); }
      else if (far) { const p = o.still || !q ? 0 : min(6, floor(max(0, q - 2) * .8)), w = q > 2 && (p < 6 || K.mod(q, 3.6) < 1.4) ? floor(q * (p < 6 ? 4 : 3)) & 1 : 0;
        d.art(9 + p, 112, FAR[w]); d.art(22 + p, 118, PUP[w]); }
      else if (dark) d.art(83, 139, wag ? WAG : K.DOG);
      else { d.art(31, 134, s2 ? NAP : K.KID, { nod: q > 2 && K.mod(q, 3.4) > 2.4 ? 10 : 0 }); d.art(113, 139, wag ? WAG : K.DOG, { pal: DIM }); }
    }
  });
})();
