(() => {
  const { K } = YUT;
  const HORNS = `
    cc.......cc...
    cc..c....cc..c
    .cc.c.....cccc
    .sccc......scc
    ..scc......sc.
    ...sc......sc.
    ...sc......sc.`;
  const HEAD = `
    .......GGG................................
    .....GGGGGGgggggaaaaaagg..................
    ....mGGGGGggggggggggaaaaaa................
    ...mGGGkGggggggggggggggaaaa...............
    ....GGkkggggggggggggggggggaa..............
    ......kkgggggggggggggggggggaa.............
    ..GGG.kggggggggggggggggggggga.............
    .mGGGGkgggggggggggggggggggggga...aaa......
    mGGGGGkgggggggggggggggggggggggaaaaggaa....
    .GGGkkkgggggggggggggggggggggggggkgggkgaa..
    ..kkk.kgggggggggggggggggggggggggggggggga..
    ...GG.kgggggggggggggggggggggggggggggggggg.
    ..mGGGkkggggmmmggggggggggggggggggggggggk..
    .mGGGGkkgggmmmmmggggggkgggggggggggkkkkk...
    ..GGGGkkgggggggggggggggkkkkkkkkkkkscs.....
    ...kkk.kkgggggggggggccccccccccccccss......
    ........kkggggggggcccccccccccccsss........
    ........kgggggggcccccssssssssss...........
    .......kkggggggccccss.....................
    .......kgggagggcccss......................
    .......kggkkgggcccs.......................
    .......kgggggggcccs.......................
    .......kggggagggcccs......................
    .......kgggkkgggccss......................
    ......kkggggggggcccs......................
    ......kggaagggggccccs.....................
    ......kgkkgggaggggccss....................
    ......kggggggkkggggccs....................
    ......kgggggggggggggccs...................
    ......kggaaggggaaggggccs..................
    ......kgkkggggkkgggggcccs.................
    ......kkgggggggggggggggccs................
    ......nkkggggggggggggggcccs...............
    ......nnkkkgggggggggggkkccss..............
    .......nnnkkkkggggggkkkkkcss..............
    .........nnnnnkkkttkkknnnkss..............`;
  const HUMP1 = `
    ....m.............
    ....Gm............
    aaa.GGk...m.......
    gaaaGGk...Gm......
    gggggaaa..GGk.....
    gggggggaaaGGk.....
    gkggkgggggggaa....
    ggkkggkggkggggaa..
    ggggggggkkggggggaa
    kkggggggggggggggkk
    nkkkgggttggggkkknn
    ..nnkkkkkkkkknnn..`;
  const HUMP2 = `
    ................gggggggggggggggggggggggggaa.
    .........m...aagggggggggggggggggggggggggggga
    .........Gm.aggggggggggggggggggggggggggggggg
    ...m....GGkaaggggggggggggggggggggggggggggggg
    ...Gm...GGkagggggggggggggggggggggggggggggggg
    ..GGk..kGGgggggggggggggggggggggggggggggggggg
    ..GGk.agGggggggggggggggggggggggggggggggggggg
    .kGGgaaggggggggggggggggggggggggggggggggggggg
    .kGgaggggggggggggggggggggggggggggggggggggggg
    aggggggggggggggggggggggggggggggggggggggggggg
    kggggggggggggggggggggggggggggggggggggggggggg
    nkkggggggggggggggggggggggggggggggggggggggggg
    nnkkkkggggggttggggggggggggggggggttggggggkkkk
    .nnnnkkkkkkttttkkkkkkkkkkkkkkkttttkkkkkknnnn`;
  const DRG = `
    ........m........
    a.......Gm.......
    aaa.....GGm......
    gaaaa...GGk..m...
    ggggaaaaGGk..Gm..
    ggggggggaaag.GGm.
    kgggkggggggaaGGk.
    gkkkgkkkgggggaGkg
    gaagggaagggggggaa
    gggkgggkgggkgggkk
    nggkkkggkkkggggkk
    nngggggggggggkkkn
    kknggttgggggkkknn
    .nnnkkkttkkknnnn.`;
  const CARP = `
    .........WW...............
    .........OwWW.WW..........
    .........OfwwWwwW.WW......
    ........YOfwfwwfwWwwW.WW..
    ........YOffwffwwfwwWWwWW.
    .......YOOffrrcccsrwwww...
    .....YYOOffrrrccccsrrrrw..
    ....YOOOfrrrrrrcccssrrrww.
    ...YOOffwfrrwrrccscsrwrww.
    ..OOOffffwwwrrcccsssrrwwwW
    ..OOfffrrrrrrccscccsrrrwwW
    .OOffwfrrwrrrcccssssrwrwwW
    .OOfffwwwrrrccccccsrrrwwWp
    fOffrrrrrrrrrcccssrrrwwWWp
    ffrrwrrrwrrrrrccsrwrrwwWpp
    wfrrrwwwrrrrwrcccsrwwwWWpp
    .wwfrrrwWttwwssswWWttWppp.`;
  const TAIL = `
    YYO........OOf
    OYOf......fOff
    wOffr....rffrw
    .wOwfr..rfwrw.
    .WfOwfrrfwrrw.
    ..wfOwffwrrW..
    ..WwffwwrrwW..
    ...WOfrrrwW...
    ....OfrrwW....
    ....OfrrwW....
    ...OffrrwW....
    ...OfrrwWp....
    ..OffrrwWp....
    ..frrrwWtp....
    ..WrwwWtp.....`;
  const SCALE = ['k..k\n.kk.', 'kaak\n.kk.'];
  const HUMP3 = `
    ........m.................
    ........Gm.....m..........
    ...m....GGm....Gm.........
    ...Gm..aGGkaa..GGm...m....
    ...GGmaagggggaaGGk...Gm...
    ...GGkagggggggggaaa..GGm..
    ..aagggggggggggggggaaGGk..
    .aagggggggggggggggggggak..
    .agggggggggggggggggggggga.
    agggggggggggggggggggggggga
    ggggggggggggggggggggggggka
    kggggggggggggggggggggggggk
    kkgggggggggggggggggggggkkk
    nkkggggttgggggggttgggkkknn
    .nnkkkkttkkkkkkkttkkkknnn.`;
  const FAN = `
    ............m..
    .....m......Gm.
    .....Gm....GGm.
    .m...GGm..GGGk.
    .Gm..GGGkGGGk..
    .GGm.kGGGGGkGG.
    .kGGGkGGGGkGGk.
    ..kGGGGGGGGGk..
    ...kkGGGGGkk...`;
  const STALK = `
    ....kaggggk....
    ....agggkk.....
    ...agggkk......
    ...agggk.......
    ..agaggk.......
    ..agkkgk.......
    ..aggggk.......
    ..kggggkk......
    ..nkggkkn......`;
  const NUB = `
    ..c..
    .cc..
    .ccs.
    .ccs.
    .ccs.
    mcssm
    mmmmm`;
  const BITE = `
    ..kkk.kgggggggggggggggggggggggggggggggga..
    ...GG.kggggggggggggggggggggggggggggggggga.
    ..mGGGkkggggmmmgggggggggggggggggggggggggk.
    .mGGGGkkgggmmmmmgggggggggggggGGGGGGGGGk...
    ..GGGGkkgggggggggggggggggggGk.............
    ...kkk.kkgggggggggggggggggGGk.............
    ........kkggggggggggggggggGGk.............
    ........kgggggggggggggggggGGk.............
    .......kkgggggccgggggggggggGGk............
    .......kgggagggcccccgggggggggGkk..........
    .......kggkkgggcccsccccggggggggGGk........
    .......kgggggggcccs.scccccgggggggGGGG.....
    .......kggggagggcccs..ssscccccuuuuuuuu....
    .......kgggkkgggccss......ssccccccccc.....
    ......kkggggggggcccs.........sssssss......
    ......kggaagggggccccs.....................`;
  const PEARL = `
    ....uuuuu....
    ..uuuuuuuuU..
    .uuuiiiuuuUU.
    .uuiiiiiuuUU.
    uuuiiiiiuuuUU
    uuuiiiiuuuuUU
    uuuuiiuuuuUUX
    uuuuuuuuuuUUX
    uuuuuuuuuUUUX
    .uUuuuuuUUUX.
    .UUUUUUUUUXX.
    ..UUUUUUXXX..
    ....XXXXX....`;
  const DROP = '.vv\nvvv\nvv.';
  const ARM = `
    ...c...c...............
    ..cc..cc..c............
    c.gg..gg.cc............
    ccggg.gg.gg............
    .gggggggggg............
    .cggggggggga...........
    cccgggmmgggaa..........
    .c.ggmmmgggggaaa.......
    ...kggmgggggggggaa.....
    ....kkgggggggggggga....
    ......kkggggggkkgggga..
    ........kkggkkggggggggg
    ..........kkgggggkkgggg
    ............nkkgggggggg
    ..............nnkkkgggg
    .................nnnkkk`;
  const FOOT = `
    .c...c...c..c.
    .cc..cc.cc.cc.
    aggg.ggggg.ggk
    agmga.gmmg.gmk
    agmgaggmmggmgk
    agggggggggggkk
    agggggggggggk.
    aggmmmmggggkk.
    agmmmmmmgggk..
    agmmmmmmggkk..
    .agmmmmgggk...
    .agggggggkk...
    ..aggggggk....
    ..aggggggk....
    ..aggggggk....
    ..aggggggk....
    ..kggggggk....
    ..kkggggkk....
    ..nkkggkkn....`;
  const BOAT = `
    ....j......
    ...ooj.....
    ..oooj.....
    ..oooj.b...
    .ooooj.bb..
    .ooooj.bb..
    .xxxxj.bbb.
    .....j.xxx.
    jjjjjjjjjjj
    .jjjjjjjjj.`;
  const GULL = ['h.......h\nHh.....hH\n.Hhh.hhH.\n...hhh...\n....H....', '.........\n..hh.hh..\n.hHhhhHh.\nhH.hhh.Hh\n....H....'];
  const PINE = `
    .....eeee.....
    ..eeeIIIIII...
    .eIIIIIIIIIII.
    ....IIxIIII...
    .eee..x.......
    eIIIIxx..eee..
    IIIIIIxxIIIIII
    ..II...xIIIII.
    .......xx.....
    ........x.....
    .......xx.....`;
  const DRAGONFLY = ['.....RR.....\n.uuu.RR.uuu.\nuuuuuRRuuuuu\n.....RR.....\n.uuuuRRuuuu.\nuuu..RR..uuu\n.....R......\n.....R......\n.....R......\n.....R......', 'uu...RR...uu\nuuuu.RR.uuuu\n..uuuRRuuu..\n.....RR.....\n..uuuRRuuu..\nuuuu.RR.uuuu\n.....R......\n.....R......\n.....R......\n.....R......'];
  const ZZZ = ['.u.\nuiu\n.u.', '.uuu.\nui..u\nu...u\nu...u\n.uuu.', '..uuu..\n.u...u.\nu.i...u\nu.i...u\nu.....u\n.u...u.\n..uuu..', '...uuu...\n.uu...uu.\n.u.ii..u.\nu.i.....u\nu.......u\nu.......u\n.u.....u.\n.uu...uu.\n...uuu...'];

  const P = {
    1: '174a5a', 2: '22706f', 3: '46988a', 4: '9ccaa0', 5: 'f6d199', 6: 'ffeec2', B: '2f8079', C: 'f3a981',
    S: '22706f', D: '174a5a', Z: '103846', L: '4fa58f', A: 'aedcac', V: '2f5c86', t: '4fa58f',
    E: 'f9c58c', M: 'ffe9b8', R: '7d3350', q: 'c9604a', z: '2f7d5a',
    a: 'd2cf6a', G: 'b2d793', g: '5f8f45', k: '2c5f45', n: '1c3f52', m: 'f0967a', 9: 'f6f4ea', c: 'fdeacb', s: 'eba98c',
    Y: 'ffd27a', O: 'f0843c', f: 'e25a30', r: 'cf3329', w: '9b2038', W: '741a42', p: '4a1c4c'
  };
  const TIME = {
    sea: { 1: '1a4aa0', 2: '1f6bbf', 3: '2f97cf', 4: '4fbcd0', 5: '7ad3cb', 6: 'b2e8cc', B: 'fff5da', C: '9fe0d0', S: '1787a6', D: '15659a', Z: '173f78', L: '58cdbe', A: 'd8f6cf', V: '1f56a8', t: '58cdbe', E: 'ffe08a', M: 'fffbe0', z: '2a9a78', q: 'f5b04a',
      a: 'e6e070', G: 'c4e88f', g: '58a046', k: '257055', n: '14486c', m: 'ff9a7a', Y: 'fffbe0', O: 'ffd84f', f: 'ffe078', r: 'ffe9a0', h: 'fff5da', H: '8fd4d4', o: 'f2a03f', b: 'f0703a', x: 'c05a34', j: '5a2c3c', F: 'fff5da', Q: '9fe0d0', s: 'f0ac84' },
    horn: { 1: '34184c', 2: '64235c', 3: 'a2305a', 4: 'dc5647', 5: 'f7924a', 6: 'ffcc6a', B: '7d2a5e', C: 'ffb060', S: '6b2a5e', D: '4b1f52', Z: '351640', L: 'b8486a', A: 'ffb488', V: '37307c', t: 'b8486a', E: 'ffab54', M: 'ffe08c', q: 'e2553f', z: '3f6a58',
      a: 'f4bd4c', G: 'b7c864', g: '5a8c44', k: '2b5c50', n: '2a2450', m: 'ff8a5f', Y: 'fffbe0', O: 'ffe48a', f: 'ffeaa6', r: 'fff2c2', j: '34184c', s: 'f0a070', h: 'fffbe0' },
    pearl: { 1: '0e133a', 2: '141f55', 3: '1b3072', 4: '22498c', 5: '2a6a98', 6: '3f8f9a', B: '1f2a6a', C: '5f86c8', S: '17377a', D: '122659', Z: '0e1a42', L: '3b7cb4', A: '8fd8cc', V: '46358c', t: '3b7cb4', E: 'e4d8a0', M: 'fbf5d2', q: '5fa0a0', z: '1f7a72',
      a: '8fd8a0', G: '66b8a0', g: '2f8068', k: '1c5264', n: '162a5a', m: 'e88a9a', c: 'f0ecc8', s: '8fb8a8', r: 'fbf5d2', O: 'e4d8a0', y: 'fff2b0', u: 'ffd35a', i: 'fff2b0', U: 'f28f35', X: 'c04a3a', v: '8fd8cc', H: '2c2c74', I: '5a3474', J: '9a4a5e', },
    doze: { 1: '86cba4', 2: 'a6dcae', 3: 'c8eab6', 4: 'e6f1c0', 5: 'f7efbe', 6: 'fff6d4', B: 'fff6d4', C: '7fd0c0', S: '1f8a72', D: '176a68', Z: '124a50', L: '57b98a', A: 'c6f0b8', V: '1d5f86', t: '57b98a', E: 'f8e58a', M: 'fffbe0', q: 'f0b45a', z: '3f9a4e',
      a: 'e2dc6a', G: 'c8e288', g: '78a03c', k: '3a6e3c', n: '1c4c50', m: 'f58f6a', Y: 'fffbe0', O: 'ffc84a', f: 'ffdf7a', r: 'ffeaa0', H: '4aa07a', I: '1f6a5a', J: '124a50', e: '8cc65a', x: '74433f', F: '7cc08a', R: 'd8402f', u: 'c6f0e0', i: 'fffbe0' }
  };
  const INK = {
    sea: { head: 'fff5da', mark: 'fff6d4', name: 'fff5da', say: 'a8e4d4', btn: '1c62a0', btnText: 'fff6d4', icon: 'fff5da' },
    horn: { head: 'f0b48a', mark: 'ffe6bc', name: 'ffe6bc', say: 'f0b48a', btn: '7a2f58', btnText: 'ffe6bc', icon: 'f0b48a' },
    pearl: { head: '9fc4d8', mark: 'fdf3cf', name: 'fdf3cf', say: '94d0c8', btn: '26408a', btnText: 'fdf3cf', icon: '9fc4d8' },
    doze: { head: '14504a', mark: '14504a', name: 'fff6d4', say: 'a6dcae', btn: '1f7a62', btnText: 'fff6d4', icon: '14504a' }
  };
  const PATH = [[161, 64, 28], [163, 60, 14], [163, 80, 16], [165, 66, 24], [167, 62, 11], [167, 78, 14], [169, 68, 18], [171, 64, 8], [171, 77, 11]], GLINT = [[161, 70, 14], [163, 63, 6], [165, 72, 10], [167, 81, 6], [169, 72, 7]], EDGE = [[163, 88, 8], [165, 66, 4], [167, 62, 4], [169, 82, 4], [171, 84, 4]];
  const LAP = [[0, 0, 0, 0, 0, 0], [1, -1, 2, -1, 1, -2], [-1, 1, -1, 2, -2, 1]], lap = (L, n) => L.map(([y, x, w]) => [y, x + LAP[n][(y - 161 >> 1) % 6], w]);
  const eyes = (d, x, y, c = '9') => { d.box(x + 14, y + 12, 3, 4, c); d.box(x + 22, y + 12, 3, 4, c); };

  const HALO = { H: [[30, 121, 22, 3], [22, 124, 38, 3], [17, 127, 48, 4], [14, 131, 54, 14], [17, 145, 48, 5], [21, 150, 40, 4], [28, 154, 28, 4]], I: [[32, 126, 19, 3], [26, 129, 31, 3], [23, 132, 37, 13], [26, 145, 31, 4], [31, 149, 21, 3]], J: [[34, 131, 15, 2], [31, 133, 21, 3], [29, 136, 25, 8], [31, 144, 21, 3], [35, 147, 13, 2]] };
  const H = HEAD.trim().split('\n').map(q => q.trim()), HEADP = [...H.slice(0, 10), ...BITE.trim().split('\n').map(q => q.trim()), ...H.slice(26)];

  YUT.scene('dragon', {
    pal: v => ({ ...P, ...TIME[v] }), focus: [77, 98], ink: v => INK[v] || { head: '9ccaa0', mark: 'ffeec2', name: 'fdeacb', year: 'f6f4ea', say: '9ccaa0', btn: '22706f', btnText: 'ffeec2', icon: '9ccaa0' },
    frames: 3, frame: t => t < 2 ? 0 : [1, 0, 2, 0][Math.floor((t - 2) / .7) % 4],
    back(d, V, v, n) {
      const sea = v === 'sea', horn = v === 'horn', pearl = v === 'pearl', doze = v === 'doze', own = !TIME[v];
      d.fill('1');
      d.below([[22, 38],[16, 36],[12, 35],[30, 37],[20, 39],[26, 36],[28, 34]], 113, '2');
      d.below([[18, 60],[26, 58],[14, 60],[24, 61],[18, 59],[22, 57],[32, 55]], 113, '3');
      d.below([[30, 74],[18, 72],[22, 73],[16, 75],[24, 72],[26, 70],[18, 71]], 113, '4');
      d.below([[14, 86],[26, 85],[20, 83],[34, 82],[22, 84],[20, 86],[18, 87]], 113, '5');
      d.below([[24, 99],[18, 97],[16, 95],[38, 93],[18, 95],[22, 97],[18, 99]], 113, '6');
      d.runs([[41, 30, 26],[42, 40, 9],[45, 96, 34],[46, 108, 16],[52, 8, 22],[53, 14, 9]], '1'); d.runs([[33, 60, 24],[34, 70, 8],[30, 118, 20]], '2');
      d.runs([[64, 34, 30],[65, 44, 12],[66, 104, 20]], '2'); d.runs([[54, 58, 24],[55, 64, 10]], '3'); d.runs([[78, 86, 34],[79, 98, 14]], '3'); d.runs([[69, 20, 16],[68, 66, 14]], '4'); d.runs([[89, 18, 22],[90, 26, 8],[91, 112, 26]], '4'); d.runs([[80, 40, 18]], '5');
      if (!doze) {
        d.runs([[57, 126, 14],[58, 120, 26],[59, 116, 38],[60, 110, 44],[61, 104, 50],[62, 110, 44],[63, 118, 36]], 'B'); d.runs([[58, 128, 6],[59, 124, 4]], '3'); d.runs([[62, 106, 9],[63, 112, 14],[64, 120, 20],[63, 132, 10],[65, 134, 20]], 'C'); d.runs([[64, 124, 8],[65, 140, 8]], '5');
        d.runs([[75, 0, 16],[76, 0, 28],[77, 0, 34],[78, 0, 42],[79, 0, 36],[80, 6, 18]], 'B'); d.runs([[76, 8, 7]], '3'); d.runs([[79, 30, 10],[80, 20, 16],[81, 8, 18],[80, 0, 7]], 'C'); d.runs([[81, 12, 8],[80, 26, 5]], '5');
      }
      if (doze) { d.below([[34, 100], [8, 104], [10, 106], [12, 105], [26, 107], [12, 105], [9, 103], [43, 100]], 113, 'F'); d.runs([[104, 34, 8], [106, 44, 9], [105, 54, 10], [107, 66, 9], [107, 84, 7], [105, 92, 11], [103, 104, 7]], 'e'); d.runs([[111, 46, 16], [112, 38, 40], [110, 98, 12], [111, 92, 22], [112, 84, 30]], 'I'); }
      [8, 13, 17, 20, 22, 24, 25, 26, 27, 28, 28, 29, 29, 29, 29, 29, 29, 28, 28, 27, 26, 25, 24, 22, 20, 17, 13, 8].forEach((w, j) => d.box(77 - (w >> 1), 85 + j, w, 1, 'r'));
      if (pearl) d.runs([[90, 68, 7],[91, 66, 10],[92, 66, 11],[93, 67, 8],[97, 80, 6],[98, 78, 9],[99, 79, 7],[103, 69, 5],[104, 68, 8],[105, 70, 5],[88, 82, 4],[89, 81, 6]], 'O');
      else { d.runs([[100, 63, 9],[100, 83, 7],[101, 63, 28],[102, 64, 26],[103, 64, 26],[104, 65, 25],[105, 65, 24],[106, 66, 22],[107, 67, 20],[108, 68, 17],[109, 69, 16],[110, 71, 12],[111, 73, 8]], 'f'); d.runs([[105, 65, 6],[106, 66, 14],[107, 67, 20],[108, 68, 17],[109, 69, 16],[110, 71, 12],[111, 73, 8]], 'O'); d.runs([[108, 71, 9],[109, 72, 8],[110, 74, 5]], 'Y'); }
      d.runs([[96, 40, 18],[97, 48, 14],[92, 94, 24],[93, 100, 12],[103, 94, 18],[89, 8, 18]], '5'); if (own || horn) d.runs([[94, 84, 10],[102, 56, 12]], own ? 's' : '5'); d.runs([[104, 36, 14],[108, 104, 22],[109, 14, 20]], '5'); if (!pearl) d.runs([[95, 8, 18],[96, 126, 22]], 'M');
      if (own || pearl || horn) {
        d.stars([[8, 20, 1],[15, 118, 1],[19, 52, 1],[24, 136, 1],[27, 10, 1],[12, 88, 1],[5, 143, 1],[30, 96, 1]], 'M'); d.stars([[18, 33, 1],[6, 64, 1],[22, 109, 1]], '3');
        d.stars([[-6, 26], [-14, 70], [-22, 118], [-9, 140], [-31, 44], [-40, 96], [-52, 20], [14, -12], [28, -30], [2, -24], [10, 172], [26, 186], [-4, 164]], 'M'); d.stars([[-18, 100], [-27, 12], [20, 166], [36, -18]], '3');
      }
      if (pearl) { d.stars([[43, 18], [49, 72], [44, 104], [55, 36], [52, 143], [67, 88], [70, 12], [73, 128], [48, -20], [62, 170]], 'M'); d.stars([[50, 122], [59, 58], [64, 24], [80, 108], [84, 34], [82, 140]], '5'); }
      if (sea) {
        d.below([[14, 106], [5, 102], [8, 99], [6, 101], [5, 105], [6, 109], [50, 113], [8, 110], [3, 106], [4, 102], [3, 97], [5, 92], [4, 89], [8, 87], [5, 90], [3, 94], [6, 96], [5, 93], [6, 97]], 113, 'F');
        d.runs([[92, 112, 7], [93, 111, 4], [97, 119, 9], [98, 116, 14], [99, 122, 5], [100, 138, 10], [101, 134, 9], [104, 106, 10], [105, 108, 18], [106, 116, 8], [108, 128, 26], [109, 122, 14], [110, 96, 20], [111, 102, 34], [112, 98, 56], [104, 18, 9], [106, 6, 14], [107, 0, 12], [110, 14, 18], [111, 0, 26], [112, 0, 36]], 'Q');
        d.art(131, 104, BOAT);
      }
      if (horn) for (const [x, y] of [[116, 72], [122, 69], [122, 75], [129, 67], [128, 78], [-14, 60], [-21, 56]]) { d.box(x, y, 1, 1, 'j'); d.box(x + 1, y + 1, 1, 1, 'j'); d.box(x + 2, y, 2, 1, 'j'); }
      if (doze) {
        d.below([[16, 58], [7, 60], [5, 70], [6, 73], [3, 86], [5, 90], [3, 103], [66, 113], [3, 104], [4, 92], [4, 88], [5, 76], [6, 72], [6, 62], [15, 60]], 113, 'H', { l: [[7, 56], [12, 52], [6, 58], [30, 50]], r: [[8, 56], [11, 53], [7, 57], [30, 49]] });
        for (const [x, y, w, h] of [[2, 58, 4, 9], [12, 58, 3, 12], [21, 62, 2, 14], [26, 74, 2, 16], [31, 88, 3, 14], [35, 96, 2, 17], [116, 98, 2, 15], [121, 90, 2, 23], [132, 74, 2, 16], [138, 64, 3, 13], [146, 60, 3, 9]]) d.box(x, y, w, h, 'I');
        for (const [x, y, w, h] of [[15, 58, 1, 5], [22, 60, 1, 6], [27, 70, 1, 9], [33, 73, 1, 8], [36, 86, 1, 7], [41, 90, 1, 10], [112, 104, 1, 6], [115, 92, 1, 8], [119, 88, 1, 9], [123, 76, 1, 8], [128, 72, 1, 8], [134, 62, 1, 9]]) d.box(x, y, w, h, 'e');
        d.runs([[56, -7, 6], [52, -19, 11], [50, -46, 18], [56, 154, 7], [53, 162, 10], [49, 180, 16], [58, 0, 15], [60, 16, 6], [70, 23, 4], [73, 28, 5], [86, 34, 3], [90, 37, 4], [104, 112, 3], [92, 115, 4], [88, 119, 4], [76, 123, 5], [72, 128, 6], [62, 134, 6], [60, 140, 14]], 'e');
        d.below([[9, 72], [6, 75], [4, 86], [6, 90], [3, 100], [4, 104], [90, 113], [4, 105], [5, 98], [4, 88], [7, 84], [5, 74], [7, 70]], 113, 'I', { l: [[8, 70], [10, 63], [12, 74], [25, 60]], r: [[6, 67], [12, 74], [10, 64], [25, 61]] });
        for (const [x, y, w, h] of [[3, 80, 3, 14], [9, 86, 3, 20], [16, 94, 3, 12], [22, 100, 3, 13], [27, 106, 3, 7], [130, 104, 3, 9], [137, 92, 3, 14], [143, 88, 3, 10], [149, 80, 3, 22], [-8, 70, 3, 26], [-17, 78, 3, 20], [-28, 80, 3, 25], [-37, 70, 3, 18], [158, 78, 3, 18], [170, 84, 3, 22], [180, 70, 3, 26], [190, 72, 3, 18]]) d.box(x, y, w, h, 'J');
        d.runs([[72, 0, 9], [63, -18, 9], [74, -30, 8], [74, 160, 9], [64, 172, 8], [61, 184, 14], [60, -44, 13], [75, 9, 6], [86, 15, 4], [90, 19, 6], [100, 25, 3], [104, 28, 4], [105, 122, 4], [98, 126, 5], [88, 131, 4], [84, 135, 7], [74, 142, 5], [70, 147, 7]], 'H');
        d.box(140, 75, 5, 38, 'u'); d.box(144, 76, 1, 37, 'L'); d.box(139, 78, 1, 12, 'J'); d.runs([[73, 141, 4], [74, 140, 5]], 'u');
        d.stamp([[6, 48], [-5, 62], [134, 50], [-17, 42], [163, 43], [-40, 40]], PINE); d.art(143, 60, PINE, { flip: 1 }); d.art(16, 80, PINE, { flip: 1 }); d.art(118, 82, PINE);
      }
      d.box(d.x0, 113, V.W, d.y1 - 113, 'S'); d.runs([[113, 0, 30],[113, 96, 58]], 'L'); d.runs([[113, 44, 14],[113, 99, 18],[113, 130, 12]], 'E');
      d.box(d.x0, 144, V.W, 4, 'D'); d.runs([[144, 120, 9],[145, 124, 5],[147, 90, 6],[147, 136, 8],[144, 0, 7],[147, 44, 8]], 'S'); d.runs([[148, 108, 10],[148, 130, 16],[149, 133, 9],[148, 0, 5],[143, 46, 10]], 'D');
      d.runs([[123, 122, 16],[124, 130, 8],[118, 4, 14],[119, 10, 6],[139, 100, 7]], 'V');
      const w = n === 1 ? 2 : n === 2 ? -1 : 0;
      d.runs([[117, 104 + w, 12],[121, 38, 14],[122, 44, 6],[130, 108 - w, 13],[131, 114, 5],...(sea ? [] : [[135, 137, 13], [136, 144, 6]]),[150, 146, 8],[151, 149, 5],[152, 132, 2]], 'L');
      d.runs([[130, 111 - w, 4], ...(sea ? [] : [[135, 142 + w, 4]]), [121, 42, 4]], 'E'); d.runs([[130, 112 - w, 2],[121, 43, 2]], 'M'); d.runs([[131, 117, 2], ...(sea ? [] : [[136, 147, 3]]), [151, 151, 3],[122, 48, 2]], 'A');
      d.runs([[122, -30, 14], [123, -26, 6], [138, -20, 9], [128, 164, 13], [129, 170, 5], [143, 176, 10]], 'L'); d.runs([[122, -26, 4], [128, 168, 4]], 'E'); d.runs([[132, -34, 10], [118, 172, 12]], 'V');
      if (pearl) for (const c in HALO) for (const [x, y, w, h] of HALO[c]) { const e = c !== 'I' && n === 1 ? 1 : 0; d.box(x - e, y, w + e * 2, h, c); }
      d.below([[8, 160],[36, 161],[10, 162],[56, 163],[10, 162],[16, 161],[18, 163]], 'D'); d.below([[20, 214],[26, 217],[30, 219],[34, 217],[24, 215],[20, 212]], 'Z');
      d.runs([[163, 112, 10],[164, 114, 5],[166, 144, 8],[170, 97, 11],[171, 102, 5],[168, 4, 14],[169, 10, 7], [180, -34, 18], [181, -28, 7], [193, 168, 20]], 'S');
      d.runs([[202, -30, 11], [184, 172, 9]], 'V'); d.runs([[166, 147, 3],[170, 100, 4],[168, 8, 4]], 'L'); d.runs([[170, 101, 1],[168, 9, 2]], 'E');
      d.runs([[210, 60, 18],[211, 66, 8],[222, 10, 12],[226, 112, 16],[227, 118, 7],[238, 40, 10],[246, 124, 9],[254, 16, 14],[262, 86, 12]], 'D');
      if (own) { d.runs([[161, 112, 8],[161, 123, 5],[162, 115, 11],[163, 111, 4],[163, 121, 7],[164, 117, 6],[165, 113, 3],[165, 123, 4],[167, 118, 4],[161, 138, 4],[163, 139, 5],[165, 138, 3]], 'R'); d.runs([[161, 114, 3],[162, 119, 4],[164, 119, 2],[163, 140, 2]], 'q'); }
      else d.runs([[161, 110, 14], [162, 117, 8], [163, 108, 9], [164, 121, 6], [161, 134, 7], [163, 137, 5], [165, 114, 6]], 'z');
      d.runs([[161, 8, 16],[162, 12, 18],[164, 10, 12],[166, 14, 8],[161, 48, 14],[162, 92, 12],[163, 46, 10],[164, 94, 8],[161, 34, 8]], 'z');
      d.runs(lap(PATH, n), 'E'); d.runs(lap(GLINT, n), 'M'); d.runs(lap(EDGE, n), 'q');
      if (pearl) { d.runs([[160, 30, 22], [162, 34, 16], [164, 32, 9], [164, 44, 7], [166, 36, 10], [169, 38, 6]], 'U'); d.runs([[160, 36, 10], [162, 39, 7], [166, 39, 4]], 'u'); }
      if (!sea && !doze) d.art(29, 147, HUMP1); d.art(46, 144, HUMP2); d.art(90, 144, DRG);
      if (own) { d.art(4, 123, HEAD); d.art(14, 117, HORNS); eyes(d, 4, 117); d.art(106, 141, CARP); }
      else d.art(106, 143, HUMP3);
      if (horn) { d.art(4, 123, HEAD); d.art(14, 117, NUB); d.art(22, 118, NUB); }
      if (pearl) { d.art(34, 134, PEARL); d.art(4, 123, HEADP); d.art(14, 117, HORNS); d.runs([[131, 39, 4]], 'u'); }
      if (sea) { d.art(8, 123, HEAD, { flip: 1 }); d.art(26, 117, HORNS, { flip: 1 }); d.art(1, 142, ARM); }
      if (doze) { d.art(0, 145, HEAD, { till: 158 }); d.art(10, 139, HORNS); }
      d.runs([[144, 60, 34], [145, 58, 37], [146, 62, 30]], 'k'); d.runs([[144, 66, 22], [145, 64, 26]], 'n');
      d.stamp([[58, 150, 1], [62, 150], [66, 150], [56, 153, 1], [60, 153], [64, 153], [78, 149, 1], [82, 149], [80, 152, 1], [84, 152], [76, 152]], SCALE);
      d.runs([[158, 104, 5],[158, 115, 3],[158, 126, 7],[158, 136, 7],[159, 108, 3],[159, 130, 6],[158, 86, 8],[159, 92, 6],[158, 6, 9],[159, 2, 7],[158, 34, 8],[159, 40, 6],[158, 50, 6],[158, 68, 9],[159, 60, 5]], 'A'); d.runs([[158, 110, 3],[158, 120, 4],[159, 133, 2],[160, 122, 3],[158, 14, 3],[158, 72, 4],[159, 44, 2]], 'M'); d.runs([[159, 112, 2],[159, 124, 4],[160, 136, 5],[159, 140, 3],[159, 72, 6],[160, 30, 6],[160, 96, 5],[159, 16, 5]], 'L');
    },
    live(d, t, V, v, o) {
      const a = K.life(t, 1, o.poke), q = o.calm || t < 2 ? 0 : t - 2, at = (sec, n) => Math.floor(q / sec) % n, wag = [0, 1, 1, 0, -1, -1][at(.5, 6)], tip = [0, 0, 1, 1][at(.7, 4)], b = q ? K.life(t, 8).shut : 0;
      const blink = (x, y) => { for (const X of [x + 14, x + 22]) { d.box(X, y + 12, 3, 4, 'g'); d.box(X, y + 12 + (b > 1 ? 2 : 1), 3, b > 1 ? 1 : 2, b > 1 ? 'k' : '9'); } };
      const two = (x, y, A, n, dx) => { const L = A.trim().split('\n'); d.art(x + dx, y, L.slice(0, n)); d.art(x, y + n, L.slice(n)); };
      if (TIME[v] && v !== 'sea') { d.art(135 + wag, 141, FAN); d.art(132, 149, STALK); }
      if (!TIME[v]) {
        two(135, 143, TAIL, 6, wag); d.runs([[134, 45], [135, 46], [136, 47], [137, 47], [138, 48 - tip], [139, 48 - tip], [140, 48 - tip], [141, 47 - tip]], 'c'); if (b) blink(4, 117);
      }
      if (v === 'sea') {
        d.runs([[131, 22, 5], [130, 23, 3], [132, 21], [132, 27], [131, 30, 5], [130, 31, 3], [132, 29], [132, 35]], 'c'); d.runs([[134, 10], [135, 9], [136, 8], [137, 8], [138, 7 + tip], [139, 7 + tip], [140, 8 + tip]], 'c');
        two(120, 139, FOOT, 4, [0, 0, 1, 0, 1, 0, 0, 0][at(.35, 8)]); d.art(138, 139, FOOT, { flip: 1, till: 158 });
        for (const [x, y, w] of [[24, 50, 0], [112, 72, 1]]) d.art(K.mod(x + 14 - V.x0 + Math.floor(q * (w ? 1.5 : 2.5)), V.W + 20) - 14 + V.x0, y, GULL[[0, 0, 0, 1, 0, 1][at(.3 + w * .1, 6)]]);
      }
      if (v === 'horn') {
        const up = [0, 0, 0, 0, 0, 1, 0][at(.8, 7)] ? 0 : -2; if (b) blink(4, 117 + up); else eyes(d, 4, 117 + up);
        const g = [0, 1, 2, 1][at(.4, 4)]; if (g < 2) for (const [x, y, k] of [[11, 118, -1], [13, 114, -1], [28, 118, 1], [26, 114, 1]]) { d.box(x + k * g, y - g, 1, 1, 'Y'); d.box(x + k * (g + 1), y - g - 1, 1, 1, 'Y'); }
      }
      if (v === 'pearl') { if (b) blink(4, 117); else eyes(d, 4, 117); const k = [0, 1, 2, 9, 9, 9][at(.35, 6)]; if (k < 9) { d.art(30 + k, 117 - k, DROP); d.art(36 + k, 121 - (k >> 1), DROP); d.box(25, 113 - k, 2, 3, 'v'); } }
      if (v === 'doze') {
        d.runs([[153, 13], [154, 14, 3], [153, 17], [153, 21], [154, 22, 3], [153, 25]], 'c'); const z = [2, 3, 3, 3, 2, 1, 0, 1][at(.55, 8)], r = z * 2 + 3; d.art(37, 153 - r, ZZZ[z]);
        d.art(15, 130, DRAGONFLY[at(3.1, 2) && at(.16, 2)]); const f = at(.12, 38); for (const [x, y, h] of [[141, 0, 9], [143, 14, 7], [142, 25, 6], [140, 19, 5], [141, 31, 4]]) { const Y = (y + f) % 38; d.box(x, 75 + Y, 1, Math.min(h, 38 - Y), 'i'); }
        d.runs(at(.3, 2) ? [[111, 138, 4], [111, 145, 3], [112, 137, 11], [113, 134, 16], [114, 138, 9]] : [[111, 139, 6], [112, 136, 12], [113, 135, 14], [114, 140, 6]], 'i');
      }
      const E = v === 'pearl' ? { '3b7cb4': [[0, 16, 5], [2, 9, 3], [3, 6, 2], [4, 35, 1]], '8fd8cc': [[1, 10, 3], [2, 7, 2]], 'c04a3a': [[13, 0, 1], [14, 0, 1], [15, 0, 2], [16, 0, 2], [17, 0, 1], [18, 0, 1], [19, 1, 1]] } : { x: [[0, 16, 5], [1, 29, 3], [2, 9, 3], [3, 6, 2], [4, 4, 1], [3, 32, 2], [4, 35, 1]], e: [[1, 10, 3], [2, 7, 2]] };
      d.me(77, 145, { up: a.up, shut: a.shut, lx: v === 'sea' ? 4 : 0, ly: v === 'doze' ? 1 : 0, glow: E });
    }
  });
})();
