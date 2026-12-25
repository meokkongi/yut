(() => {
  const { K } = YUT;
  const SNOW = `
    ............LLLLLLLLLLLLLLbb............
    .........LLLLLLLLLLLbbbbbbbbbbb.........
    .......LLLLLLLbbbbbbbbbbbbbbbbbbb.......
    .....LLLLLLbbbbbbbbbbbbbbbbbbbbbbbc.....
    ....LLLLLbbbbbbbbbbbbbbbbbbbbbbbbbcc....
    ...LLLLbbbbbbbbbbbbbbbbbbbbbbbbbbbbcc...
    ..LLLLbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccc..
    ..LLLbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccc..
    .LLLbbb11bbbbbbbbbbbbbb11bbbbbbbbbbcccc.
    .LLbbb1111bbbbbbbbbbbb1111bbbbbbbbbcccc.
    .LLbbb1111bbbbbbbbbbbb1111bbbbbbbbccccc.
    .LLbbb1111bbbbbbbbbbbb1111bbbbbbbbccccc.
    LLbbbb1111bbbbbbbbbbbb1111bbbbbbbbcccccg
    LLbbbbb11bbbbbbbbbbbbbb11bbbbbbbbbcccccg
    LLbmmmbbbbbbbbbbbbbbbbbbbbbmmmbbbccccccg
    LLmmmmmbbbbbbbbbbbbbbbbbbbmmmmmbbccccccg
    LLbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccg
    Lbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccg
    Lbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccgg
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccgg
    .bbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccgg.
    .ccbbbbbbbbbbbbbbbbbbbbbbbbbccccccccggg.
    ..cccbbbbbbbbbbbbbbbbbbbbccccccccccggg..
    ...ccccbbbbbbbbbbbbbbbccccccccccccggg...
    .....ccccccbbbbbbccccccccccccccgggg.....
    ........ccccccccccccccccccgggggg........
    ...........cccccg.......cccggg..........
    ...........cccccg.......cccggg..........`;
  const LITTLE = `
    ......LLLLLLbb......
    ....LLLLbbbbbbbb....
    ..LLLbbbbbbbbbbbcc..
    .LLbbbbbbbbbbbbbbcc.
    .LLbb11bbbbbb11bbcc.
    LLbbb11bbbbbb11bbccc
    LLbbb11bbbbbb11bbccc
    LLbmmbbbbbbbbbmmbccc
    Lbbmmbbbbbbbbbmmcccg
    bbbbbbbbbbbbbbbccccg
    .bbbbbbbbbbbbbcccgg.
    ..ccbbbbbbccccccgg..
    ....ccccccccccgg....
    .....ccg....cgg.....`;
  const BRO = `
    ........LLLLLLLLbb........
    .....LLLLLLbbbbbbbbbb.....
    ...LLLLbbbbbbbbbbbbbbcc...
    ..LLLbbbbbbbbbbbbbbbbbcc..
    .LLLbbbbbbbbbbbbbbbbbbccc.
    .LLbb11bbbbbbbbb11bbbbccc.
    LLLb1111bbbbbbb1111bbbcccc
    LLbb1111bbbbbbb1111bbbcccc
    LLbb1111bbbbbbb1111bbbcccc
    LLbb1111bbbbbbb1111bbccccg
    LLmmb11bbbbbbbbb11bmmccccg
    Lbmmmbbbbbbbbbbbbbmmmccccg
    Lbbbbbbbbbbbbbbbbbbbccccgg
    bbbbbbbbbbbbbbbbbbbcccccgg
    .bbbbbbbbbbbbbbbbbcccccgg.
    ..cbbbbbbbbbbbbbccccccgg..
    ...cccbbbbbbbccccccccgg...
    ......cccccccccccggg......
    .......cccg....cccg.......`;
  const LUMP = [`
    ...LLLLL...
    .LLLLLLbbb.
    LLLLLbbbbbc
    LLLbbbbbbcc
    LLLbbbbbbcc
    LLbbbbbbccc
    .bbbbbbcccg
    ..bbbccccg.
    ....cccgg..`, `
    ..LLLL..
    .LLLLbbc
    LLLbbbbc
    LLbbbbcc
    LLbbbccg
    .bbbcccg
    ..cccgg.`, `
    .LLLL.
    LLLbbc
    LLbbcc
    Lbbbcg
    .cccg.`];
  const PACK = `
    ...RR.....rr....
    ..RRRR...rrrq...
    ...RRRr.Rrrq....
    .....RRrrr......
    ....RRrRrrr.....
    ..RRRrRRRrrrq...
    .RRRrRRRRrrrrq..
    .RRrRRRRRRrrrqq.
    RRRrRRRRRRRrrrqq
    RRRRRRRRRRRrrrqq
    .RRRRRRRRRrrrqq.
    ..rrrrrrrrrqqq..`;
  const CAP = `
    ....hhee....
    ..hhheeeeerr
    .hhheeeeeerr
    .xxxxxxxxxxr`;
  const HEAP = `
    .........LLLLLLL..........
    ......LLLLLLLLLLbbb.......
    ....LLLLLLbbbbbbbbbbb.....
    ...LLLLbbbbbbbbbbbbbbbb...
    ..LLLbbbbbbbbbbbbbbbbbcc..
    .LLbbbbbbbbbbbbbbbbbccccc.
    .bbbcbbbbbbbccbbbbbbcccc..
    ..cc...cbbbc....ccccc.....`;
  const ROOF = [`
    .........TTTTTTT............
    ......TTTTTTTSSSSSS.........
    ....TTTTTSSSSSSSSSSSSS......
    ..TTTTSSSSSSSSSSSSSSSSss....
    .TTTSSSSSSSSSSSSSSSSssssss..
    TTSSSSSSssSSSSSSSssssssssss.
    ssss2222222222222222222ssss.
    ...2222OO2OO222222222222....
    ...2222OO2OO222222222222....
    ...222222222222222222222....`, `
    .....TTTTT..........
    ...TTTTSSSSSS.......
    .TTTSSSSSSSSSSss....
    TTSSSSSSSSSSSssssss.
    sss22222222222222ss.
    ..222222222222222...
    ..222222222222222...`];
  const BASE = { M: 'fff1c2', N: 'fbe09c', O: 'f6b56f', C: 'e8946c', L: 'fffbe6', b: 'e4ebcd', c: 'a4ccb6', g: '5b9a9c', m: 'f0967a', h: 'f6cf9c', e: 'c48a58', x: '74433f', r: 'c22f34', R: 'e2503a', q: '7d1a3a', 5: '17204e' };
  const TIME = {
    family: { ...BASE, 1: '17204e', 2: '1a3363', 3: '1c4a70', 4: '23687a', U: '1a4365', B: '2b7480', s: '55919a', S: '9cc8b2', T: 'eae9c2', u: '28587a', z: '18294f', Z: '131d3f' },
    again: { ...BASE, 1: '223a74', 2: '43549a', 3: '94689e', 4: 'f0967e', U: '5a5596', B: '7c62a2', N: 'fbdcb0', O: 'ffc48a', C: 'f09a7a', s: 'a47fae', S: 'f3bfa6', T: 'fff0d2', u: '5f5a9c', b: 'f6ead4', c: 'dfb0ac', g: 'a0708f', a: '3f90a4', A: '8fd6d0', z: '26356c', Z: '1e2b5a' },
    leave: { ...BASE, 1: '102838', 2: '14414e', 3: '1c5e62', 4: '3c8674', U: '17505a', B: '2a7470', M: 'ffd98c', N: 'f8bc62', O: 'f09a4e', C: 'd9704f', s: '3a7c80', S: '86c2a0', T: 'f3dfa0', u: '1c505e', c: '94c4ae', g: '4a8c8c', z: '13343f', Z: '0e2833' },
    little: { ...BASE, 1: '2a1838', 2: '46204a', 3: '6a305c', 4: '964e64', U: '4c2a5a', B: '84446a', M: 'fff3d6', N: 'fbd9b4', O: 'f8b48c', C: 'e88a7c', s: '94709c', S: 'dcb4c0', T: 'fff0dc', u: '5c4076', b: 'f3e8dc', c: 'd2b0c4', g: '94709c', z: '341c40', Z: '281632' }
  };
  const INK = { family: ['9cc7b4', '9cc7b4', '23607a'], again: ['f3bfa6', 'f3bfa6', '43549a'], leave: ['a2cdb0', 'e9c07a', '1f6068'], little: ['e8b4b8', 'e8b4c0', '6a3a66'] };
  const of = v => TIME[v] ? v : 'family', beat = (o, t, sec, n) => o.calm || t < 2 ? 0 : Math.floor((t - 2) / sec) % n;
  YUT.scene('snowman', {
    pal: v => TIME[of(v)],
    focus: [76, 112], ink: v => { const [head, say, btn] = INK[of(v)]; return { head, mark: 'fff1c2', name: 'fff0cf', year: 'f6f4ea', say, btn, btnText: 'fff0cf', icon: head }; },
    back(d, V, vary) {
      const v = of(vary);
      d.fill('1');
      d.below([[24, 48], [30, 46], [22, 44], [34, 45], [26, 47], [18, 49]], 130, '2'); d.below([[20, 76], [28, 74], [36, 72], [30, 74], [22, 75], [18, 77]], 130, '3'); d.below([[26, 102], [22, 100], [40, 99], [34, 101], [32, 103]], 130, '4');
      d.runs([[42, 96, 26], [43, 104, 11], [40, 10, 16]], '2'); d.runs([[55, 8, 22], [56, 14, 9], [62, 118, 28], [63, 126, 12]], '1'); d.runs([[70, 6, 18], [69, 112, 14]], '3'); d.runs([[82, 118, 24], [83, 126, 10], [91, 2, 20]], '2'); d.runs([[96, 10, 16], [95, 124, 20]], '4');
      [14, 22, 28, 32, 36, 40, 42, 46, 48, 50, 52, 54, 56, 57, 58, 60, 61, 62, 63, 64, 64, 65, 66, 66, 67, 67, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 67, 67, 66, 66, 65, 64, 64, 63, 62, 61, 60, 58, 57, 56, 54, 52, 50, 48, 46, 42, 40, 36, 32, 28, 22, 14].forEach((w, j) => d.box(72 - (w >> 1), 58 + j, w, 1, 'M'));
      d.runs([[64, 70, 9], [65, 66, 17], [66, 68, 12], [71, 52, 12], [72, 49, 19], [73, 47, 24], [74, 47, 27], [75, 48, 30], [76, 50, 31], [77, 54, 28], [78, 60, 23], [79, 66, 16], [80, 69, 9], [83, 88, 9], [84, 86, 13], [85, 85, 16], [86, 85, 17], [87, 86, 17], [88, 86, 16], [89, 84, 18], [90, 80, 21], [91, 78, 21], [92, 78, 18], [93, 80, 12], [96, 46, 9], [97, 44, 14], [98, 45, 15], [99, 47, 12], [100, 49, 7], [112, 70, 14], [113, 58, 40], [114, 54, 40], [115, 50, 44]], 'N'); d.box(50, 116, 44, 6, 'N'); d.runs([[118, 66, 16], [119, 60, 30]], 'O');
      d.runs([[86, 0, 22], [87, 0, 40], [88, 0, 52], [89, 0, 58], [90, 6, 44], [91, 18, 22]], 'B'); d.runs([[88, 8, 14], [89, 20, 18]], '4'); d.runs([[86, 22, 8], [87, 40, 10], [88, 52, 5], [90, 50, 5], [91, 40, 7]], 'O'); d.runs([[86, 14, 8], [87, 33, 7], [91, 34, 6]], 'C');
      d.runs([[77, 120, 34], [78, 108, 46], [79, 100, 54], [80, 104, 50], [81, 116, 38]], 'B'); d.runs([[78, 126, 14], [79, 134, 16]], '4'); d.runs([[77, 112, 8], [78, 102, 6], [80, 98, 6]], 'O'); d.runs([[77, 120, 7], [81, 108, 8]], 'C');
      d.stars([[47, 14], [66, 24], [58, 128], [71, 138], [98, 146], [80, 10], [52, 44], [44, 112], [104, 30]], 'M'); d.stars([[61, 34], [50, 142], [90, 116], [72, 12], [106, 134]], 'S');
      d.stars([[22, 146], [36, 60], [-6, 28], [-14, 84], [-22, 122], [-9, 140], [-31, 48], [-40, 98], [-52, 22], [16, -14], [40, -28], [62, -10], [8, 172], [30, 188], [70, 176]], 'M'); d.stars([[-18, 104], [-27, 12], [24, 166], [52, -20], [5, 90]], 'S');
      d.below([[18, 114], [14, 111], [16, 113], [22, 117], [36, 119], [20, 116], [16, 112], [12, 114]], 130, 'U'); d.runs([[111, 18, 14], [112, 16, 9], [113, 8, 12], [112, 126, 16], [113, 122, 10]], '4');
      d.art(0, 114, ROOF[0]); d.art(131, 117, ROOF[1]); d.art(-36, 117, ROOF[1]); d.art(166, 114, ROOF[0], { flip: 1 });
      d.below([[24, 125], [30, 124], [40, 123], [34, 124], [26, 125]], 's');
      d.below([[10, 137], [8, 133], [10, 130], [14, 128], [20, 126], [30, 125], [24, 126], [14, 129], [10, 132], [6, 136], [8, 140]], 'S'); d.below([[14, 147], [12, 151], [16, 154], [22, 157], [34, 159], [24, 157], [14, 154], [10, 150], [8, 146]], 's');
      d.runs([[124, 56, 34], [125, 52, 42], [126, 56, 36], [127, 60, 28], [130, 22, 14], [131, 14, 20], [132, 16, 14], [133, 122, 12], [134, 118, 22], [135, 124, 13], [149, 24, 22], [150, 28, 30], [151, 34, 26], [152, 44, 12]], 'T');
      if (v === 'leave') {
        d.below([[84, 200], [6, 124], [6, 122], [5, 120], [5, 118], [6, 116], [6, 114], [9, 112], [12, 111], [8, 112], [7, 114]], 126, 'S'); d.runs([[111, 122, 12], [112, 113, 12], [114, 107, 8], [116, 101, 7], [118, 96, 5], [120, 91, 5], [122, 85, 5]], 'T');
        d.runs([[115, 128, 26], [116, 122, 32], [117, 130, 24], [118, 118, 36], [119, 124, 30], [120, 112, 42], [121, 108, 46], [122, 116, 38], [123, 104, 50], [124, 100, 54], [125, 106, 48]], 's'); d.runs([[121, 118, 14], [124, 122, 12]], 'S');
        for (const [x, y, w] of [[78, 146, 4], [87, 144, 4], [92, 140, 4], [101, 138, 4], [104, 134, 3], [112, 132, 3], [112, 128, 3], [118, 126, 3], [117, 122, 2], [122, 120, 2], [121, 117, 2], [125, 115, 2]]) { d.box(x, y, w, w > 3 ? 2 : 1, 'u'); d.box(x, y - 1, w - 1, 1, 'T'); }
      } else if (v !== 'little') {
        d.runs([[138, 146, 8], [139, 141, 13], [140, 137, 14], [141, 134, 14], [142, 131, 14], [143, 128, 14], [144, 126, 13], [145, 123, 14], [146, 120, 15], [147, 117, 15], [148, 114, 16], [149, 110, 18], [150, 106, 20], [151, 101, 23], [152, 97, 25], [153, 93, 27], [154, 90, 28], [155, 88, 26], [156, 87, 20], [157, 88, 11]], 's');
        d.runs([[137, 146, 8], [138, 141, 5], [139, 137, 4], [140, 134, 3], [141, 131, 3], [142, 128, 3], [143, 126, 2], [144, 123, 3], [145, 120, 3], [146, 117, 3], [147, 114, 3], [148, 110, 4], [149, 106, 4], [150, 101, 5], [151, 97, 4], [152, 93, 4], [153, 90, 3]], 'T');
        d.runs([[145, 131, 6], [146, 127, 8], [149, 120, 8], [150, 115, 11], [153, 108, 12], [154, 101, 14], [155, 98, 10]], 'u');
      }
      d.runs([[140, 32, 42], [141, 28, 46], [142, 24, 50], [143, 21, 52], [144, 20, 50], [145, 22, 42], [146, 28, 28]], 'u');
      if (v === 'family' || v === 'again') d.runs([[140, 80, 40], [141, 78, 46], [142, 78, 50], [143, 80, 51], [144, 84, 47], [145, 90, 34], [146, 98, 14]], 'u');
      if (v === 'family') d.runs([[153, 64, 25], [154, 61, 30], [155, 63, 25], [156, 68, 12]], 'u');
      if (v === 'little') d.runs([[140, 82, 30], [141, 80, 36], [142, 80, 40], [143, 82, 38], [144, 86, 30], [145, 94, 14]], 'u');
      if (v === 'again') {
        d.runs([[139, 84, 34], [140, 78, 48], [141, 74, 56], [142, 72, 60], [143, 71, 62], [144, 71, 61], [145, 73, 57], [146, 77, 49], [147, 83, 37], [148, 92, 20]], 'a'); d.runs([[140, 86, 10], [141, 76, 9], [143, 122, 8], [144, 74, 12], [145, 104, 22], [146, 82, 18], [147, 96, 14]], 'A'); d.runs([[142, 124, 6], [145, 110, 8], [146, 86, 6]], 'T'); d.runs([[144, 90, 9], [142, 74, 4]], '3');
        d.runs([[138, 88, 26], [139, 80, 5], [140, 74, 5], [141, 71, 3], [145, 70, 3], [146, 73, 5], [147, 78, 6], [148, 85, 8], [149, 93, 19], [148, 112, 7], [147, 119, 6]], 'T');
      }
      d.below([[24, 161], [18, 162], [30, 164], [34, 163], [28, 162], [20, 160]], 'u'); d.below([[30, 166], [26, 168], [44, 169], [32, 167], [22, 165]], 'z'); d.below([[30, 226], [24, 229], [40, 231], [34, 228], [26, 225]], 'Z');
    },
    live(d, t, V, vary, o) {
      const v = of(vary), a = K.life(t, 1, o.poke), n = beat(o, t, .9, 6);
      if (n === 2 || n === 5) d.stars(n > 2 ? [[66, 24], [58, 128]] : [[71, 138], [52, 44]], n > 2 ? '3' : '2');
      if (v === 'leave') {
        const k = t % 3.4, wink = k < .8 || k > 1.1 && k < 1.35 || k > 1.65 && k < 1.9 ? 2 : 0, bow = beat(o, t, .7, 6) === 3 ? 1 : 0; if (!o.calm || t === 0) a.shut = Math.max(a.shut, wink);
        d.art(120, 98, LITTLE); d.art(125, 95 + bow, CAP); d.art(122, 84 + bow, PACK);
      }
      const y = d.me(52, 142, { up: a.up, shut: a.shut, gourd: 0, big: v === 'again', lx: 4, ly: v === 'leave' ? -1 : 1, glow: { e: [[2, 32, 2], [3, 33, 2]], x: [[4, 35, 1], [5, 36, 1], [6, 37, 1]] } });
      d.art(39, y - 6, HEAP);
      if (v === 'family') { const f = beat(o, t, .16, 24), h = f === 4 || f === 7 ? 1 : f === 5 || f === 6 ? 2 : 0; d.art(78, 114, SNOW); d.gourd(86, 109); d.art(66, 141 - h, LITTLE); d.art(70, 138 - h, CAP); }
      if (v === 'again') {
        const f = beat(o, t, .25, 9); d.art(78, 115, SNOW, { till: 143 }); d.art(74, 126, LUMP[0]); d.art(106, 118, LUMP[1]); d.art(98, 131, LUMP[2]); d.gourd(88, 111, { flip: 1 });
        d.box(112, f < 4 ? 135 + f * 2 : 135, 1, 2, 'a'); if (f === 4 || f === 5) d.runs(f < 5 ? [[143, 108, 9]] : [[142, 105, 6], [144, 112, 7]], 'T'); d.art(130, 135 - (f === 8 ? 1 : 0), LUMP[0]);
      }
      if (v === 'little') { const z = K.life(t, 1).up; d.art(80, 124 - z, BRO, a.shut ? { swap: { 1: 'b' } } : {}); if (a.shut) d.runs([[132 - z, 84, 4], [132 - z, 95, 4]], '1');
         d.gourd(82, 120 - z); d.snow(o.calm ? 0 : Math.max(0, t - 2), 'T', { fall: 5, wind: -1, no: (x, y) => y > 158 || y > 108 && y < 146 && x > 30 && x < 108 }); }
    }
  });
})();
