(() => {
  const { K } = YUT;
  const LEAN = { eyes: [[7, 9], [22, 9]], grow: 18, feet: 2, hat: [4, -5], rows: `
    .........KKKKKKKKKKKK...................
    ......KKKKKKKKKKKKKKKKKK................
    ....KKKKKKKKKKKKKKKKKKKKKK..............
    ...KKKKKKKKKKKKKKKKKKKKKKKKK............
    ..KKKKKKKKKKKKKKKKKKKKKKKKKKKK..........
    .KKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.........
    .KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK........
    .KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.......
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK......
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.....
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.....
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK....
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK
    jKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj
    .jKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj
    .jKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj
    .jKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj.
    ..jKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj.
    ...jKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj..
    ....jjKKKKKKKKKKKKKKKKKKKKKKKKKKKKKjj...
    ......jjKKKKKKKKKKKKKKKKKKKKKKKKKjj.....
    ........jjjKKKKKKKKKKKKKKKKKKKjjj.......
    ...........jjKKKKKKKKKKKKKKKKj..........
    .............KKKKKK......KKKKKK.........
    .............KKKKKK......KKKKKK.........` };
  const JAR1 = `
    .....CCCCCCCC.....
    ..CCCCCCCCCCCCCC..
    .CCCCCCCCCCCCCCCJ.
    .JJCCCCJJJJJJJJJJ.
    .NNNNNNNNNNNNNNNN.
    ....httttTTTnn....
    ...httttttTTTnn...
    ..ahtttttttTTTnn..
    .aahtttttttTTTTnn.
    .ahhtttttttTTTTnn.
    aahhttttttttTTTnnN
    aahttttttttTTTTnnN
    ahhtttttttttTTTnnN
    ahttttttttttTTTnnN
    ahttttttttttTTnnnN
    .httttttttTTTTnnn.
    .httttttttTTTTnnN.
    .htttttttTTTTTnnN.
    ..tttttttTTTTnnN..
    ..tttttttTTTTnnN..
    ...tttttTTTTnnN...
    ...ttttTTTTTnnN...
    ....TTTTTTTnnN....`;
  const JAR2 = `
    ...CCCCCCC...
    .CCCCCCCCCCC.
    .JCCCJJJJJJJ.
    .NNNNNNNNNNN.
    ..ahttTTnnn..
    .ahhtttTTnnn.
    .ahttttTTTnn.
    aahttttTTTnnN
    ahhttttTTTnnN
    ahttttTTTTnnN
    ahttttttTTnnN
    .httttTTTTnn.
    .httttTTTnnN.
    .tttttTTTnnN.
    ..tttTTTTnn..
    ..ttTTTTnnN..`;
  const POT = `
    .............NNN..............
    ............ahnNN.............
    ..........hhnnnnnNN...........
    .......ahhttnnnnnnnnNN........
    .....ahhttnnnnnnnnnnnnNN......
    ...ahhttnnnnnnnnnnnnnnnnNN....
    ..ahttnnnnnnnnnnnnnnnnnnnnNN..
    .NNNNNNNNNNNNNNNNNNNNNNNNNNNN.
    aahttttttTTTTTTTTTnnnnnnnnnnNN
    .NNNNNNNNNNNNNNNNNNNNNNNNNNNN.
    ..NnnTTnnnnnnnnnnnnnnnnnNNNN..`;
  const FIRE = `
    ....NNNNNN....
    ..NNNNNNNNNN..
    .NNNNqNNNNNNN.
    .NNNqrNNNqNNN.
    NNNqrrNNqrNNNN
    NNNrroqNrrqNNN
    NNrroorqrorrNN
    NqroooororrqrN
    Nrro55oo5oorqN
    Nro56655665orN
    qro566666655oq
    ro55666666655o`;
  const EATER = { pal: { ...K.KID.pal, f: '#fff3d2', F: '#f6cf9c', s: '#f6cf9c', w: '#fff3d2', y: '#f6cf9c', g: '#4fa58f', G: '#22706f', T: '#1b5362' }, rows: `
    .....wwwww.....
    ...wwwwwwwww...
    ..wwwwwwwwwww..
    ..wwwwwwwwyyy..
    .wwwwwwwyyyyyy.
    gggggggggggggGG
    .gggggggggggGG.
    .wwwwwwwwwyyyy.
    ..ggggggggGGG..
    ss.ggggggGGG.ss
    ss...TTTTT...ss
    vN..vvNNNNn..Nn
    vN.vNNNNNNnn.Nn
    vNvNNNNNNNNnnNn
    vNfffffffFFFFNn
    .Nvffsssssff.nn
    .vN.ssKssKs.Nn.
    ..vNssKssKsNNn.
    ...NsssssstNn..
    ....NssssttN...
    ...vORRRRrrn...
    ...vRRRRRrrn...
    ...NNNNNNnnn...
    ...NNNNNNnnn...
    ....NNNNNnn....
    .....bb.bb.....
    .....BB.BB.....` };
  const STONE = ['.www.\nwWWWx\n.xxx.', 'wwww..\nwWWWWx\n.xxxx.'];
  const FIRE2 = `
    ....NNNNNN....
    ..NNNNNNNNNN..
    .NNNNNNNNqNNN.
    .NNNNqNNqrNNN.
    NNNNqrNNrrqNNN
    NNNqrrNqroqNNN
    NNqrorqrorrqNN
    NqrooorroorrqN
    Nrroo5ooo5oorN
    Nroo56655665rN
    qro566666655oq
    ro55666666655o`;
  const FIRE3 = `
    ....NNNNNN....
    ..NNNNNNNNNN..
    .NNNNNNqNNNNN.
    .NNNNNqrqNNNN.
    NNqNNNrrqNNNNN
    NNrqNqroqNqNNN
    NqrrqroorqrqNN
    NqroooooorrrqN
    Nrro5oo55ooorN
    Nro55665665orN
    qro566666655oq
    ro55666666655o`;
  const INJ = { pal: { Y: '#edb452', Q: '#c98232', k: '#a8622e', P: '#fff0ce', c: '#f6cf9c' }, rows: `
    ..YYYYYYYY.
    .YYQYYYYQYk
    YYYYYQYYYkk
    PPPPPPPPckk
    PPPPPPPcckk
    QPPPPPPcck.
    .QQkQQQkk..` };
  const MALLET = `
    ...wwwwwwwwwwwwww..
    .sswWWWWWWWWWWWWWx.
    ssxswWWWWWWWWWWWWxX
    sxsxwWWWWWWWWWWWWxX
    sxxsWWWWWWWWWWWWxxX
    PPsxWWWWWWWWWWWxxxX
    PPPsWxxxWWWxxxxxxxX
    .PPcxxxxxxxxxxxxXX.
    ...XXXXXXXXXXXXXX..`;
  const EMPTY = { pal: { g: '#b9d6ac', h: '#4fa58f', G: '#22706f', T: '#1b5362', C: '#fff3d2' }, rows: `
    .ggggggggg.
    gGTTTTCTTGh
    gGTCCCTTTGh
    .hhhhhhhhG.
    ..hhhhhGG..
    ...TTTTT...` };
  const SIT = { pal: { ...K.KID.pal, Y: '#edb452', P: '#fff0ce', c: '#f6cf9c' }, rows: `
    ....vvNN....
    ..vvNNNNNn..
    .vNNNNNNNnn.
    .NNNNNNNNnn.
    .fffffffFFF.
    .ffsssssfF..
    ..ssKssKs...
    ..ssKssKs...
    ..ssYYYss...
    ..sYYYYYt...
    ..sPPPPcs...
    ..OssPssrn..
    .vRRRRRRrnn.
    .NNNNNNNnnnn
    bbbNNNNnnnbb
    Bbbbb.bbbbB.` };
  const LOG = ['.wwww.\nw444WW\nw44W4W\nw4444x\n.WWxx.', '.www..\nw44WW.\nw4W4x.\n.Wxx..'];
  const DISH = { pal: { h: '#f6cf9c', E: '#c48a58', x: '#74433f', i: '#8a5a34' }, rows: `
    .hhhhhhhhhhhhhhhhhhhh..
    hiiiiiiiiiiiiiiiiiiiiE.
    .hhEEEEEEEEEEEEEEEEEx..
    ..hEEEEEEEEEEEEEEExx.Ex
    ...EEEEEEEEEEEEExxx.x..
    .....xxxxxxxxxxxx......` };
  const SAGE = { pal: { K: '#1a1426', n: '#1f2c66', r: '#d8402f', s: '#f6c79a', t: '#d98a6a', L: '#fffbec', l: '#cfe3c6', v: '#87b8a0', g: '#d8402f', Y: '#edb452', y: '#c0783a', Q: '#74382f' }, rows: `
    .......KKKKKK...............
    .......KKKKKKn..............
    .......KKKKKKn..............
    .......KKKKKKn..............
    .......rrrrrrn..............
    ..KKKKKKKKKKKKKKKK..........
    KKKKKKKKKKKKKKKKKKKK........
    ..nnnnnnnnnnnnnnnn..........
    .....sssssssKK....YYYYYY....
    .....sssssssKK..YYYYYYYYYy..
    .....sKsssKssK.QYYYYYYYYYyQ.
    .....sKsssKsst.QYYyYYYYyYyQ.
    .....ssssssstt.YQQYYYYYYyQy.
    ......sKKKsst..YYYQQQQQQQyyy
    ......ssKsst..LYYYYYYYYYyyyy
    ....LLLsKsLLLLLlYYYyYYYYYyyy
    ...LLLLLKlLLLLLlYYYYYYYyYyyy
    ..LLLLLLLvLLLLLLlYYYYYYYyyyy
    .LLLLLLLLLvLLLLLlYyYYYYYyyyy
    sLLLLLLLLLvLLLLLlYYYYYYYYyyy
    ssLLLLLLLLLvLLLLlQQYYYYYyyQ.
    .sLLLLlLLLgggggglYYQQQQQQQy.
    ..LLLl.LLLLLgLLLlYYYYYYyyyy.
    ..LLl..LLLLLgLLLl.YYYYyyyy..
    ..Ll...LLLLLgLLLLl..yyyy....
    ......LLLLLLgLLLLl..........
    ......LLLLLLgLLLLl..........
    ......LLLLLLLLLLLl..........
    .....LLLLLLlLLLLLLl.........
    .....LLLLLLlLLLLLLl.........
    .....LLLLLLlLLLLLLl.........
    ....LLLLLLLlLLLLLLll........
    ....LLLLLLLlLLLLLLll........
    ....llLLLLLllLLLLlll........
    .....llllLLLllLLlll.........
    .......vvv....vvv...........
    ......KKKK...KKKK...........` };
  const COINS = { pal: { r: '#d8402f', Y: '#ffd766', y: '#d99a3c', Q: '#74382f' }, rows: `
    ...r...
    ...r...
    ..QQQ..
    .QYYyQ.
    QYQQyyQ
    QYQQyyQ
    QYYYyyQ
    .QYYyQ.
    QYQQyyQ
    QYQQyyQ
    QYYYyyQ
    .QYYyQ.
    QYQQyyQ
    QYQQyyQ
    QYYYyyQ
    .QYyyQ.
    ..QQQ..
    ...r...
    ..rrr..
    ..r.r..` };
  const CAT = { pal: { O: '#ee7446', o: '#a4483c', K: '#35142f', k: '#5b2038', p: '#ee9c78', L: '#fff0ce', l: '#f0ac80', N: '#1a1426', g: '#8fc06a' }, rows: `
    ..O.......K.................
    ..OO.....KK.................
    .OOOO...KKKK................
    .OpOOLLLKKpK................
    .OOOLLLLLKKK................
    OOOOLLLLLKKKK...........KK..
    OOOLLLLLLLKKL..........KKKk.
    OgNLLLLgNLLLL..........KK.kk
    LgNLLLLgNLLLl...........K.KK
    LgNLLLLgNLLLl.............KK
    LLLLpLLLLLLll.............OO
    .LLLLLLLLLLl.............OOo
    ..LLLLLLLLl.............OOOo
    ...LLLLLLLLOOOO........OOOo.
    ...LLLLLLLOOOOOOO......OOo..
    ...LLLLLLLLOOOOOOOK...LLo...
    ...LLLLLLLLLOOOOOKKK..LLl...
    ...LLLLLLLLLLOOOLKKKK.LLl...
    ...LLLLLLLLLLLLLLLKKKLLLl...
    ....LLLLLLLLLLLLLLLKKLLl....
    ....LLLlLLLLLLLLLLLLLLLl....
    ....LLLlLLLLLLlLLLLLLLl.....
    ....LLl.LLLLLlLLLLLLLLl.....
    ....LLl.LLLLlLLLLLLLLl......
    ....LLl.LLLLlLLLLLLLLl......
    ...LLLl.LLLLLLLLLLLLLl......
    ...lll..lllll.llllll........` };
  const MOUSE = { pal: { M: '#8a6a86', m: '#5a3f68', p: '#ee9c78', L: '#d9b8b0', W: '#fffbe8', N: '#1a1426' }, rows: `
    ..MM...MM....
    .MppM.MppM...
    .MppMMMppM...
    ..MMMMMMMM...
    ..MWWMMWWMM..
    ..MWNMMWNMMM.
    ..MWWMMWWMMMp
    ..mMMMMMMMM..
    ..mMMMMLLL...
    .mMMMMMMpppp.
    .mMMMMLLL....
    .mMMMMLLLLm..
    .mmMMMLLLm...
    m.mmMMMMmm...
    mmm.pp..pp...` };
  const THIEF = { pal: { M: '#9a7f98', m: '#6a5078', p: '#f2a07a', N: '#1a1426', W: '#fff8e6', Y: '#edb452', Q: '#8f5b4d', P: '#f5e2cc', c: '#dba0a0', k: '#8f5b4d' }, rows: `
    ...YYYYYYYY......
    ..YYQYYYQYYk.....
    ..PPPPPPPPck.....
    ..PPPPPPPcck.pp..
    ..QPPPPPPck.MppM.
    ....MMMMMMMMMppM.
    ...MMMMMMMMMMMMMM
    p.MMMMMMMMMMMWNMM
    .pMMMMMMMMMMMMMMp
    ..mmMMmmmmMMmmm..
    ...pp.....pp.....` };
  const OX = { pal: { h: '#f2b468', O: '#d98a3e', o: '#a85a30', q: '#5a2a3a', H: '#f6ead0', i: '#c9a088', N: '#1a1426', W: '#fffbe8', P: '#f3bf92', p: '#c07a5c', r: '#cf3329' }, rows: `
    ....................hhhhhhh..........................
    ..HH........HH....hhhhhhhhhhOO.......................
    .HH.........HH..hhhhhhhOOOOOOOOOO.......hhhhhhhh.....
    .HH.........Hi.hhhhhOOOOhhhhOOhhhhhhhhhhhOhhhhhhhO...
    ..HHi......Hi.hhhhOOOhhhhhhOOOOOOOhhhhhOOOOOOOhhhhO..
    ...HihPPPPHHhhhhOOOhhhhhhOOOOOOOOOOOOOOOOOOhhhhhOOoo.
    ...hhhPPPhhhhhhhhhoohhOOOOOOOOOOOOOOOOOOOOhhhhOOOOOoo
    ..hhhhPPhhhhhhpppphhoOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOo
    ..hhhhhhhhhhhhppppphoOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOoo
    .hhNWhhhhhhhOhhhhoooOOOOOOOOOoooOOOOOOOOOOOOOOOOOOOoo
    .hhNWhhhhhhOOoooooOOOOOOOOOOooooOOOOOOOOOooOOOOOOOOoo
    .hhNNhhhhhhOOrOOOOOOOOOOOOOOooooOOOOOOOOoooOOOOOOOooq
    .hhhhhhhhhOOroOOOOOOOOOOOOOoooooOOOOOOOOoooOOOOOOOooq
    .hhhhhhhhhOOrooOOOOOOOOOOOOoooooOOOOOOOooooOOOOOOOoqq
    .hhhhhhhhhOrooooOOOOOOOOOOOooooOOOOOOOOooooOOOOOOooqq
    .rrrrrrrrrrr.oooOOOOOOOOOOoooooOOOOOOOooooOOOOOOOooqq
    .hhhhhhhhOOo..oooOOOOOOOOOooooOOOOOOOOooooOOOOOOoooqq
    PPPPPPPPPPPh..oooOOOOOOOOooooooOOOOOOoooooOOOOOOoooq.
    PPqpPPPqqPPP...oooOOOOOOOooooooooooooooooOOOOOOOooo..
    PPqPPPPPPPP.....ooOOOOOOooooooooooooooooooOOOOOooo...
    PPPPPPPPPPP......ooOOOOOooooooooooooooooooOOOOOooo...
    .PpppppppP........ooOOOOooooqqqqqqqqqqooooOOOOOooo...
    ..PpppppP.........ooOOOOOoooooo.......ooooOOOOOooo...
    ..................oOOOOOoo.oooo.......oooooOOOOooo...
    ...................OOOOoo..ooo........oooo.OOOOoo....
    ...................OOOOo...ooo.........ooo..OOOoo....
    ...................OOOOo...ooo.........ooo..OOOoo....
    ...................OOOOo...ooo........ooo..OOOoo.....
    ...................OOOOo...ooo........ooo..OOOoo.....
    ...................qqqqq...qqq........qqq..qqqqq.....
    ...................qqqqq...qqq........qqq..qqqqq.....` };
  const TROUGH = `
    ......5....Y.5..............
    ...Y.5YY5.YYYY5YY5..Y.......
    .YY5YYNNYY5YYYYYNNY5YYY5YY..
    .5YYYYNNYYYNNY5YNNYYYY5YYYY.
    wwwwwwwwwwwwwwwwwwwwwwwwwwww
    wWWWWWWWWWWWWWWWWWWWWWWWWWWx
    .xWWWWWWxWWWWWWWWWWWWxWWWWx.
    .xWWwWWWxWWWWwwwWWWWWxWWWxx.
    .xWWWWWWxWWWWWWWWWWWWxWWxxx.
    ..xxxxxxxxxxxxxxxxxxxxxxxX..
    ..XX...................XX...
    ..XX...................XX...`;
  const BEAN = { pal: { K: '#0b0d15', 9: '#f6f4ea', j: '#2b2145' }, rows: `
    ..KKKK..
    .KKKKKK.
    KK9KK9KK
    KK9KK9KK
    KKKKKKKK
    jKKKKKKj
    .jjKKjj.` };

  const sway = (A, j0, j1, i0, n) => ({ pal: A.pal, rows: A.rows.trim().split('\n').map((q, j) => { q = q.trim(); if (j < j0 || j > j1) return q; const a = q.slice(0, i0), b = q.slice(i0); return a + (n < 0 ? b.slice(1) + '.' : '.' + b.slice(0, -1)); }).join('\n') });
  const CAT2 = sway(CAT, 5, 9, 21, -1), OX2 = sway(OX, 11, 17, 50, -1), DOG2 = sway(K.DOG, 4, 5, 8, -1);

  const plate = (d, x, w) => { d.box(x, 141, w, 2, 'w'); d.runs([[140, x + 2, w - 4]], '4'); d.box(x, 143, w, 4, 'x'); d.runs([[143, x, w]], 'W'); d.runs([[146, x, w], [145, x + 27, w - 27]], 'X'); d.box(x + 5, 147, 6, 4, 'X'); d.box(x + w - 11, 147, 6, 4, 'X'); d.runs([[147, x + 5, 3], [148, x + 5, 2]], 'x'); };
  const LUMP = [[122, 101, 4], [123, 100, 7], [124, 98, 11], [125, 97, 14], [126, 95, 18], [127, 93, 22], [128, 91, 26], [129, 90, 29], [130, 89, 32], [131, 89, 33], [132, 88, 35], [133, 88, 36], [134, 87, 38], [135, 87, 38], [136, 86, 40], [137, 86, 40], [138, 86, 40], [139, 87, 39], [140, 88, 37], [141, 90, 33]];
  const lump = (d, x = 0) => {
    const R = (L, c) => d.runs(L.map(([y, a, w]) => [y, a + x, w]), c); R(LUMP, 'P');
    R([[126, 109, 4], [127, 110, 5], [128, 111, 6], [129, 112, 7], [130, 113, 8], [131, 114, 8], [132, 115, 8], [133, 115, 9], [134, 116, 9], [135, 116, 9], [136, 116, 10], [137, 115, 11], [138, 113, 13], [139, 108, 18], [140, 98, 27], [141, 92, 31]], 'c');
    R([[136, 122, 4], [137, 121, 5], [138, 119, 7], [139, 114, 12], [140, 107, 18], [141, 100, 23]], 'd');
    R([[138, 86, 5], [139, 87, 8], [140, 88, 10], [141, 90, 8]], 'G');
    R([[127, 99, 6], [128, 103, 5], [129, 106, 3]], 'c');
    R([[128, 92, 6], [129, 91, 5], [130, 90, 4], [133, 89, 4], [134, 88, 3], [135, 88, 2]], 'H'); R([[128, 112, 2], [131, 118, 3], [134, 121, 2], [130, 106, 2], [139, 125, 3], [140, 121, 2]], 'Y');
  };
  const blob = (d, x = 0, up = 0) => {
    const R = (L, c) => d.runs(L.map(([y, a, w]) => [y + up, a + x, w]), c);
    R([[95, 58, 8], [96, 55, 14], [97, 53, 18], [98, 51, 22], [99, 50, 24], [100, 49, 26], [101, 48, 28], [102, 47, 30], [103, 46, 32], [104, 46, 34], [105, 45, 36], [106, 45, 37], [107, 45, 37], [108, 46, 35], [109, 47, 31], [110, 47, 6], [110, 56, 5], [110, 63, 14], [111, 48, 3], [111, 57, 3], [111, 65, 9], [112, 48, 3], [112, 57, 2], [112, 67, 5], [113, 48, 2]], 'P');
    R([[106, 63, 10], [107, 56, 17], [108, 49, 23], [109, 48, 24], [110, 56, 3], [110, 63, 9], [111, 66, 6]], 'c'); R([[109, 51, 5], [109, 60, 12], [110, 64, 6]], 'd');
    R([[100, 66, 5], [101, 69, 5], [102, 72, 4], [103, 74, 3]], 'c'); R([[105, 46, 6], [106, 46, 4]], 'G'); R([[97, 56, 7], [98, 54, 6], [99, 52, 5], [100, 51, 4], [101, 50, 3], [102, 49, 2], [97, 66, 3]], 'H');
  };
  const strands = (d, x = 0) => {
    const R = (L, c) => d.runs(L.map(([y, a, w]) => [y, a + (y < 117 ? x : 0), w]), c);
    R([[106, 72, 11], [107, 72, 11], [108, 72, 11], [109, 73, 9], [110, 73, 9], [111, 73, 8], [112, 73, 8], [113, 74, 7], [114, 74, 6], [115, 75, 6], [116, 75, 5], [117, 76, 5], [118, 77, 4], [119, 77, 4], [120, 78, 4], [121, 79, 4], [122, 80, 4], [123, 81, 5], [124, 82, 5], [125, 83, 7], [126, 84, 9], [127, 85, 11], [128, 87, 12], [129, 88, 10], [130, 89, 8]], 'P');
    R([[109, 73, 4], [110, 73, 4], [111, 73, 3], [112, 73, 3], [113, 74, 2], [114, 74, 2], [115, 75, 2], [116, 75, 2], [117, 76, 2], [118, 77, 1], [119, 77, 1], [122, 80, 1], [123, 81, 2], [124, 82, 2], [125, 83, 2], [126, 84, 3], [127, 85, 4], [128, 87, 3], [129, 88, 2]], 'c');
    R([[107, 77, 5], [108, 78, 4], [109, 79, 3], [110, 79, 3], [111, 79, 2], [126, 90, 4], [127, 92, 5]], 'H');
    R([[104, 76, 6], [105, 78, 6], [106, 81, 4], [107, 83, 3], [108, 84, 3], [109, 86, 2], [110, 87, 2], [111, 88, 2], [112, 89, 2], [113, 90, 2], [114, 91, 1], [115, 92, 1], [116, 92, 1], [117, 93, 1], [118, 94, 2], [119, 94, 3], [120, 95, 3], [121, 97, 3], [122, 98, 5]], 'P'); R([[108, 84, 1], [109, 86, 1], [120, 95, 1], [121, 97, 1]], 'c');
  };
  const mallet = (d, x, y) => { d.runs([[-24, 13, 3], [-23, 12, 4], [-22, 12, 4], [-21, 12, 4], [-20, 12, 3], [-19, 11, 4], [-18, 11, 4], [-17, 11, 4], [-16, 11, 4], [-15, 11, 3], [-14, 10, 4], [-13, 10, 4], [-12, 10, 4], [-11, 10, 4], [-10, 10, 3], [-9, 9, 4], [-8, 9, 4], [-7, 9, 4], [-6, 9, 4], [-5, 9, 3], [-4, 8, 4], [-3, 8, 4], [-2, 8, 4], [-1, 8, 4]].map(([a, b, w]) => [y + a, x + b, w]), 'W');
    d.runs([[-24, 13, 1], [-23, 12, 2], [-22, 12, 1], [-21, 12, 1], [-19, 11, 2], [-18, 11, 1], [-17, 11, 1], [-14, 10, 2], [-13, 10, 1], [-12, 10, 1], [-9, 9, 2], [-8, 9, 1], [-7, 9, 1], [-4, 8, 2], [-3, 8, 1]].map(([a, b, w]) => [y + a, x + b, w]), 'w'); d.runs([[-22, 15, 1], [-18, 14, 1], [-17, 14, 1], [-13, 13, 1], [-12, 13, 1], [-8, 12, 1], [-7, 12, 1], [-3, 11, 1], [-2, 10, 2], [-1, 9, 3]].map(([a, b, w]) => [y + a, x + b, w]), 'x'); d.art(x, y, MALLET); };

  const DAY = {
    1: '46271a', 2: '693a20', 3: '95582a', 4: 'd0903a', 5: 'f7c550', 6: 'fff0a0',
    7: 'f8d58c', 8: 'ffe9b4', M: '93b98f', m: '5d9a85',
    W: 'c0703c', w: 'dd9a52', x: '8c4238', X: '5e2a3a',
    S: 'dba24a', s: 'efc26c', k: 'bb7a36', z: '74433f',
    C: 'fff3d2', J: 'b9d6ac',
    H: 'fffbe8', P: 'fff0ce', c: 'f6cf9c', d: 'd98a6a', G: 'cfdcae', Y: 'edb452', Q: 'c98232',
    a: 'f0a35c', h: '4fa58f', t: '22706f', T: '1b5362', n: '1f2c66', N: '1a1426', g: '4fa58f',
    o: 'f07a4a', r: 'd8402f', q: '9b2038'
  };
  const TIME = {
    mouse: { 1: '16132f', 2: '2b2050', 3: '4c3357', 4: '8f5b4d', 5: 'd99a4e', 7: '1e2b63', 8: '2b4585', M: '2c2f6e', m: '1f1f50', W: '6f3f58', w: '9a5f66', x: '4a2a50', X: '2f1b42', S: '574080', s: '755395', k: '432f69', z: '2c1f52', C: 'e6d8ec', J: '9c84c4', H: 'fff8e6', P: 'f5e2cc', c: 'dba0a0', d: 'a8648a', G: 'cdbccb', Y: 'edb452' },
    share: { 1: '143a3a', 2: '1f5450', 3: '8a5a34', 4: 'd8ac5a', 5: 'f5d684', 7: '86cbb0', 8: 'bfe5c8', M: '6ab29b', m: '3b8a80', W: 'a8623e', w: 'cf8f55', x: '743d3c', X: '46283d', S: 'f3efd8', s: 'fffbec', k: 'cfe6cb', z: '86c2ac', C: 'fffbec', J: 'a4d8c0' },
    scholar: { 1: '103540', 2: '1a4e55', 3: '7d5230', 4: 'c98f3c', 5: 'fbd066', 7: '4fb8aa', 8: '9fe0c2', M: '3d9a86', m: '236f70', W: 'c87848', w: 'e8ab68', x: '8f4a40', X: '57304a', S: 'e6b860', s: 'f7d88e', k: 'c98f3e', z: '87573f', C: 'fffbec', J: 'a9dcc4' },
    cat: { 1: '35142f', 2: '5b2038', 3: '8d3c2c', 4: 'd8742e', 5: 'ffb840', 7: 'ee7446', 8: 'fcb45c', M: 'b34c56', m: '7b2e55', W: 'a4483c', w: 'd2743e', x: '6d2a44', X: '451c40', S: 'd07c3e', s: 'eda14e', k: 'a9552f', z: '6b2b44', C: 'ffe4b8', J: 'ee9c78', P: 'fde6c0', c: 'f0ac80', a: 'f5a34e' },
    ox: { 1: '2d1d49', 2: '4b2d60', 3: '7f4a5c', 4: 'c07a5c', 5: 'fbc07c', 7: 'f0a29c', 8: 'ffd3b6', M: 'b186b4', m: '6d50a0', W: 'b26a5e', w: 'd99478', x: '7c405e', X: '4b2954', S: 'd89a72', s: 'f1c08c', k: 'b8745e', z: '6d3f60', C: 'fff1e2', J: 'e2b6cc' }
  };
  const INK = {
    mouse: { head: 'b9a4e0', icon: 'b9a4e0', say: 'c4a8d8', btn: '43306e', rim: '6a5078', mark: 'fdeacb', btnText: 'fdeacb' },
    share: { head: 'bfe5c8', icon: 'bfe5c8', say: '9fd8bf', btn: '2a6b62', mark: 'fffbec', btnText: 'fffbec' },
    scholar: { head: '9fe0c2', icon: '9fe0c2', say: '8fd2ba', btn: '236f70', mark: 'fffbec', btnText: 'fffbec' },
    cat: { head: 'fcb45c', icon: 'fcb45c', say: 'f5a67c', btn: '7d2d44', mark: 'ffe9b4', btnText: 'ffe9b4' },
    ox: { head: 'f7b7a8', icon: 'f7b7a8', say: 'eeb0c0', btn: '6a4088', mark: 'ffe4cc', btnText: 'ffe4cc' }
  };

  const sky = (d, v) => {
    d.fill('7'); d.below([[20, 66], [26, 64], [18, 67], [30, 65], [22, 68], [38, 66]], 114, '8');
    d.runs([[60, 86, 30], [61, 94, 14], [57, 120, 20]], '8'); d.runs([[72, 118, 24], [76, 0, 10]], '7');
    if (v === 'mouse') { d.runs([[55, 46, 18], [56, 52, 26], [62, 96, 22], [63, 90, 16]], 'M'); d.stars([[54, 78], [57, 90, 2], [59, 41], [63, 60], [66, 84], [69, 47], [61, 71], [56, 34], [71, 98], [58, -14], [66, -30], [61, 190]], 'C'); }
  };
  const hills = (d, v) => {
    d.below([[10, 83], [8, 81], [9, 79], [7, 77], [8, 75], [6, 73], [7, 71], [6, 69], [8, 67], [5, 66], [7, 68], [6, 70], [8, 72], [9, 74], [8, 76], [10, 78], [9, 79], [12, 80], [11, 78]], 114, 'M');
    d.runs([[68, 70, 4], [69, 70, 6], [70, 71, 8], [71, 73, 9], [72, 77, 7], [73, 79, 9], [74, 84, 7], [75, 88, 5], [70, 64, 3], [71, 61, 4], [72, 58, 5]], v === 'mouse' ? 'J' : 'C');
    d.below([[16, 86], [12, 84], [14, 85], [18, 87], [22, 88], [20, 86], [12, 84], [16, 82], [14, 84], [10, 85]], 114, 'm');
  };
  const wall = d => {
    d.box(d.x0, 90, d.x1 - d.x0, 26, 'W'); d.runs([[101, 44, 30], [102, 50, 16], [107, 70, 22], [108, 76, 10], [99, 84, 14], [111, 40, 18]], 'w');
    d.stamp([[84, 101, 1], [91, 103], [79, 105], [128, 101], [-12, 104, 1], [-24, 102], [166, 103, 1], [180, 105]], STONE);
    d.below([[14, 89], [22, 88], [16, 90], [30, 89], [24, 88], [26, 90], [22, 89]], 97, '4');
    d.above([[5, 98], [3, 97], [6, 99], [4, 97], [7, 98], [3, 100], [5, 98], [6, 97], [4, 99], [8, 98], [3, 97], [5, 99], [6, 98], [4, 100], [7, 98], [3, 97], [5, 99], [8, 98], [4, 97], [6, 99], [5, 98], [3, 100], [7, 98], [4, 97], [6, 99], [5, 98], [4, 99], [8, 98], [10, 97]], 96, '3');
    d.runs([[89, 40, 12], [90, 60, 18], [92, 44, 10], [93, 74, 14], [92, 96, 12], [94, 52, 8], [91, 120, 10]], '5');
    d.runs([[87, 38, 20], [88, 36, 28], [89, 42, 30], [90, 50, 12], [86, 84, 18], [87, 80, 30], [88, 78, 40], [89, 86, 24], [90, 92, 9], [87, 134, 20], [88, 130, 24], [89, 138, 16]], 'C'); d.runs([[90, 44, 6], [91, 52, 9], [90, 88, 4], [91, 94, 6], [90, 142, 12]], 'J');
  };
  const ground = (d, v) => {
    d.below([[22, 115], [30, 114], [26, 116], [24, 115], [18, 114], [34, 115]], 'S');
    if (v !== 'share') { d.runs([[122, 142, 12], [123, 136, 18], [124, 140, 14], [125, 147, 7]], 'C'); d.runs([[125, 141, 6], [126, 145, 9]], 'J'); }
    d.runs([[123, 104, 24], [124, 98, 34], [125, 110, 22], [132, 132, 22], [133, 138, 16], [152, 52, 40], [153, 46, 58], [154, 60, 30], [134, 0, 14], [135, 0, 20]], 's');
    d.runs([[156, 96, 34], [157, 88, 50], [158, 100, 24], [148, 0, 12], [149, 0, 8], [160, 14, 30], [161, 20, 16]], 'k');
    d.below([[14, 165], [22, 167], [18, 166], [30, 168], [24, 167], [20, 165], [26, 166]], '2'); d.below([[24, 180], [40, 182], [30, 181], [36, 183], [24, 181]], '1');
    d.runs([[184, -30, 16], [196, 168, 18], [222, 8, 26], [223, 14, 12], [231, 104, 30], [232, 112, 14], [238, 0, 12], [252, 134, 20], [253, 142, 12], [262, 0, 18], [268, 70, 28], [282, 20, 30], [290, 96, 26], [304, 52, 34], [318, 0, 22], [326, 110, 30]], '2'); d.runs([[172, 0, 20], [173, 0, 12], [175, 128, 26], [176, 136, 18]], '1');
  };
  const stove = d => {
    d.runs([[110, 1, 35], [111, 0, 38], [112, 1, 37]], 'w', { edge: 0 }); d.runs([[110, 3, 12], [111, 1, 30]], 's', { edge: 0 }); d.box(1, 113, 36, 19, 'W'); d.runs([[113, 1, 36], [114, 3, 20], [114, 27, 10]], 'x');
    d.runs([[115, 31, 6], [116, 32, 5], [117, 32, 5], [118, 31, 6], [119, 31, 6], [120, 32, 5], [121, 33, 4], [122, 33, 4], [123, 32, 5], [124, 32, 5], [125, 31, 6], [126, 31, 6], [127, 30, 7], [128, 29, 8], [129, 29, 8], [130, 27, 10], [131, 24, 13]], 'x'); d.runs([[118, 35, 2], [119, 35, 2], [120, 35, 2], [121, 36, 1], [124, 35, 2], [125, 34, 3], [126, 34, 3], [127, 34, 3], [128, 33, 4], [129, 33, 4], [130, 31, 6], [131, 28, 9]], 'X');
    d.runs([[117, 5, 14], [118, 3, 18], [119, 2, 4], [119, 19, 3], [120, 2, 3], [120, 20, 3], [121, 20, 3], [122, 21, 3], [123, 21, 2], [124, 21, 2], [127, 21, 2], [128, 21, 1], [125, 2, 2], [126, 2, 2]], 'a');
    d.runs([[122, 25, 4], [123, 26, 3], [116, 24, 5]], 'w');
    d.runs([[132, 3, 20], [133, 5, 15], [134, 8, 9]], 'a'); d.runs([[132, 8, 10], [133, 10, 5]], '5'); d.runs([[132, 24, 14], [133, 27, 9]], 'z'); d.runs([[109, 7, 24], [110, 6, 27]], 'X'); d.art(4, 99, POT);
  };
  const jars = (d, two, snow) => {
    const R = two ? 40 : 61, W = n => n - (two ? 18 : 0);
    d.runs([[112, 104, W(50)], [113, 100, W(55)], [114, 98, W(58)], [115, 97, W(60)], [116, 97, W(60)], [117, 97, W(60)]], 'w', { edge: 0 });
    d.runs([[113, 102, 12], [114, 99, 8], [117, 98, W(50)]], 's', { edge: 0 });
    d.box(96, 118, R, 5, 'W'); d.runs([[118, 96, R], [122, 96, R]], 'x', { edge: 0 }); for (const [x, w] of [[96, 1], [106, 1], [119, 1], [129, 1], [142, 1], [151, 1]]) if (x < 96 + R) d.box(x, 118, w, 5, 'x');
    d.runs([[119, 98, 5], [120, 108, 7], [119, 121, 5], ...(two ? [] : [[120, 131, 7], [119, 144, 5]])], 'w', { edge: 0 }); d.runs([[123, 98, R - 2], [124, 102, R - 14]], 'z', { edge: 0 });
    if (!two) d.art(136, 91, JAR1); d.art(117, 91, JAR1); d.runs([[114, 121, 13], ...(two ? [] : [[114, 140, 13]])], 'x', { edge: 0 });
    d.art(102, 101, JAR2); d.runs([[117, 105, 9]], 'x', { edge: 0 });
    d.runs([[99, 122, 3], [100, 125, 4], [99, 129, 2], [105, 123, 4], [110, 106, 3], [111, 108, 3], ...(two ? [] : [[101, 143, 5], [102, 141, 3], [102, 147, 3]])], 'h', { edge: 0 });
    if (snow) { d.runs([[117, 96, 6], [118, 96, 4], [117, 116, 9], [118, 117, 5], [117, 133, 13], [118, 135, 8], [117, 149, 5]], 'C', { edge: 0 }); d.runs([[119, 96, 3], [119, 118, 3], [119, 137, 4]], 'J', { edge: 0 }); }
  };
  const eaves = d => {
    d.above([[3, 50], [4, 52], [2, 49], [5, 51], [3, 53], [4, 50], [2, 52], [6, 51], [3, 49], [4, 51], [5, 53], [2, 50], [4, 52], [3, 51], [5, 49], [3, 52], [4, 50], [6, 52], [2, 54], [4, 51], [3, 49], [5, 50], [4, 52], [3, 51], [2, 49], [5, 52], [4, 50], [3, 53], [6, 51], [4, 49], [3, 51], [5, 52], [2, 50], [4, 51], [3, 53], [5, 51], [4, 50], [6, 52], [3, 50], [2, 51], [4, 49]], '5');
    d.above([[5, 49], [3, 47], [4, 50], [6, 48], [3, 49], [5, 47], [4, 49], [7, 48], [3, 50], [5, 47], [4, 49], [6, 48], [3, 46], [5, 49], [4, 50], [7, 48], [3, 47], [5, 49], [6, 48], [4, 50], [3, 47], [5, 48], [7, 49], [4, 47], [3, 49], [6, 48], [5, 50], [4, 47], [3, 49], [6, 48], [5, 47], [4, 49], [7, 48]], '3');
    d.above([[8, 44], [5, 46], [7, 43], [9, 45], [4, 47], [8, 44], [6, 45], [10, 43], [5, 46], [7, 44], [9, 45], [6, 42], [8, 44], [5, 46], [10, 44], [7, 43], [8, 45], [6, 47], [9, 44], [5, 43], [7, 45], [5, 44]], '2');
    d.above([[16, 39], [12, 41], [20, 40], [14, 38], [18, 41], [22, 39], [16, 40], [20, 41], [16, 39]], '1');
    d.art(120, 52, 'CJ\nCJ\nCJ\nC.\nC.'); d.art(37, 51, 'CJ\nCJ\nC.\nC.'); d.art(88, 50, 'CJ\nCJ\nCJ\nCJ\nC.\nC.');
  };
  const shed = d => {
    d.box(106, 84, 66, 47, 'W'); for (const [x, y, h] of [[112, 86, 45], [147, 86, 45], [153, 86, 45], [161, 86, 45]]) d.box(x, y, 1, h, 'x'); d.box(106, 84, 3, 47, 'w'); d.box(169, 84, 3, 47, 'x'); d.runs([[96, 148, 5], [97, 154, 6], [108, 154, 7], [109, 148, 4], [121, 162, 6], [120, 154, 5]], 'w');
    d.box(114, 90, 31, 41, 'w'); d.box(116, 92, 27, 39, 'N'); d.box(114, 90, 31, 1, 'a');
    d.runs([[104, 118, 11], [105, 117, 13], [106, 117, 14], [107, 117, 14], [109, 117, 14], [110, 117, 13], [111, 118, 11], [113, 118, 12], [114, 117, 14], [115, 117, 15], [116, 117, 15], [118, 117, 15], [119, 117, 14], [120, 118, 12], [122, 117, 14], [123, 117, 15], [124, 117, 16], [125, 117, 16], [127, 117, 16], [128, 117, 15], [129, 117, 14]], 'Q'); d.runs([[105, 119, 7], [106, 118, 5], [114, 119, 8], [115, 118, 5], [123, 118, 8], [124, 118, 5]], 'Y'); d.runs([[108, 117, 14], [117, 117, 15], [126, 117, 16], [130, 118, 25]], 'z');
    d.box(143, 91, 9, 41, 'x'); d.box(143, 91, 7, 41, 'w'); d.runs([[97, 144, 5], [98, 144, 5], [122, 144, 5], [123, 144, 5]], 'x'); d.box(146, 109, 2, 4, 'N');
    d.runs([[131, 104, 70], [132, 104, 70]], 'x'); d.runs([[131, 104, 9], [131, 116, 7], [131, 146, 11], [131, 160, 8]], 'w'); d.runs([[133, 100, 78], [134, 108, 66]], 'z');
    d.runs([[84, 106, 66], [85, 108, 62], [86, 110, 40]], 'X'); d.runs([[78, 98, 82], [79, 97, 84], [80, 97, 84], [81, 98, 82], [82, 99, 80], [83, 101, 76]], '4'); d.runs([[81, 104, 9], [82, 101, 12], [83, 103, 8], [81, 122, 14], [82, 119, 11], [83, 122, 16], [82, 140, 9], [83, 146, 12], [81, 156, 12], [82, 163, 10], [83, 166, 9]], '3'); d.runs([[79, 100, 8], [80, 114, 10], [79, 131, 9], [80, 150, 12], [79, 168, 8]], '5');
    d.runs([[68, 124, 28], [69, 116, 45], [70, 111, 56], [71, 108, 63], [72, 105, 68], [73, 103, 72], [74, 101, 76], [75, 100, 78], [76, 99, 80], [77, 98, 82], [78, 98, 30], [78, 134, 20], [78, 160, 20], [79, 108, 14], [79, 142, 8]], 'C'); d.runs([[74, 150, 27], [75, 128, 50], [76, 116, 63], [77, 106, 74], [78, 104, 12], [78, 140, 14], [78, 166, 14]], 'J');
  };
  const mat = d => {
    d.runs([[140, 40, 108], [141, 39, 110], [142, 38, 112], [143, 37, 114], [144, 36, 116], [145, 35, 118], [146, 34, 120], [147, 33, 122], [148, 32, 124], [149, 31, 126], [150, 30, 128], [151, 29, 130], [152, 28, 132], [153, 27, 134]], '4', { edge: 0 }); d.runs([[154, 27, 134], [155, 28, 132]], '3', { edge: 0 }); d.runs([[156, 32, 126]], 'z', { edge: 0 });
    d.runs([[140, 40, 108], [143, 58, 22], [143, 96, 30], [147, 36, 26], [147, 88, 20], [147, 124, 22], [151, 32, 30], [151, 78, 34], [151, 128, 26]], '5', { edge: 0 }); d.runs([[142, 82, 14], [145, 40, 12], [145, 104, 26], [149, 60, 24], [149, 112, 16], [152, 46, 20], [152, 98, 22]], '3', { edge: 0 });
  };

  YUT.scene('ricecake', {
    pal: v => ({ E: 'c48a58', ...DAY, ...TIME[v] }), focus: [60, 122],
    ink: v => ({ head: 'f4c65a', mark: 'ffe9b4', name: 'fdeacb', year: 'fff3d2', say: 'e9b56a', btn: '8a4f28', btnText: 'ffe9b4', icon: 'f4c65a', ...INK[v] }),
    back(d, V, v) {
      const pull = !['share', 'scholar', 'cat', 'ox'].includes(v); sky(d, v); hills(d, v); wall(d); ground(d, v); stove(d);
      if (v === 'mouse') shed(d); else if (v === 'scholar') jars(d, 1); else if (v !== 'ox') jars(d, 0, v === 'share'); eaves(d);
      if (v === 'share') { d.box(39, 107, 51, 17, 'X'); d.stamp([[38, 119], [44, 118, 1], [50, 119], [57, 119, 1], [63, 118], [69, 119], [75, 119, 1], [80, 118], [86, 119, 1], [41, 113], [47, 114, 1], [53, 113], [59, 113], [65, 114, 1], [71, 113], [77, 113], [83, 114, 1], [39, 109, 1], [45, 108], [51, 109, 1], [57, 108], [63, 108, 1], [69, 108], [75, 109, 1], [80, 108]], LOG); d.runs([[105, 48, 26], [106, 42, 41], [107, 39, 49], [108, 38, 14], [108, 60, 20], [109, 62, 9], [124, 40, 58], [125, 60, 34]], 'C'); d.runs([[108, 44, 6], [109, 64, 5], [108, 72, 8]], 'J'); d.runs([[125, 76, 26], [124, 92, 12]], 'z');
        mat(d); d.runs([[146, 38, 40], [147, 42, 36], [148, 50, 20]], '3'); d.runs([[148, 84, 22], [149, 88, 14], [150, 104, 16], [150, 126, 16], [155, 74, 14], [154, 116, 14]], '3'); return; }
      if (v !== 'ox') d.runs([[146, 42, 36], [145, 46, 28], [147, 48, 34]], 'z');
      if (pull) { d.runs([[149, 84, 54], [150, 82, 58], [151, 90, 46]], 'z'); plate(d, 82, 55); d.runs([[140, 85, 3], [139, 122, 3], [141, 127, 4], [142, 88, 5], [142, 106, 4], [152, 72, 3], [153, 75, 2], [154, 110, 5], [155, 114, 2], [152, 124, 3]], 'Y'); }
      if (v === 'mouse') { d.runs([[139, 139, 2], [141, 141, 2], [137, 143, 2], [138, 147, 2], [135, 148, 2], [134, 144, 2]], 'Y'); return; }
      if (pull) { d.runs([[151, 136, 18], [152, 139, 15]], 'z'); mallet(d, 135, 142); d.runs([[158, 20, 15], [157, 22, 13], [155, 3, 10]], 'z'); d.art(3, 150, EMPTY); }
      if (v === 'scholar') {
        for (const [x, y, h] of [[80, 101, 6], [82, 100, 7], [84, 101, 6], [86, 101, 6], [92, 101, 6], [94, 100, 7], [96, 101, 5]]) d.box(x, y, 1, h, 'C'); d.runs([[105, 79, 2], [104, 81, 3], [103, 84, 3], [102, 87, 2]], 'C');
        d.runs([[149, 78, 48], [150, 76, 52]], 'z'); plate(d, 78, 46); d.runs([[142, 86, 5], [142, 110, 4], [153, 98, 5], [154, 102, 2], [152, 118, 3]], 'Y'); d.runs([[148, 126, 28], [149, 128, 26], [150, 136, 18]], 'z');
      }
      if (v === 'cat') { d.runs([[150, 82, 20], [151, 85, 15]], 'z'); d.runs([[148, 118, 34], [149, 122, 32], [150, 128, 20]], 'z'); d.runs([[153, 104, 4], [154, 108, 2], [152, 76, 3]], 'Y'); }
      if (v === 'ox') { d.runs([[147, 46, 26], [148, 42, 34]], 'z'); d.runs([[146, 108, 46], [147, 104, 50], [148, 112, 42], [149, 86, 30], [150, 90, 24]], 'z'); d.runs([[151, 76, 9]], 'z'); }
    },
    live(d, t, V, v, o) {
      const q = o.calm ? 0 : Math.max(0, t - 2), a = K.life(t, 1, o.poke), beat = (T, on, s = 0) => (q + s) % T >= T - on ? 1 : 0, step = (T, n) => Math.floor(q / T) % n, blink = n => K.life(t, n).shut > 1;
      const pull = !['share', 'scholar', 'cat', 'ox'].includes(v), warm = { [d.col('W')]: [[13, 0, 1], [14, 0, 1], [15, 0, 1], [16, 0, 1], [17, 0, 1], [18, 0, 1], [20, 1, 1], [21, 1, 1]] };
      if (v === 'share') d.snow(q, 'C', { fall: 7, wind: -1.4, no: (x, y) => y < 54 || y > 160 || x > 0 && x < 38 && y > 98 && y < 136 });
      d.art(5, 120, [FIRE, FIRE2, FIRE, FIRE3][step(.28, 4)]);
      const m = step(.7, 4), b1 = m === 1 || m === 2 ? 1 : 0, b2 = m === 2 || m === 3 ? 1 : 0;
      d.runs([[98, 18, 4], [97, 17, 6], [96, 17, 6], [95, 18, 6], [94, 18, 6], [93, 19, 6], [92, 21 + b1, 5], [91, 22 + b1, 5], [90, 23 + b1, 5], [89, 24 + b1, 4], [88, 25 + b1, 3], [85 - b1, 23, 3], [84 - b1, 21, 5], [83 - b1, 20, 5], [82 - b1, 19, 5], [81 - b1, 19, 4], [80 - b1, 19, 4], [79 - b1, 20, 3], [78 - b1, 21, 3], [77 - b1, 22, 3], [76 - b1, 24, 2], [70 - b2, 27 - b2, 3], [69 - b2, 26 - b2, 3], [68 - b2, 25 - b2, 3], [67 - b2, 24 - b2, 3], [66 - b2, 24 - b2, 2], [65 - b2, 24 - b2, 2], [59 - b1, 28 + b2, 2], [58 - b1, 27 + b2, 2]], 'C');
      d.runs([[97, 21, 2], [96, 21, 2], [95, 22, 2], [94, 22, 2], [93, 23, 2], [84 - b1, 24, 2], [83 - b1, 23, 2], [82 - b1, 22, 2]], 'J');
      if (pull) {
        const x = -beat(3.4, .5); d.me(59 + x, 146, { pose: LEAN, up: 0, shut: a.shut, lx: v === 'mouse' ? 3 : 1, glow: warm }); lump(d); strands(d, x); blob(d, x);
        if (v === 'mouse') { const n = beat(2.2, .8) ? step(.2, 2) : 0; d.art(127 - n, 122, THIEF, { flip: 1 }); return; }
        d.art(125, 134, INJ); d.art(19, 131 - beat(2.6, .4), EATER); return;
      }
      if (v === 'share') {
        d.me(56, 147, { up: a.up, shut: a.shut, leg: 0, gourd: 0, lx: 4, ly: 1 }); const y = 119 - a.up; d.runs([[y - 4, 50, 9], [y - 3, 47, 15], [y - 2, 45, 20], [y - 1, 44, 24], [y, 43, 27], [y + 1, 42, 9], [y + 1, 63, 8], [y + 2, 41, 5]], 'C'); d.runs([[y - 2, 60, 5], [y - 1, 58, 10], [y, 52, 18], [y + 1, 47, 4], [y + 1, 64, 7]], 'J');
        d.art(75, 148, INJ); d.art(83, 142, DISH); d.art(89, 137, INJ); d.art(107, 134 - beat(1.9, .3), SIT); if (blink(5)) d.runs([[140, 111, 1], [140, 114, 1]], 'C');
        d.art(129, 138, step(.3, 2) ? DOG2 : K.DOG, { nod: beat(3.1, .5) ? 9 : 0 }); d.art(118, 147, INJ); return;
      }
      if (v === 'scholar') {
        const y = d.me(59, 146, { up: a.up, shut: a.shut, lx: 4, ly: 1, glow: warm }); d.runs([[y, 43, 32], [y - 1, 41, 36]], 'X'); d.runs([[y - 2, 40, 38]], 's'); for (const [x, j] of [[42, 9], [53, 9], [64, 9], [47, 15], [58, 15], [53, 21]]) d.art(x, y - j, INJ);
        lump(d, -7); const c = step(.6, 4) === 1 ? 1 : 0; d.art(126, 112, SAGE); d.art(120 - c, 128, COINS); return;
      }
      if (v === 'cat') {
        const w = beat(2.4, .3); d.me(59, 146, { up: a.up, shut: a.shut, lx: 4, ly: 1, glow: warm }); blob(d, 4, 3 - a.up);
        const u = -a.up; d.runs([[107 + u, 84, 1], [108 + u, 82, 4], [109 + u, 82, 5], [110 + u, 82, 5], [111 + u, 81, 6], [112 + u, 81, 5], [113 + u, 80, 4]], 'P'); d.runs([[110 + u, 85, 2], [111 + u, 84, 3], [112 + u, 83, 3], [113 + u, 81, 3]], 'c');
        d.art(86 - w, 136, MOUSE); d.art(121 + w, 122, step(.5, 5) === 2 ? CAT2 : CAT);
        d.runs([[131, 121, 5], [132, 117, 8], [133, 115, 8], [134, 113, 6], [135, 111, 5], [136, 110, 4], [137, 109, 3], [138, 107, 4], [139, 106, 3], [140, 104, 4], [141, 103, 3], [142, 101, 4], [143, 99, 5], [144, 95, 8], [145, 94, 7], [146, 94, 5]], 'P'); d.runs([[133, 121, 2], [134, 117, 3], [135, 114, 2], [136, 113, 1], [138, 110, 1], [140, 107, 1], [142, 104, 1], [143, 102, 2], [145, 98, 4], [146, 95, 4]], 'c'); d.runs([[132, 119, 3], [144, 96, 3]], 'H'); return;
      }
      if (v === 'ox') {
        const n = q % 4.6, s = !q || n < .1 && q < 1 || n >= 4.2 ? 2 : n < .18 && q < 1 || n >= 4.12 ? 1 : 0, y = 146 - s; d.me(59, y, { pose: LEAN, big: s === 2, up: s ? 0 : a.up, shut: a.shut, lx: 3, ly: 1, gourd: s ? 0 : 1, glow: warm }); if (s) d.gourd(43, y - 33 - s * 3);
        const c = step(.45, 6); d.art(98, 117, c === 4 ? OX2 : OX); if (blink(8)) d.runs([[126, 101, 2], [127, 101, 2], [128, 101, 2]], 'a'); d.art(85, 135, TROUGH); d.runs([[134 - (c % 2), 95, 4], [135 - (c % 2), 94, 3]], '5'); d.art(s ? 80 : n > 3.9 ? 81 : 82, 146, BEAN);
      }
    }
  });
})();
