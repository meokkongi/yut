(() => {
  const { K } = YUT;
  const BACK = { eyes: [[11, 20], [27, 20]], grow: 17, feet: 0, rows: `
    ............................KKKKKK............
    ............................KKKKKK............
    ............................KKKKKK............
    .............KKKKKK.........KKKKKK............
    .............KKKKKK.........KKKKKK............
    .............KKKKKK.........KKKKKK............
    .............KKKKKKKKKKKKKKKKKKKKKKKKK........
    ..........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.....
    ........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK....
    .......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...
    ......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..
    .....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..
    ....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.
    ....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.
    ....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.
    ...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.
    ...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.
    ...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..
    ...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..
    ...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj..
    ...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj..
    ...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj...
    ...jKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj...
    ...jKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj...
    ....jKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj....
    ....jKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj.....
    .....jKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKjj.....
    ......jjKKKKKKKKKKKKKKKKKKKKKKKKKKKKKjj.......
    .......jjKKKKKKKKKKKKKKKKKKKKKKKKKKKjj........
    .........jjjKKKKKKKKKKKKKKKKKKKKKjjj..........
    ............jjjjKKKKKKKKKKKKKjjjj.............` };
  const GOURD = `
    ...yyyyyyyyyyyyyyyyhhhhhhhhhhheee..
    x..yhhhhhhhhhhhheeeeeeeeeeeeeeeex..
    xx.hhhhhhheeeeeeeeeeeeeeeeeeeeoox..
    .xxhhhhheeeeeeeeeeeeeeeeeeeeoooxx..
    ..xxhhheeeeeeeeeeeeeeeeeeeooooxx...
    ....xhheeeeeeeeeeeeeeeeoooooxx.....
    ......xxeeeeeeeeooooooooxxxx.......
    ..........xxxxxxxxxxxxxxxx.........`;
  const FLY = `
    .............vvvvv..
    ..........vvvvvvvvv.
    ........vvvvssvvvvv.
    ..bbb.BBvvvvvvsvvv..
    .bbrrbBBBvvvvvvv....
    bbrrrrBBBbvvvbbbb...
    bbrrrrBBBbbbbbbbbb..
    .bbrrbBBbbbbbbbbbb..
    ..bbbbbbbbbbbbbbb...
    ...bb.bbb..bb.bb....
    ..bb..b.bb..b..bb...
    .bb...b..b..bb..b...`;
  const ROCK = `
    ........sssssss...........
    .....ssssssssssss.........
    ...sssssssssssssssSS......
    ..ssssssssssssssssSSS.....
    ..sssssssssssssssSSSSt....
    .SSssssSSSssssSSSaaSSat...
    .EESSSSEEaSSSSaaaaaattt...
    .EEEEEEEEaaaSaaaaaaattt...
    EEEEEEEEaaaaaaaaaaatttttt.
    EEEEEEEaaaaaaaaaaatttttttt
    EEEaaEEaaaaattaaaatttTTTTt
    EEaaaaaaaaattttaattttTTTTT
    aaaattaaaaaaaaaatttttTTTTT
    .aattttaaaaattttttTTTTTTT.
    ...TTTTTTTTTTTTTTTTTTT....`;
  const TUFT = [`
    ...L...
    L..LL.L
    LL.gLLg
    .LHgLH.
    ..HHH..`, `
    ..L..
    L.LL.
    .LgH.
    ..H..`, `
    LL.LL.
    .LLL..
    ..H...`];
  const DANDY = `
    ..YY..
    .YYYo.
    YYYYoo
    .YYoo.
    ..DH..
    ..D...
    L.D.L.
    .LDLL.
    ..DH..`;
  const VIOLET = [`
    .VV.
    VVVV
    .VY.
    ..H.
    .LH.`, `
    VV.
    VYV
    .H.`];
  const AZAL = [`
    ......AA........
    ....AAPPPP..A...
    ..AAPPPPPPPAPP..
    .APPPPQPPPPPPPP.
    APPPQQQPPAAPPPQQ
    PPPPPQPPAPPPPQQQ
    .PPQQPPPPPQQQQQ.
    ..DDQQDDQQQDDD..`, `
    ....AA....
    ..AAPPPP..
    .APPPPPPQ.
    APPQQPPPPQ
    PPPPPQQQQ.
    .QQDDQDD..`, `
    ..AAP...
    .APPPPQ.
    APPQPPPQ
    .QQQDQQ.`];
  const TURTLE = { pal: { l: 'ffc664', T: 'b96a36', u: '7a3f38', U: '5b2e3d', y: 'f0c27a', p: 'd9b45e', q: '9a6a40' }, rows: `
    .........llllllll.............
    ......lllTTTTuTTTlll..........
    ....llTTTTTTuTTuTTTTTT........
    ...lTTTuuuuuTTTTuuuuTTTT......
    ..lTTTuTTTTTuTTuTTTTuTTTT.....
    ..lTuuTTTTTTTuuTTTTTTuuTTT....
    .lTuTTuTTTTTuTTuTTTTuTTuTTu...
    .lTTTTTuuuuuTTTTuuuuTTTTTTu...
    .TTTTTuTTTTTuTTuTTTTuTTTTTU...
    UUTTTuTTTTTTTuuTTTTTTuTTTUU...
    .UUUUUUUUUUUUUUUUUUUUUUUUU....
    ...yyyyyyyyyyyyyyyyyyyyyy.....
    ....qyyyyyyyyyyyyyyyyyqqq.....
    ...................pppqq......
    ...................pppq.......
    ...................pppq.......` };
  const HIND = { pal: TURTLE.pal, rows: `
    ..ppppq.
    ..ppppq.
    .ppppqq.
    ppppqq..
    pppqq...` };
  const HEADT = { pal: { ...TURTLE.pal, K: '1a1426' }, rows: `
    ..ppp...
    .ppppp..
    .pppKpp.
    .ppppppp
    qpppppq.
    qqppq...` };
  const SPRAY = [`
    kkk................
    ..kkkl.............
    ....kkkkll.........
    ...llk.kkkkkll.....
    ..llkk...kkKKKkk...
    .llkk..ll...KKKKkk.
    .lkkK..lkkl.....KKK
    llkK...lkkkkl......
    lkkK...llkKKkkk....
    lkK.....lkkK.KKKk..
    lkK.....llkK...KKK.
    kK.......lkkK......
    kK.......lkkK......
    ..........lkK......
    ...........kK......`, `
    kk...........
    .kkll........
    .llkkkkl.....
    .lkk.kkkkkl..
    llkK...KKKkkk
    lkkK.l....KKK
    lkK..lkk.....
    lkK..llkkk...
    kK....lkKKkk.
    kK....lkK..KK
    .......kK....`, `
    .....l.......
    ....lk..ll...
    l...lkK.lkk..
    lk.llkK..lkk.
    llkllkK..lkkK
    .lkklkK.llkK.
    .lkkkkkklkkK.
    ..lkkkkkkkK..
    ...KkkkkKK...
    .....kKK.....
    .....kK......`];
  const CANES = [[[142, 74, 14], [142, 89, 17], [143, 107, 18], [143, 126, 20]], [[126, 66, 13], [126, 80, 16], [127, 97, 17], [127, 115, 26]], [[152, 64, 17], [152, 82, 19], [151, 102, 20], [151, 123, 22]]], FRONT = [[[135, 53, 14], [135, 68, 18], [134, 87, 21], [134, 109, 39]], [[148, 58, 15], [148, 74, 19], [149, 94, 23], [149, 118, 30]], [[122, 82, 12], [122, 95, 17], [121, 113, 35]], [[163, 50, 18], [163, 69, 22], [164, 92, 25], [164, 118, 30]], [[178, 62, 17], [178, 80, 22], [177, 103, 44]], [[188, 54, 20], [188, 75, 24], [189, 100, 46]]];
  const WING = { Y: 'ffd23f', O: 'f08a3c', K: '4a2a4a', W: 'fff3b8' };
  const FLIT = [{ pal: WING, rows: `
    KK...........KK
    KYYK..K.K..KYYK
    KYYYY..K..YYYYK
    KYWYYY.K.YYYWYK
    .YYWYYYKYYYWYY.
    .OYYYYYKYYYYYO.
    ..OOYYYKYYYOO..
    ...OYYYKYYYO...
    ..OYYYOKOYYYO..
    ..OYYO...OYYO..
    ...OO.....OO...` }, { pal: WING, rows: `
    ...KK.....KK...
    ..KYYKK.KKYYK..
    ..KYYY.K.YYYK..
    ..KYWYYKYYWYK..
    ...YWYYKYYWY...
    ...OYYYKYYYO...
    ....OYYKYYO....
    ....OYYKYYO....
    ...OYYOKOYYO...
    ...OYO...OYO...
    ....O.....O....` }];
  const BLUE = { B: '7fd2f0', b: '3f8fd0', W: 'fffbea', K: '4a2a4a' };
  const REST = [{ pal: BLUE, rows: `
    ...........KK.
    .........KKBBK
    .......KKBBBBK
    ..K...KBBBBWBK
    .K...KBBBWWBK.
    K.K.KBBBWWBBK.
    .KK.KBBBBBBK..
    .KKKBBBBBKKK..
    ..KKKbBBKBBBK.
    ...KKKbbBBWBK.
    ....KKKbbBBK..
    ....K.K.KKK...` }, { pal: BLUE, rows: `
    ..............
    ...........KKK
    .........KKBBK
    ..K....KKBBBBK
    .K...KKBBBWBBK
    K.K.KBBBBWWBK.
    .KK.KBBBWBBK..
    .KKKBBBBBKKK..
    ..KKKbBBKBBBK.
    ...KKKbbBBWBK.
    ....KKKbbBBK..
    ....K.K.KKK...` }];
  const BIG = { pal: { P: 'f07a9e', Q: 'bd4685', S: 'ffcabb', Y: 'ffd23f', O: 'f08a3c', H: '3b9060', L: '4aa552' }, rows: `
    ...PPP.PP..
    .PPPSPPPPP.
    .PSPPPPPPPQ
    PPPPYYYPPPQ
    PPPYYYYYPPQ
    .PPYYYYOPQ.
    .PPPOOOPPQ.
    ..QQPPQQQ..
    ....QH.....
    .....H.....
    ..L..H..L..
    ..HL.H.LH..
    ...HHHHH...` };
  const PALE = { Y: 'fffbea', O: 'f7a8b8', K: '7a4a7a', W: 'ffd9d0' };
  const YUCHAE = { pal: { Y: 'ffd23f', o: 'f08a3c', L: 'fff3b8', g: '4aa552', k: '1f6f52' }, rows: `
    .......LY...............LYo...
    ......LYYo...LY........LYYYo..
    ..LY..YYoYo.LYYo..LY...YYoYo..
    .LYYo..YYo.LYYoYoLYYo...YYo...
    .YYoYo.gY...YYYo.YYoYo...g.Y..
    ..YYo.Ygo.Yo.Yo...YYo.LY.gYo..
    Y..g...g..Y..g..Y..g.LYYog....
    Yo.g...g.....g.Yo..g.YYoYg....
    ...gg..g..LY.g.....g..Yo.g..k.
    k...g..g.LYYog.k..gg..g..g.kg.
    .k..g..g..Yo.g..k.g...g.gg.g..
    .gk.gg.gk.g.gg..gkg.k.g.g.kg..
    ..gk.g.ggkg.g.k..gg.gkg.gkg..k
    k..gkgk.gkg.gkg.k.gk.gg.gg..kg
    .k.gkkg.gkgkgkg.gkgk.gkkg.k.g.
    ..kgkkgkgkkgkkgkgkkgkgkkgkkg..` };
  const DAISY = [`
    .W.
    WYW
    .W.
    .H.`, `
    .WW.
    WYYW
    WYYW
    .WW.
    .H..
    .HL.`];
  const stem = (d, x, y, S, [lit, mid, dark], flip) => { let w = 3; for (const k of S) { if (k > 0) { w = +k; continue; } const s = { l: -1, r: 1, L: -2, R: 2, a: -1, b: 1 }[k] || 0; x += flip ? -s : s; y += k === 'a' || k === 'b' ? 1 : -1; d.box(x, y, w, 1, mid); if (w > 2) { d.box(x, y, 1, 1, lit); d.box(x + w - 1, y, 1, 1, dark); } } };
  const LIMB = [[127, 124, '5lululululu4luluuululu3luuluuluulu2uluuuluuulu1uuluuuul'], [130, 124, '5uuuruuuu4uuruuuuu3uuuluuuuuu2uuuruuuuuru1uuuuruuuuuuuuuluuuul'], [133, 124, '5rururururu4ruruuruu3ruuruuruu2uuruuuuuuu1uuuluuuururrurru'],
    [117, 106, '3LlLlL2LllLl1llul'], [112, 92, '2LlLlLl1lluu'], [131, 100, '3RrRr2rurr1ur'], [130, 90, '2lLllL1lul'], [146, 104, '2rRru1ru'], [148, 90, '2lulLl1luu']];
  const FRUIT = { pal: { r: 'd8362f', R: 'ff7a55', q: '9b2038', W: 'ffe3c4', x: '6a3430', l: '8aa83f' }, rows: `
    ....x.ll.
    ....xll..
    .rrrxrrq.
    rRRrrrrqq
    rRWrrrrqq
    rRrrrrrqq
    rrrrrrqqq
    .rrrrqqq.
    ..rrqqq..` };
  const LEAF = [`
    ..ll..
    .llkk.
    llkkk.
    .kk...`, `
    .jj...
    jjjoo.
    .joooo
    ...oo.`, `
    ...ll
    ..llk
    .llkk
    .lkk.
    .kk..`];
  const BASKET = { pal: { r: 'd8362f', R: 'ff7a55', q: '9b2038', W: 'ffe3c4', l: '8aa83f', e: 'd9a45a', E: 'f6cf9c', x: '9a5f3a', k: '6a3430' }, rows: `
    ........l...rr..........
    ...rrr..lrrrRrrq........
    ..rRRrrqrRRrrrqq.rrr....
    ..rRWrrqrRWrrrqqrRRrrq..
    .rrrrrqqrrrrrrqqrRrrrqq.
    EEEEEEEEEEEEEEEEEEeeeeee
    Eeexeeexeeexeeexeeexeexx
    .xEEEeExEEeExEeexeeexex.
    .EexEEexEEexEeexeeexexx.
    .xEEEeExEEeExEeexeeexex.
    ..eexEEexEeexeeexeexxx..
    ..xeEEexeEexeeexeexexk..
    ...eexeeexeeexeexxxkk...
    ....xxxxxxxxxxxkkkkk....` };
  const BEAD = `
    .w..
    .vv.
    wvvv
    vvvB
    .vB.`;

  const SHRUB = `
    ....k......k........
    .k..kk..k..kk...k...
    .kk.kKk.kk.kKk.kk...
    ..kkkKkkkK.kKkkkK..k
    k.kKkkKkKkkKKkkKk.kk
    kkkKKkKKKkkKKkKKkkkK
    .kKKKKKKKKKKKKKKKKK.
    ..KKKNKKKKNKKKNKKKK.
    .NNKNNNKNNNNNKNNNNN.`;
  const TIPS = [[136, 53, '4uuu3ururu2ururR1R'], [149, 58, '4uuuu3uuru2urur1R'], [122, 82, '4uuu3ulul2ulL1L'], [164, 50, '4uuu3uruu2urur1R'], [189, 54, '4uuu3uru2urur1R'], [179, 62, '4uuu3ulu2ulul1L']];
  function grove(d) {
    d.runs([[103, 17, 1], [103, 21, 1], [105, 15, 2], [105, 20, 2], [107, 13, 2], [107, 18, 2], [110, 11, 2], [109, 17, 2], [113, 9, 2], [112, 15, 2], [116, 8, 2], [115, 14, 2], [119, 7, 2], [119, 13, 2], [123, 5, 2], [122, 12, 2], [127, 4, 2], [126, 10, 2], [131, 2, 2], [130, 9, 2], [135, 0, 2], [134, 7, 2]], 'i', { edge: 0 });
    d.runs([[145, 5, 3], [148, 12, 3], [152, 9, 3], [150, 21, 3], [154, 18, 3], [152, 30, 3], [156, 28, 3], [153, 40, 3], [157, 38, 3], [154, 50, 3], [157, 49, 3], [154, 61, 3], [157, 60, 3], [154, 72, 3], [157, 71, 3], [153, 83, 3], [156, 82, 3], [151, 92, 3], [155, 92, 3], [150, 100, 2], [153, 101, 3]], 'H');
    d.runs([[146, 98, 34], [147, 96, 58], [148, 100, 54], [149, 108, 46], [150, 120, 34]], 'H'); d.runs([[147, 104, 26], [148, 112, 42], [149, 122, 32]], 'N');
    CANES.forEach(L => cane(d, L, 4, 'k', 'K', 'N'));
    const back = { swap: { l: 'k', k: 'K', K: 'N' } }; d.stamp([[146, 70, 1], [130, 92, 1]], SPRAY, back); d.stamp([[126, 78, 1], [113, 62, 0], [132, 108, 1]], SPRAY, { flip: 1, ...back }); d.stamp([[121, 57, 2]], SPRAY, back);
    d.stamp([[132, 139], [150, 138], [170, 139], [188, 138]], SHRUB); d.art(99, 131, TURTLE); d.art(123, 132, HEADT);
    FRONT.forEach(L => cane(d, L, 5, 'l', 'k', 'K'));
    d.stamp([[118, 141], [138, 142], [158, 141], [178, 142]], SHRUB);
    for (const [x, y, S, f] of TIPS) stem(d, x, y, S, ['l', 'k', 'K'], f);
    d.stamp([[142, 46, 1], [154, 51, 1], [172, 43, 1], [191, 48, 1]], SPRAY); d.stamp([[107, 76, 1], [166, 50, 1]], SPRAY, { flip: 1 }); d.stamp([[139, 105, 1], [168, 68, 0], [168, 92, 1], [193, 74, 0]], SPRAY); d.stamp([[116, 52, 0], [130, 72, 1], [136, 92, 1], [145, 56, 1], [172, 74, 0]], SPRAY, { flip: 1 });
  }
  function bloom(d) {
    d.runs([[104, 40, 5], [105, 38, 8], [107, 90, 6], [106, 134, 7], [110, 50, 6], [111, 140, 8], [116, 30, 5], [118, 6, 6], [126, 2, 5], [112, 122, 5], [119, 146, 6]], 'Q'); d.runs([[104, 70, 6], [106, 22, 5], [109, 78, 6], [112, 10, 6], [116, 12, 5], [105, 112, 6], [110, 146, 5], [118, 134, 6]], 'W');
    d.runs([[149, 9, 32], [150, 12, 24], [148, 38, 6]], 'H'); d.art(9, 134, YUCHAE); d.stamp([[-33, 133], [162, 132]], YUCHAE);
    d.stamp([[52, 126], [110, 124, 1], [138, 131], [120, 133], [146, 148, 1], [122, 150], [46, 151, 1], [6, 154], [100, 129], [66, 155], [134, 153], [36, 128], [104, 155, 1], [-12, 146, 1]], DAISY); d.stamp([[114, 145], [128, 142, 1], [84, 154, 1], [18, 154], [140, 143]], VIOLET);
  }
  function tree(d) {
    d.runs([[150, 112, 34], [151, 108, 44], [152, 116, 28]], 'H'); d.runs([[150, 122, 20], [151, 118, 14]], 'n');
    const B = ['E', 'x', 'D']; [[123, 149, 15, 2], [125, 147, 11, 2], [126, 145, 9, 2]].forEach(([x, y, w, h]) => { d.box(x, y, w, h, 'x'); d.box(x, y, 2, h, 'E'); d.box(x + w - 3, y, 3, h, 'D'); });
    stem(d, 127, 145, '8uuuuu7uuuuuuuuuuuuuuuu', B); for (const [x, y, S] of LIMB) stem(d, x, y, S, B);
    d.stamp([[104, 70, 0], [109, 73, 1], [98, 79, 0], [92, 87, 1], [104, 96, 0], [100, 85, 2], [114, 76, 0], [124, 82, 1], [112, 100, 0], [128, 63, 2], [135, 61, 0], [139, 78, 0], [127, 96, 2], [134, 92, 1], [144, 83, 0], [143, 66, 1], [150, 65, 0], [151, 92, 2], [122, 108, 2], [142, 100, 0]], LEAF);
    d.stamp([[96, 152, 1], [136, 152, 1], [52, 154, 1], [118, 153, 2], [3, 150, 1]], LEAF);
    d.stamp([[116, 80], [138, 89], [144, 71], [144, 99]], FRUIT); d.art(141, 144, FRUIT);
    d.runs([[151, 13, 24], [152, 16, 18], [150, 34, 7]], 'H'); d.art(12, 138, BASKET);
  }
  const GRASS = [[-2, 154, '4uuuuuuuuuuuu3uuuuuuluuu2uuluul'], [3, 154, '5uuuuuuuu4uruuuruu3ruururur2rRrRRb'], [9, 154, '4uuuu3uruur2rurRrRRb'], [151, 154, '4uuuuuuuuuuu3uuruuuu2uruuur'], [147, 154, '5uuuuuuu4uruuruur3ruururur2rRrRRb', 1], [141, 154, '4uuuu3uruur2rurRrRRb', 1], [-22, 154, '4uuuuuuuu3uruuuruu2ruruurrRb'], [-14, 154, '3uuuuur2ururRRRb'], [174, 154, '4uuuuuuuu3uruuuruu2ruruurrRb', 1], [181, 154, '3uuuuur2ururRRRb']];
  function damp(d) {
    d.runs([[121, 88, 20], [122, 96, 22], [144, 104, 14], [145, 110, 18], [155, 84, 24], [156, 92, 12]], 'G');
    d.runs([[151, 52, 48], [152, 58, 34], [153, 66, 18]], 'D'); d.runs([[152, 62, 10], [153, 74, 7], [151, 88, 6]], 'v'); d.runs([[152, 64, 4], [151, 90, 2]], 'w');
    for (const [x, y, S, f] of GRASS) stem(d, x, y, S, ['L', 'M', 'H'], f); d.stamp([[17, 127], [20, 140], [130, 128], [128, 140], [-14, 132], [164, 132]], BEAD);
  }

  const FLYRUB = FLY.replace('.bb...b..b..bb..b...', '...b..b..b..bb..b...').replace('..bb..b.bb..b..bb...', '.bbb..b.bb..b..bb...');
  const DEWS = [[17, 129], [53, 128], [112, 128], [44, 155], [130, 130], [100, 155], [121, 143], [32, 131], [70, 156], [118, 153], [104, 135], [110, 148], [124, 134]];
  const spark = (d, x, y, k) => { d.box(x, y, 1, 1, 'w'); if (k) { d.box(x - 1, y, 3, 1, 'w'); d.box(x, y - 1, 1, 3, 'w'); } if (k > 1) { d.box(x - 2, y, 5, 1, 'w'); d.box(x, y - 2, 1, 5, 'w'); } };
  const LIVE = {
    fly(d, y, at) { const k = [0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0][at(.16, 12)]; d.art(76, y - 11, k ? FLYRUB : FLY); const n = at(.12, 26); if (n > 1 && n < 8) d.box(40, 140 + n, 1, 2, 'c'); if (n === 8) d.box(39, 149, 3, 1, 'c'); },
    turtle(d, y, at) {
      const k = [0, 0, 0, 1, 1, 0, 1, 1][at(.45, 8)], w = [0, 1, 1, 0][at(.8, 4)]; d.art(98 - k, 142, HIND); d.box(96, 141 + (at(.45, 4) === 3 ? 1 : 0), 3, 1, 'E'); d.box(97, 140, 3, 1, 'E'); if (k) { d.box(94, 145, 1, 1, 'o'); d.box(92, 143, 1, 1, 'o'); }
      d.stamp([[140 + w, 66, 0], [153 + w, 73, 1]], SPRAY); d.stamp([[109 + w, 94, 1]], SPRAY, { flip: 1 });
    },
    butterfly(d, y, at) {
      d.art(78, y - 10, FLIT[[0, 0, 0, 0, 1, 0, 1, 0][at(.22, 8)]]); d.art(104, 128, REST[[0, 0, 0, 0, 0, 1, 1, 0][at(.4, 8)]]);
      const L = [[30, 112], [31, 110], [33, 109], [35, 110], [36, 112], [35, 114], [33, 115], [31, 114]], [x, z] = L[at(.4, 8)]; d.art(x, z, { rows: FLIT[at(.2, 2)].rows, pal: PALE });
    },
    fruit(d, y, at, q) {
      d.art(73, y - 3, FRUIT); const w = [0, 0, 1, 1, 0, 0, -1, -1][at(.6, 8)]; d.art(94 + w, 91, FRUIT); d.art(131 + (w > 0 ? 1 : 0), 70, FRUIT);
      const n = at(.3, 26); if (n > 1) d.art(112 - n + [0, 1, 2, 1][n % 4], 92 + n * 2, LEAF[1 + n % 2]);
    },
    dew(d, y, at, q) {
      for (const [x, z, w] of [[62, 17, 2], [74, 11, 1], [91, 13, 2], [93, 21, 1], [70, 26, 2]]) { d.box(x, y + z, w, 2, 'v'); d.box(x, y + z, 1, 1, 'w'); }
      DEWS.forEach(([x, z], i) => { d.box(x, z, 2, 2, 'v'); spark(d, x, z, q ? [0, 1, 2, 1, 0, 0, 0, 0, 0, 0][(at(.25, 10) + i * 3) % 10] : i % 4 ? 0 : 2); });
      const n = at(.14, 30); if (n > 2 && n < 10) { d.box(22, 144 + n, 2, 2, 'v'); d.box(22, 144 + n, 1, 1, 'w'); }
    }
  };

  const LOOK = { turtle: { lx: 2 }, butterfly: { lx: 1, ly: -1 }, fruit: { lx: 3 }, dew: { ly: -1 } };

  const P = {
    1: 'b9cf84', 2: 'd3dd97', 3: 'e9e6ab', 4: 'f8edbf', A: 'fbb9ae', W: 'fff5da',
    f: '9fcca6', i: '6fae97', E: 'cf9f84', m: '86a857', n: '4f865a', D: '2f6460', P: 'e8809c', Q: 'b34a7a',
    s: 'fff5da', S: 'f3d5aa', c: 'bfe0cf', o: 'a8553c', x: '74433f', z: '1f4a34', Z: '173a30',
    g: 'a5c64f', G: 'cadb62', H: '5c9a4c', L: 'e9ec84', Y: 'ffd23f', V: 'a06ac0',
    a: '9a7f8c', t: '6b567c', T: '453a62',
    y: 'ffe3a8', h: 'f6cf9c', e: 'c48a58',
    v: '86c4bf', r: 'd8402f', B: '3f7f8a', b: '27365f'
  };
  const TIME = {
    turtle: { 1: '53347a', 2: '94477f', 3: 'dd7068', 4: 'fbb464', A: 'e85f78', W: 'ffd29a', f: '96588c', i: '70437f', E: 'd08a6a', m: '7f7a42', n: '4d6450', D: '2b4757', P: 'c9527a', Q: '7d356c',
      s: 'fbdcb8', S: 'ffbe84', c: 'cf98b0', o: '8c4238', x: '5b2e3d', z: '352550', Z: '291c40', g: '929c3e', G: 'c8b448', H: '557c46', L: 'e6d069', l: 'c4c05a', k: '6f8f42', K: '3c6a4c', N: '2b4757' },
    butterfly: { 1: '74cbb6', 2: '9cdcbe', 3: 'c8ecc2', 4: 'eef3c6', A: 'ffcabb', W: 'fffbea', f: '86cda2', i: '58b094', m: '66b25a', n: '3b9060', D: '1f6f66', P: 'f07a9e', Q: 'bd4685',
      s: 'fab6c4', S: 'ffdccc', c: 'ec85a6', o: 'b5623f', x: '7d4638', z: '1c5a50', Z: '164a45', g: '92d04c', G: 'c4e65c', H: '4aa552', L: 'f2f59a', V: 'a868d0' },
    fruit: { 1: '1d659c', 2: '3b95b4', 3: '8fcfc0', 4: 'f4e8b0', A: 'ffb552', W: 'fff5da', f: 'cf7f4c', i: 'a5504a', E: 'd9a45a', m: 'd9943a', n: 'a8522f', D: '6b3040', P: 'e2542f', Q: 'a02c3c',
      s: 'f8d560', S: 'fbe594', c: 'dfa63a', o: '9a4a30', x: '6a3430', z: '4b2332', Z: '3b1b2b', g: 'a3b340', G: 'd6cc52', H: '668c3e', L: 'ece07c', l: '8aa83f', k: '4f7a3c', j: 'f2b03a' },
    dew: { E: 'f7a08c', 1: '43479a', 2: '8a62ac', 3: 'e88fa2', 4: 'ffd79c', A: 'f7a08c', W: 'ffe4c0', f: 'a07fc0', i: '7c5fa8', m: '4f9f86', n: '2c7676', D: '184a5e', P: 'e8809c', Q: '9a4488',
      s: 'dcf2cf', S: 'ffdfa6', c: 'a4dac4', o: '7c5648', x: '4c3a4a', z: '16404f', Z: '113440', g: '3f9f62', G: '7fcf68', H: '1f7a5c', L: 'd8f58c', M: '62bd58', w: 'fbfff4', v: '8fe0dc', 5: 'fff6c8', 6: 'ffc866' }
  };
  const INK = {
    turtle: { head: 'ffc890', mark: 'ffe6c4', name: 'ffe6c4', say: 'e8a89a', btn: '6a3c7a', btnText: 'ffe6c4', icon: 'ffc890' },
    butterfly: { head: '14504a', mark: '14504a', name: 'fffbea', say: '9cdcbe', btn: '2a7f62', btnText: 'fffbea', icon: '14504a' },
    fruit: { head: 'fff0cf', mark: 'fff0cf', name: 'fff0cf', say: 'f0b884', btn: '8a3a34', btnText: 'fff0cf', icon: 'fff0cf' },
    dew: { head: 'ffd9b8', mark: 'fff0d8', name: 'f4fbe4', say: 'a4dac4', btn: '256c78', btnText: 'f4fbe4', icon: 'ffd9b8' }
  };
  const cane = (d, L, w, a, b, c) => L.forEach(([x, y, h]) => { d.box(x, y, w, h, b); d.box(x, y, 1, h, a); d.box(x + w - 1, y, 1, h, c); d.box(x - 1, y - 1, w + 2, 1, a); d.box(x, y, w, 1, c); });
  const bald = { s: 'a', S: 'E' }, moss = { s: 'G', S: 'g' };

  YUT.scene('spring', {
    pal: v => ({ ...P, ...TIME[v] }), focus: [80, 120], ink: v => INK[v] || { head: '2f4a30', mark: '2f4a30', name: 'fff0cf', year: 'f6f4ea', say: 'b9cf84', btn: '2f6f45', btnText: 'fff0cf', icon: '2f4a30' },
    back(d, V, v) {
      const turtle = v === 'turtle', but = v === 'butterfly', fruit = v === 'fruit', dew = v === 'dew', fly = !TIME[v];
      d.fill('1');
      d.below([[28, 33], [20, 35], [36, 32], [24, 34], [30, 31], [16, 33]], 110, '2'); d.below([[16, 50], [30, 48], [24, 51], [34, 49], [28, 52], [22, 50]], 110, '3'); d.below([[34, 66], [28, 68], [40, 65], [30, 67], [22, 64]], 110, '4');
      d.runs([[42, 18, 30], [43, 26, 14], [47, 100, 24]], '1'); d.runs([[60, 84, 28], [61, 92, 12], [36, 60, 20]], '2'); d.runs([[72, 8, 20], [58, 30, 18]], '3');
      d.runs([[50, 26, 12], [51, 18, 28], [52, 8, 46], [53, 0, 60], [54, 0, 50], [57, 120, 14], [58, 112, 34], [59, 104, 50], [60, 110, 44]], 'W'); d.runs([[54, 20, 22], [55, 4, 28], [60, 118, 20], [61, 124, 24]], 'A');
      if (dew) { [9, 15, 19, 22, 24, 26, 27, 28, 29, 30, 30, 31, 31, 31, 31, 31, 31, 31, 30].forEach((w, j) => d.box(121 - (w >> 1), 66 + j, w, 1, '5')); d.runs([[80, 106, 30], [81, 106, 30], [82, 106, 30], [83, 106, 30], [84, 107, 29], [76, 127, 8], [73, 104, 9]], '6'); d.runs([[64, 88, 14], [70, 84, 9], [67, 142, 12], [74, 143, 11], [62, 116, 12]], '5'); }
      d.below([[8, 80], [6, 78], [7, 76], [5, 74], [6, 73], [8, 72], [5, 74], [6, 76], [8, 78], [9, 80], [10, 81], [8, 79], [6, 77], [7, 76], [9, 78], [10, 80], [12, 82], [10, 83], [8, 81], [6, 80]], 110, 'f');
      d.runs([[72, 32, 8], [73, 26, 12], [74, 21, 14], [75, 21, 9], [76, 14, 13], [77, 14, 9], [78, 8, 12], [79, 8, 8], [80, 0, 12], [81, 0, 9], [76, 91, 7], [77, 85, 11], [78, 85, 8], [79, 77, 12], [80, 77, 8], [81, 68, 13], [80, 148, 6], [81, 140, 10]], 'S');
      d.runs([[78, 40, 7], [79, 38, 8], [80, 36, 7], [81, 46, 9], [82, 44, 8], [83, 42, 6], [81, 104, 8], [82, 102, 9], [83, 100, 7]], 'i');
      d.below([[10, 90], [8, 92], [10, 94], [12, 96], [10, 95], [8, 93], [6, 91], [8, 90], [10, 92], [12, 94], [8, 92], [6, 89], [5, 86], [5, 84], [6, 82], [6, 81], [5, 83], [6, 85], [7, 87], [6, 88]], 110, 'm');
      d.runs([[81, 124, 6], [82, 118, 9], [83, 118, 7], [84, 113, 10], [85, 113, 8], [86, 108, 11], [87, 108, 8], [88, 108, 5], [89, 102, 9], [90, 102, 6], [91, 102, 4], [90, 64, 8], [91, 58, 10], [92, 58, 7], [93, 50, 11], [94, 50, 7], [90, 0, 8], [91, 0, 6], [92, 10, 5]], 'G');
      d.runs([[83, 129, 5], [84, 128, 8], [85, 128, 9], [86, 130, 11], [87, 131, 9], [88, 126, 6], [89, 125, 9], [90, 124, 7], [89, 141, 13], [90, 138, 16], [91, 136, 12], [92, 74, 7], [93, 76, 9], [94, 78, 14], [95, 80, 10], [93, 14, 10], [94, 20, 12], [96, 112, 14], [97, 110, 10], [98, 134, 20], [97, 40, 12], [98, 38, 9]], 'n');
      d.below([[14, 101], [10, 99], [16, 100], [22, 102], [12, 100], [20, 101], [18, 99], [16, 101], [26, 100]], 110, 'n'); d.runs([[101, 0, 9], [100, 30, 8], [101, 24, 22], [102, 40, 18], [101, 64, 10], [102, 80, 20], [100, 98, 10], [101, 94, 20], [102, 118, 16], [101, 132, 22]], 'D');
      d.stamp([[12, 93], [48, 96, 2], [-22, 94], [168, 92, 1], ...(fruit ? [] : [[92, 90, 1], [128, 91], [113, 86, 2], [144, 95, 1]])], AZAL);
      if (but || fruit) d.stamp([[30, 94, 1], [64, 95], ...(but ? [[104, 94, 2]] : []), [-6, 96, 2], [2, 96, 2], [78, 96, 2]], AZAL);
      d.below([[20, 102], [26, 103], [30, 102], [34, 104], [24, 103], [20, 102]], 's');
      d.runs([[109, 0, 34], [110, 0, 24], [111, 0, 10], [113, 26, 18], [108, 106, 40], [109, 112, 24], [110, 122, 9], [114, 126, 28], [115, 134, 20], [107, 56, 20], [121, 18, 9], [122, 11, 13], [123, 8, 8], [131, 0, 6]], 'c'); d.runs([[108, 14, 16], [109, 28, 9], [112, 30, 18], [107, 118, 22], [108, 140, 9], [113, 138, 16], [106, 60, 13], [120, 23, 7]], 'S');
      if (dew) { d.runs([[103, 104, 34], [104, 100, 44], [105, 108, 24], [106, 96, 40], [108, 104, 30], [110, 100, 22], [111, 108, 34], [113, 116, 18], [115, 124, 22], [118, 134, 14]], '5'); d.runs([[104, 112, 18], [106, 108, 14], [111, 116, 12]], '6'); }
      const side = { l: [[9, 144], [12, 141], [14, 136], [20, 133]], r: [[8, 143], [14, 139], [12, 136], [20, 134]] }, soil = { l: [[9, 149], [12, 145], [14, 139], [20, 137]], r: [[8, 148], [14, 143], [12, 139], [20, 138]] };
      d.below([[5, 142], [4, 137], [11, 133], [12, 131], [7, 126], [13, 123], [7, 120], [20, 117], [33, 115], [15, 116], [9, 120], [6, 124], [4, 129], [3, 134], [5, 140]], 'c', side); d.runs([[137, 5, 4], [131, 20, 5], [123, 41, 6], [117, 57, 15], [115, 84, 17], [116, 117, 8], [124, 140, 4]], 'S');
      d.below([[5, 144], [4, 139], [9, 135], [16, 132], [5, 128], [13, 125], [7, 121], [24, 118], [31, 116], [13, 118], [9, 122], [6, 125], [4, 131], [3, 136], [5, 142]], 'o', side);
      d.below([[5, 148], [6, 142], [10, 137], [14, 134], [8, 130], [10, 128], [9, 123], [22, 120], [27, 119], [16, 120], [8, 125], [6, 129], [5, 134], [3, 140], [5, 146]], 'H', soil);
      d.below([[5, 149], [7, 144], [9, 139], [18, 136], [6, 131], [12, 129], [8, 125], [17, 121], [34, 120], [12, 122], [9, 126], [5, 131], [5, 137], [3, 142], [4, 147]], 'g', soil);
      d.runs([[146, 0, 5], [147, 0, 4], [122, 118, 7], [129, 135, 3], [119, 88, 14]], 'o'); d.runs([[119, 118, 9], [120, 121, 5], [125, 46, 7]], 'S');
      d.runs([[127, 108, 14], [128, 104, 24], [129, 106, 17], [139, 112, 22], [140, 116, 14], [153, 10, 30], [154, 4, 44], [155, 12, 26], [131, 40, 12], [132, 38, 16], [157, 104, 26], [158, 112, 16]], 'G');
      d.runs([[148, 57, 46], [149, 51, 58], [150, 48, 63], [151, 54, 54], [152, 64, 34]], 'H'); d.runs([[149, 62, 34], [150, 60, 40]], 'D');
      if (fly) { d.runs([[148, 128, 13], [149, 121, 27], [150, 117, 34], [151, 118, 31], [152, 124, 18]], 's'); d.runs([[151, 118, 9], [152, 121, 14], [152, 142, 6], [153, 127, 13]], 'S'); d.runs([[153, 120, 7], [154, 125, 16], [153, 140, 5]], 'o'); d.runs([[155, 122, 21], [154, 141, 6]], 'H'); }
      d.below([[20, 162], [30, 164], [44, 165], [36, 163], [24, 161]], 'o'); d.below([[14, 164], [22, 165], [18, 167], [34, 168], [26, 166], [22, 165], [18, 164]], 'x'); d.below([[24, 167], [30, 169], [40, 170], [34, 169], [26, 167]], 'z'); d.below([[30, 226], [24, 229], [40, 231], [34, 228], [26, 225]], 'Z');
      d.runs([[161, 8, 9], [161, 24, 5], [163, 34, 7], [164, 60, 6], [162, 98, 9], [162, 118, 5], [160, 136, 8]], 'H'); d.runs([[163, 10, 3], [165, 36, 3], [162, 138, 4], [164, 120, 2]], 'H');
      d.runs([[231, 10, 12], [234, 128, 14], [235, 133, 6], [242, 40, 9], [250, 12, 13], [262, 118, 12]], 'z');
      d.runs([[165, 13, 4], [166, 14, 2], [168, 139, 5], [166, 37, 3]], 'E');
      if (fly || dew) { d.art(14, 135, ROCK, dew ? { swap: moss } : {}); d.runs([[149, 17, 24], [150, 20, 18], [148, 38, 6]], 'H'); }
      if (!turtle) d.stamp([[47, 129, 1], ...(fruit ? [] : [[119, 141]]), [8, 153, 1], [44, 154], [112, 123, 1], [96, 156, 2], [134, 136, 2], [-14, 150], [170, 148, 1]], TUFT); else d.stamp([[47, 129, 1], [30, 139, 2], [16, 145, 1], [-14, 150]], TUFT);
      if (!turtle) { if (!fruit && !but) d.art(106, 143, DANDY); d.stamp([[128, 130], [47, 143, 1], [143, 142, 1], [31, 156, 1]], VIOLET); }
      if (turtle) grove(d); if (but) { bloom(d); d.art(102, 138, BIG); } if (fruit) tree(d); if (dew) damp(d);
    },
    live(d, t, V, v, o) {
      const a = K.life(t, 2, o.poke), q = o.calm || t < 2 ? 0 : t - 2, at = (sec, n) => Math.floor(q / sec) % n; d.art(60, 143, GOURD); const y = d.me(77, 146, { pose: BACK, up: a.up, shut: a.shut, ...LOOK[v] });
      (LIVE[v] || LIVE.fly)(d, y, at, q);
    }
  });
})();
