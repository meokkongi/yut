(() => {
  const { K } = YUT, { floor, max } = Math;
  const pad = s => { const L = s.trim().split('\n').map(q => q.trim()), w = max(...L.map(q => q.length)); return L.map(q => q.padEnd(w, '.')).join('\n'); };
  const BOW = { eyes: [[29, 13], [43, 14]], grow: 9, feet: 0, rows: `
    ....................KKKKKKKKKKKK.......................
    ................KKKKKKKKKKKKKKKKKKKK...................
    .............KKKKKKKKKKKKKKKKKKKKKKKKKK................
    ...........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..............
    ..........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK............
    .........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..........
    ........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.........
    ........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.......
    .......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK......
    .......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.....
    .......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK....
    .......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...
    .KKKK..KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.
    .jjjjjjjjKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.
    ........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK
    ........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK
    ........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK
    .KKKK...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj.
    KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKj..
    KKKKKKKKKKjKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKjj...
    .jjjjjjjjjj.jjjjKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKjjjj.....
    ................jjjjKKKKKKKKKKKKKKKKKKKKKjjjjj.........` };
  const MOM = `
    .....XXXX...........
    ...XXXXXXX..........
    ..XXXXXXXXXXX.......
    ..XXssssXXXXXYY.....
    ..XssssssXXXXX......
    ..sKssKssXXXX.......
    ..sKssKssXX.........
    ..ssssssp...........
    ...sssspp...........
    ....fssf............
    ...GGCCGgg..........
    ..GGGGqGGggg........
    .GGGGqqGGgggg.......
    GGGG.qqGGGggg.......
    GGG.GGqGGGgggg......
    GG..RqqRRRRRgg......
    ss.RRRqRRRRRRq......
    s..RRRRRRRRRRqq.....
    ..ORRRRRRRRRRqq.....
    ..ORRRRRRRRRRRqq....
    .OORRRqRRRRRRRqq....
    .ORRRRqRRRRqRRRqq...
    .ORRRqqRRRRqRRRqq...
    ORRRRqRRRRRqqRRRqq..
    ORRRRqRRRRRRqRRRqqq.
    ORRRqqRRRRRRqRRRRqq.
    .ffRRRRRRRRRRRRRqq..`;
  const BOWL = `
    ..........GG..............
    .........YOOOo.....GG.....
    ........YOOOOoo..YOOOo....
    ....YOOoOOOOooo.YOOOOoo...
    ...YOOOOoOOoooYOOOOOoooo..
    ...OOOOOooOoooOOOOOOoooo..
    .hhhhhhhheeeeeeeeeeeeeeex.
    hhhhheeeeeeeeeeeeeeeeeexxx
    .xxxxxxxxxxxxxxxxxxxxxxxx.
    .hheeeeeeeeeeeeeeeeeeexx..
    ..heeeeeeeeeeeeeeeeeexx...
    ...eeeeeeeeeeeeeeeexxx....
    .....eeeeeeeeeeexxxx......
    .......xxxxxxxxxx.........`;
  const LAMP = `
    ..YYY..
    .RRRRq.
    RRRRRqq
    RRZZRqq
    RZZZZRq
    RZZZZRq
    NZZZZNn
    NNZZNNn
    NNNNNNn
    .NNNNn.
    ..YYY..
    ...R...
    ...R...
    ...q...`;
  const JORI = `
    ..q..
    ..R..
    ..Y..
    .YYe.
    .YYe.
    YYYee
    YYYee
    YYeee
    .eee.`;
  const END = 'uuu\nutD', RAF = 'GGg\nRYq';
  const STONE = ['.hhh.\nhbbbW\n.WWW.', 'hhhh..\nhbbbbW\n.WWWW.', '..hhhh..\n.hbbbbeW\nhbbbbeeW\n.WWWWWW.'];
  const ROOF = [[51, 45, 64], [52, 44, 66], [53, 43, 68], [54, 42, 70], [55, 40, 74], [56, 39, 76], [57, 37, 80], [58, 36, 82], [59, 34, 86], [60, 32, 90], [61, 30, 94], [62, 28, 98], [63, 26, 102], [64, 23, 108], [65, 20, 114], [66, 17, 120], [67, 22, 110], [68, 32, 90], [69, 44, 66]];
  const mat = d => {
    d.runs([[151, 14, 64], [152, 18, 52], [153, 26, 34]], 'I'); d.runs([[140, 14, 62], [141, 13, 63], [142, 13, 62], [143, 12, 63], [144, 12, 62], [145, 11, 63], [146, 11, 62], [147, 10, 63], [148, 10, 62], [149, 9, 63], [150, 9, 62]], 'm');
    d.runs([[142, 17, 54], [145, 15, 55], [148, 14, 54]], 'k'); d.runs([[151, 9, 62]], 'e');
    for (const [y, x] of [[140, 14], [141, 13], [142, 13], [143, 12], [144, 12], [145, 11], [146, 11], [147, 10], [148, 10], [149, 9], [150, 9]]) { d.box(x, y, 3, 1, 'R'); d.box(x + 59, y, 3, 1, 'R'); } d.runs([[151, 9, 3], [151, 68, 3]], 'q');
  };

  const FRUIT = { h: 'f6cf9c', e: 'c48a58', x: '74433f', O: 'f07a4a', o: 'd8562f', G: '3f9a74', g: '22706f', Y: 'f4b93c', Z: 'fff0b0', R: 'd8402f', q: '9b2038', f: 'fdf0d2', X: '3a1a30' };
  const BOWL_LOW = BOWL.split('\n').slice(7).join('\n');
  const HOME = { pal: { f: 'fdf0d2', b: 'e09a3a', w: 'a8482f', h: 'f6c79a', W: 'a8482f', Z: 'fff0b0', e: 'c48a58' }, rows: pad(`
    ..........ffffffffff
    .......ffffffffffffffff
    .....fffffffffffffffffffff
    ...ffffffffffffffffffffffff
    ..ffffbbffffffffbbbfffffbbff
    .bbbbbbbbbbbbbbbbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    .wwwwwwwwwwwwwwwwwwwwwwwwwwww
    ...hhhhhhhhhhhhhhhhhhhhhhhh
    ...hhWWWWWWWhhhhWWWWWWWhhhh
    ...hhWZZWZZWhhhhWZWZWZWhhhh
    ...hhWZZWZZWhhhhWWWWWWWhhhh
    ...hhWZZWZZWhhhhWZWZWZWhhhh
    ...hhWWWWWWWhhhhWWWWWWWhhhh
    ...hhWZZWZZWhhhhhhhhhhhhhhh
    ...hhWZZWZZWhhhhhhhhhhhhhhh
    ...hhWZZWZZWhhhhhhhhhhhhhhh
    ..eeeeeeeeeeeeeeeeeeeeeeeeee`) };
  const HEAP = pad(`
    ..YZZYYYYa
    ..oaaooooo
    ...YYYYYYa
    ...aoooooo
    .YZZYYYYYa
    .oaaoooooo
    .YYYYYYYYa
    .aoooooooo`), BIG = pad(`
    ....YYYYY
    ..YZZZZYYYY
    .YZZYeeeYYYa
    .YZYYeYeYYYa
    YZYYYYYYYYYao
    YZeeYoooZeeao
    YYeYYo..ZYeao
    YYeeYo..ZeeYo
    YYYYYZZZZYYao
    .YYYYeYeYYao
    .YYYYeeeYaao
    ..aYYYYYaao
    ....ooooo`), GEMS = pad(`
    .R...R
    .RR.RR.R
    ..RRRRRR
    ...RqR
    ...RRqGGGG
    ffRRqGG..Gg
    fffRqG....g
    fffqqG....g`);
  const POUCH = pad(`
    ........OR..ORR..RR
    .......ORR.ORRR.RRR
    ........RRRRRRRRRR
    .........RRqRRqRq
    .......YYYYYYYYYYo
    ....Y...RRqRRqRqq
    ...Y..RROORRRRRRqqq
    ...Y.ROOORRRRRRRRRqq
    ...YROOORRRRRRRRRRRqq
    ...YROORRRRRRRRRRRRRRq
    ...ROORRGfGGfGRRRRRRqq
    ...ROORRfGGGGfRRRRRRRq
    ...ROORRGGGGGGRRRRRRRqq
    ...RORRRfGGGGfRRRRRRRqq
    ...RRRRRGfggfgRRRRRRRqq
    ...RRRRRRRRRRNRXXXXRRqq
    ...RRRRRRRRRRRNXXXXXXqq
    ...qRRRRRRRRRNRXXYYYoXq
    ....RRRRRRRRRRNXYZYYYoq
    ....qqRRRRRRRRRRqYYYYoq
    .....qqqRRRRRRqqqqqqq
    .......qqqqqqqqqqqq`);
  const COIN = [`
    ...YYYY
    .YZZYYYa
    .ZYYYYYao
    YZYoooYYao
    YYYo..ZYao
    YYYo..ZYao
    YYYYZZZYao
    .YYYYYYao
    .aYYYYaoo
    ...oooo`, `
    ...YYYY
    .YYYYZZa
    .YYYYYZZo
    YYYoooYZao
    YYYo..ZYao
    YYYo..ZYao
    YYYYZZZYao
    .YYYYYYao
    .aYYYYaoo
    ...oooo`].map(pad);
  const NEEDLE = pad(`
    ...............SS
    ..............SSSS
    .............SS.ST
    ............SS.SST
    ............SSSST
    ...........SSSTT
    ..........SST
    .........SST
    ........SST
    .......SST
    ......SST
    .....SST
    ....SST
    ...SST
    ..SST
    ..ST
    .ST
    .T`);
  const GUEST = { pal: { X: '0b0d15', x: '3a1a30', q: '9b2038', R: 'd8402f', s: 'f6c79a', p: 'd98a6a', K: '0b0d15', v: 'ffd766', P: 'e09a3a', d: 'a8562f', f: 'fdf0d2', B: '3a1a30', u: 'c4a8de' }, rows: pad(`
    ..........................vvvvPPPP
    .......................vvvPPPPqqPPPPP
    ......XXXX..........vvvPPPPPPPqqPPPPPPP
    .....xXXXXX.......vvPPPPPPPPPPqqPPPPPPPP
    .....xXXXXX......vvPPPPPPPPPPPqqPPPPPPPPP
    .....xqqqqX.....vvPPPPPPPPPPPqqPPPdPPPPPPP
    ..xxXXXXXXXXX..vPPPPPdPPPPPPPqqPPPdPPPPPdd
    .xxXXXXXXXXXXXvPPPPPPdPPPPPPPqqPPdPPPPPPddd
    ....ssssssp..PPPPPPPPdPPPPPRRRPPPdPPPPPdddd
    ....ssssssspfPPPPPPPdPPPPPRqRRPPPdPPPPPdddd
    ....sKKsKKspffPPPPPPdPPPPPRqqRPPdPPPPPddddd
    ....sssssssspfPPPPPdPPPPPPRqqRPPdPPPPPddddd
    ....sssBBBspfPPPPPPdPPPPPPqqRPPPPPPPPddddd..ff
    .....sssBsp.PPPPPPdPPPPPPPqqRPPPPPPPdddddd.ffff
    .......BB.PPPPPdddPPPPPPPqqPPPPPPPdddddddffffffu
    ..sssffPPdddddddddPPPPPPPqqdddddddddddddffuffffu
    .sssssffdddddddddddddddddddddddddddddddfffuffffu
    .ssp.ffddddddddddddddddddddddddddddddd..fu.ffuu`) };
  const MAGPIE = { pal: { K: '0b0d15', n: '22706f', T: '4a9486', b: '1c4650', 9: 'fffbf0', s: 'c4a8de' }, rows: pad(`
    ...KKKK
    ..KKKKKK
    .KKK9KKKK
    KK.KKKKKKK
    ....KKKKKKKn
    ....9999nnnnn
    ....99999nnnTbb
    ....s99999bbbTTb
    .....s999nKKbbTTb
    ......sssKKK..nbTTb
    ........K..K...nnbbTb
    .......KK.KK.....nnnn`) };
  const BOX = { pal: { q: '3a1a30', R: '9b2038', Y: 'f4b93c', o: 'd8562f', Z: 'fff0b0', f: 'fdf0d2', G: '3f9a74', O: 'f07a4a' }, rows: pad(`
    ..YYYYYYYYYYYYYYYYYYYYYYYY
    ..YqqqqqqqqqqqqqqqqqqqqqqY
    ..YqqRRRRRRRRRRRRRRRRRRqqY
    ..YqqRRRRRRRRRRRRRRRRRRqqY
    ..YqqRRRRRRRRRRRRRRRRRRqqY
    ..YqqZZqqqqqqqqqqqqqGGqqqY
    ..YZZYYYqGGYYYYYYYYGGGGqOY
    .ZZYYoYYYGGGYYYYYYYYGGYYOOO
    .ZYYYYYoYYYYYYYYYYYYYYYYYOYY
    YYYYYYYYYYYYYYYYYYYYYYYYYYYY
    YRRRRRRRRRRRRRRRRRRRRRRRRRRY
    YRRYRRRRRRRRRRRRRRRRRRRYRRqY
    YRYYYRRRRRRRRRRRRRRRRRYYYRqY
    YRRYRRRRRRRRRRRRRRRRRRRYRRqY
    YRRRRRRRRRRRRRRRRRRRRRRRRRqY
    YYYRRRRRRRRRRRRRRRRRRRRRRYYY
    YYYqqqqqqqqqqqqqqqqqqqqqqYYY`) };
  const SLY = { pal: K.KID.pal, rows: pad(K.KID.rows).split('\n').map((r, i) => ({ 6: '..sssKsKs..', 7: '..sssKsKs..', 8: '..sssstRs..', 11: 'NNRRRRRrrnn', 12: 'N.NNNNNnn.n' })[i] || r).join('\n') };
  const HOPKID = { pal: K.KID.pal, rows: pad(K.KID.rows).split('\n').map((r, i) => i === 15 ? '..bb...bb..' : i === 16 ? '..BB...BB..' : r).join('\n') };
  const WAG = { pal: K.DOG.pal, rows: pad(K.DOG.rows).split('\n').map((r, i) => i === 4 ? 'ywwwoooo.y.' : i === 5 ? '.Kwwooo.yo.' : r).join('\n') };
  const SHOE = pad(`
    ..DD
    .DDDD
    .DDDDDD
    .DDDDDDDD.............DDDDDDDDDDDDDDDDDDDD
    .DtttDDDDDDDD......DDDDDDDDDDDDDDDDDDDDDDDD
    ..DDDtttDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD
    ..DDDDffDDDDDDDDDDDDDDDDDDDDDDDDDDDffDDDDDD
    ...DDfDDfDDDDDDDDDDDDDDDDDDDDDDDDDfDDfDDDDD
    ...DDfDDDfffDDDDDDDDDDDDDDDDDDDfffDDDfDDDDD
    ....DDffDDDDfffffffDDDDDDDfffffDDDDffDDDDD
    .....DDDDDDDDDDDDDDfffffffDDDDDDDDDDDDDDDD
    ......DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD
    .......fffffffffffffffffffffffffffffffffff
    .........xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`);
  const HAND = pad(`
    .........sssss
    ......ssssssssss
    ....ssssssssssssp
    ..sssssssssssssspp
    .ssssssssssssssspp
    .sssssspsssssssspp
    .ssssssppppssssspp
    ..ssssssssssssspp
    .sssssssppppsspp
    .sssssssssssspp
    ..ppsssspppppp
    ..ssssssssspp
    ...ppppppppp`);

  const boxes = (d, L, c) => { for (const [x, y, w, h] of L) d.box(x, y, w, h, c); };
  const CLOD = [`
    ....cccccc
    ..cccccccccc
    .ccccccccccccv
    ccccccccccccvv
    .ccccccccvvvv
    ...vvvvvvv`, `
    ...ccccc
    .ccccccccc
    cccccccccvv
    .cccccvvvv
    ...vvvv`, `
    ..ccc
    .cccccv
    cccccvv
    .vvvvv`].map(pad);
  const WAY = [[121, 50, 103], [123, 51, 102], [125, 53, 104], [127, 53, 106], [129, 55, 105], [131, 56, 107], [133, 56, 109], [135, 58, 108], [137, 59, 111], [139, 59, 112], [141, 60, 111], [143, 60, 114], [145, 61, 116], [147, 60, 115], [149, 60, 118], [151, 59, 120], [153, 57, 119], [155, 57, 122], [157, 55, 124], [159, 53, 123], [161, 54, 126], [163, 57, 124], [165, 63, 73], [165, 78, 116], [167, 84, 101]];
  const PILE = [`
    .......cccc
    .....cccccccc
    ....cccccccccc
    ..ccccccccccccc
    ..cccccccccccccv
    .ccccccccccccccvv
    .cccccccccccccvvvv
    cccccccccccccvvvvv
    ccccccccccvvvvvvvvv
    ccccccvvvvvvvvvvvvv
    .cccvvvvvvvvvvvvvv
    ..vvvvvvvvvvvvvv`, `
    ....ccccc
    ..cccccccc
    .cccccccccv
    .ccccccccvvv
    cccccccccvvv
    cccccvvvvvvvv
    .vvvvvvvvvvv`].map(pad);
  const SOIL = ['.55.\n5566\n.77.', '.55\n557\n77.', 'hh.\nhee\n.77', '.cc..\ncccvv\n.vv..', 'cc\nvv'];
  const path = d => {
    WAY.forEach(([y, l, r], i) => { d.box(l, y, r - l, 2, '6'); if (y < 163) { d.box(l, y, 3, 2, '7'); d.box(r, y, i % 5 === 2 ? 1 : i % 3 ? 3 : 2, 2, 'v'); if (i % 4 > 1) d.box(r + 1, y, 3, 1, 'c'); } });
    d.runs([[121, 51, 51], [122, 51, 51], [123, 52, 49], [124, 52, 49], [125, 55, 48], [126, 55, 49], [127, 56, 48], [128, 57, 47], [129, 59, 44], [130, 60, 44], [131, 60, 42], [132, 61, 43], [133, 63, 40], [134, 64, 41], [135, 66, 37], [136, 67, 35], [137, 69, 32], [138, 71, 33], [139, 73, 28], [140, 76, 26], [141, 79, 20], [142, 82, 18], [143, 86, 10]], '5');
    d.runs([[121, 53, 48], [122, 53, 48], [123, 54, 46], [124, 55, 45], [125, 57, 43], [126, 58, 43], [127, 60, 40], [128, 62, 37], [129, 63, 36], [130, 66, 32], [131, 68, 29], [132, 71, 25], [133, 74, 20], [134, 78, 13]], '4'); d.runs([[121, 57, 42], [122, 58, 40], [123, 61, 35], [124, 64, 30], [125, 69, 19]], 'y');
    d.runs([[131, 82, 7], [132, 79, 4], [132, 88, 4], [133, 77, 3], [133, 91, 2], [134, 76, 2]], '5'); d.runs([[138, 74, 9], [139, 71, 5], [139, 82, 5], [140, 69, 3], [140, 86, 3], [141, 68, 2], [141, 88, 2]], '6');
    d.runs([[145, 87, 11], [146, 83, 6], [146, 96, 5], [147, 81, 3], [147, 100, 3], [148, 80, 2], [148, 102, 2], [149, 79, 2]], '7'); d.runs([[144, 90, 7], [146, 90, 5]], '5');
    d.runs([[153, 71, 12], [154, 67, 6], [154, 81, 6], [155, 65, 3], [155, 86, 3], [156, 64, 2], [156, 88, 2], [157, 63, 2]], '7'); d.runs([[152, 74, 7], [154, 75, 5]], '5');
    d.runs([[160, 98, 11], [161, 94, 5], [161, 108, 5], [162, 92, 3]], '7');
    d.stamp([[97, 139, 1], [108, 148], [70, 147, 1], [100, 154, 1], [113, 154, 2], [106, 142, 2], [97, 129, 2], [66, 161, 2], [79, 160, 1], [106, 136, 3], [88, 151, 4], [113, 160, 3], [66, 135, 1], [72, 164, 3], [93, 165, 4], [84, 158, 3]], SOIL);
    for (const [x, y, k, f] of [[100, 118, 1, 0], [104, 124, 2, 0], [106, 130, 0, 1], [111, 138, 2, 1], [113, 142, 1, 0], [116, 149, 0, 0], [121, 156, 2, 0], [124, 160, 1, 1], [43, 117, 1, 0], [49, 123, 2, 1]]) d.art(x, y, CLOD[k], { flip: f });
    d.art(46, 119, PILE[1]); d.art(53, 124, PILE[0]); d.art(47, 150, PILE[1], { flip: 1 }); d.art(42, 157, CLOD[0]);
  };
  const HEM = [[-70, 76, 97], [6, 16, 96], [22, 14, 95], [36, 10, 94], [46, 8, 92], [54, 8, 90], [62, 8, 88], [70, 7, 86], [77, 7, 84], [84, 7, 82], [91, 6, 80], [97, 6, 78], [103, 6, 76], [109, 5, 74], [114, 5, 72], [119, 4, 70]];
  const elder = d => {
    d.runs([[151, 80, 74], [152, 78, 76], [153, 84, 58], [146, 122, 32], [147, 126, 28], [150, 128, 26]], 'I');
    for (const [x, y] of [[122, 128], [84, 137]]) { d.box(x + 23, y - 14, 19, 8, '9'); d.box(x + 35, y - 14, 7, 8, '7'); d.box(x + 22, y - 6, 21, 2, 'q'); d.box(x + 22, y - 6, 8, 2, 'R'); d.box(x + 23, y - 4, 19, 8, 'f'); d.box(x + 22, y - 4, 1, 8, 'P'); d.box(x + 37, y - 4, 5, 8, 'P'); d.art(x, y, SHOE); }
    for (const [y, h, x] of HEM) { const e = 176 + (96 - x >> 1); d.box(x, y, e - x, h, 'J'); d.box(x, y, 2, h, 'f'); d.box(e - 9, y, 9, h, 'U');
      for (const [k, w, c] of [[14, 3, 'U'], [17, 2, 'V'], [34, 5, 'U'], [39, 2, 'V'], [58, 3, 'U'], [70, 6, 'U'], [76, 2, 'V']]) if (y > 46) d.box(x + k + (97 - x) * (k > 50 ? 1.1 : k > 30 ? .8 : .4), y, w, h, c); }
    d.runs([[119, 70, 118], [122, 70, 119]], 'U'); d.runs([[120, 70, 119], [121, 70, 119]], 'J'); d.runs([[123, 72, 26], [123, 104, 40], [123, 150, 34]], 'V');
    d.box(94, 48, 84, 5, '8'); d.box(94, 48, 84, 1, 'G'); d.box(94, 52, 84, 1, 'D');
    boxes(d, [[73, 60, 4, 88]], 'e'); boxes(d, [[73, 60, 1, 88]], 'h'); boxes(d, [[76, 62, 1, 86]], 'x'); boxes(d, [[72, 53, 6, 2], [71, 55, 8, 5], [72, 60, 6, 2], [77, 99, 1, 5]], 'e'); boxes(d, [[72, 55, 2, 4]], 'h'); boxes(d, [[78, 56, 1, 4], [76, 61, 2, 1]], 'x'); d.runs([[147, 70, 10], [148, 68, 14]], 'I');
    d.art(66, 76, HAND, { pal: { s: 'f6c79a', p: 'd98a6a' } });
    boxes(d, [[88, -70, 34, 106], [85, 36, 37, 8], [82, 44, 40, 8], [79, 52, 43, 8], [77, 60, 45, 8], [76, 68, 45, 8], [76, 76, 44, 5], [78, 81, 41, 5], [83, 86, 34, 4], [90, 90, 24, 3]], 'J');
    boxes(d, [[88, -70, 2, 106], [85, 36, 2, 8], [82, 44, 2, 8], [79, 52, 2, 8], [77, 60, 2, 8], [76, 68, 2, 11]], 'f');
    boxes(d, [[118, -70, 4, 130], [117, 60, 4, 16], [114, 76, 5, 8], [108, 84, 8, 4], [98, 88, 14, 3], [100, 40, 2, 20], [98, 60, 3, 16], [96, 70, 3, 14]], 'U'); boxes(d, [[121, 36, 1, 40], [119, 76, 1, 6], [90, 92, 22, 1], [84, 89, 7, 1], [79, 85, 5, 1], [76, 80, 2, 1]], 'V');
  };

  const WARE = {
    mother: d => d.runs([[152, 104, 24], [153, 108, 18]], 'I'),
    pouch: d => { d.runs([[151, 85, 25], [152, 90, 17], [150, 116, 26], [151, 118, 25], [152, 124, 16], [152, 143, 9]], 'I'); d.runs([[149, 134, 5], [150, 141, 3], [153, 146, 4]], '2'); },
    guest: d => { d.runs([[151, 81, 24], [152, 85, 16], [151, 107, 45], [152, 114, 36]], 'I'); d.box(63, 106, 28, 2, 'q'); d.box(63, 106, 28, 1, 'W'); d.box(65, 108, 3, 5, 'q'); d.box(86, 108, 3, 5, 'q'); d.box(68, 108, 18, 1, 'q'); for (const x of [67, 79]) { d.box(x, 101, 8, 1, 'f'); d.box(x, 102, 8, 2, 'G'); d.box(x + 1, 104, 6, 1, 'g'); d.box(x + 2, 105, 4, 1, 'g'); d.box(x + 1, 100, 5, 1, 'f'); d.box(x + 5, 100, 1, 1, 'O'); } },
    gate: d => { d.runs([[150, 10, 50], [151, 14, 40], [149, 2, 14], [152, 130, 22], [151, 128, 25]], 'I'); d.stamp([[4, 138], [66, 156, 1], [2, 151, 1], [126, 126], [136, 131, 1]], ['.cc.\ncccv\n.vv.', 'cc.\nccv']); },
    elder,
    child: d => {
      d.runs([[151, 84, 24], [152, 88, 16]], 'I');
      boxes(d, [[113, 125, 36, 2], [108, 127, 46, 3], [104, 130, 50, 4], [102, 134, 52, 5], [105, 139, 49, 4], [103, 143, 51, 4], [107, 147, 45, 3], [112, 150, 38, 2]], 'L');
      boxes(d, [[118, 127, 26, 2], [113, 129, 35, 3], [109, 132, 42, 5], [111, 137, 41, 4], [109, 141, 42, 4], [113, 145, 36, 3], [118, 148, 26, 2]], 'l');
    }
  };
  const STARS = { gate: [[44, 14], [47, 138], [58, 8, 2], [59, 8, 2], [62, 148], [40, 126], [52, 28], [-8, 30], [-15, 112], [-24, 60], [-31, 140], [-40, 18], [-6, 146], [50, -18], [70, -31], [46, 174], [63, 187]], child: [[42, 20], [45, 131], [-10, 44], [-22, 120], [-34, 12], [41, -20], [44, 176]] };
  const BP = { pal: FRUIT }, LOOK = { pouch: { lx: 2 }, guest: { lx: 1 }, gate: { rim: '4a2c78' }, elder: { lx: 2, ly: -2 }, child: { lx: 2, rim: '1c4a78' } };
  const LIVE = {
    mother: (d, q, o, go, tick, t) => { const k = go && K.mod(q, 4.3) > 3.2 ? floor(q * 5) & 1 : 0, s = K.life(t, 5).shut > 1; d.art(65, 98 - k, k ? HOPKID : K.KID); if (s) d.runs([[104 - k, 69, 1], [104 - k, 72, 1]], 's'); d.runs([[108 - k, 75, 3], [107 - k, 77, 2]], 'N'); d.runs([[106, 79, 1]], 's'); d.art(79, 88, MOM, { nod: go && K.mod(q, 4.3) > 1.8 && K.mod(q, 4.3) < 2.7 ? 9 : 0 }); d.art(102, 139, BOWL, BP); },
    pouch: (d, q, o, go, tick) => {
      const k = go && K.mod(q, 4) > 2.8 ? 1 : 0, c = go ? [2, 2, 1, 0, 0, 0, 1, 2][floor(q * 2) & 7] : 0;
      d.art(86, 131, HEAP, BP); d.art(101, 131, GEMS, BP); d.art(91, 128, BIG, { pal: { ...FRUIT, e: 'e09a3a' } }); d.art(84, 139, BOWL_LOW, BP); d.art(114, 128, POUCH, BP);
      d.art(129 + k, 124 - k, NEEDLE, { pal: { S: 'b4dccf', T: '1c4650' } });
      d.runs([[126 - k, 141 + k, 3], [125 - k, 138 + k, 3], [126 - k, 137 + k, 1], [127 - k, 136, 2], [128 - k, 135, 1], [129 - k, 134, 1], [129, 134, 1], [130, 134, 1], [131, 133, 1], [132, 133, 1], [133, 132, 1], [134, 132, 1], [135, 131, 1], [136, 130, 1], [137, 129, 1], [138, 128, 1]], 'N');
      d.art(140 + c, 142, COIN[c & 1], BP);
    },
    guest: (d, q, o, go, tick) => {
      const s = tick(.5, 3); for (const x of [70, 82]) d.runs(s === 0 ? [[99, x + 1, 1], [98, x + 1, 1], [97, x + 2, 1], [96, x + 2, 1], [94, x + 1, 1]] : s === 1 ? [[99, x + 2, 1], [98, x + 1, 1], [97, x + 1, 1], [95, x + 2, 1], [94, x + 2, 1]] : [[98, x + 1, 1], [97, x + 1, 1], [96, x + 2, 1], [95, x + 2, 1], [93, x + 1, 1]], 'P');
      const n = go && K.mod(q, 4.6) > 3.5 ? 1 : 0; d.art(77, 138, BOWL, BP); d.art(105, 133, GUEST, { nod: n ? 14 : 0 });
      d.runs([[130, 134, 8], [131, 130, 14], [132, 127, 19], [133, 125, 23], [134, 123, 13], [134, 141, 8], [135, 122, 8], [135, 145, 5], [136, 121, 5], [133 + n, 116, 3], [134 + n, 114, 6], [135 + n, 114, 5], [138 + n, 111, 6], [138 + n, 119, 3], [139 + n, 110, 3]], 'c'); d.runs([[134, 136, 5], [135, 130, 4], [136, 126, 2], [135, 142, 3], [136, 146, 4], [135 + n, 117, 2]], 'v');
    },
    gate: d => d.art(126, 132, BOWL, BP),
    elder: (d, q, o, go) => {
      const k = go ? [0, 1, 1, 0, 0, -1, -1, 0][floor(q * 1.7) & 7] : 0;
      boxes(d, [[127, 47, 9, 7], [125, 49, 13, 3]], 'q'); boxes(d, [[128, 48, 5, 3]], 'R'); boxes(d, [[128, 54, 3, 30], [134, 54, 3, 22]], 'q'); boxes(d, [[128, 54, 1, 30], [134, 54, 1, 22]], 'R');
      for (const [x, y] of [[126, 84], [132, 76]]) { boxes(d, [[x + k, y, 7, 3]], 'Y'); boxes(d, [[x + k, y + 3, 7, 14], [x + k * 2, y + 17, 7, 3]], 'q'); boxes(d, [[x + k, y + 3, 2, 14], [x + k * 2 + 4, y + 5, 1, 14]], 'R'); }
      if (go && K.mod(q, 6) > 4.6 && floor(q * 4) & 1) { d.runs([[137, 86, 2]], 'C'); }
    },
    child: (d, q, o, go, tick) => {
      const n = go && K.hs(floor(q * 2.4), 41) > .6 ? 1 : 0, wag = go && K.mod(q, 3.1) > 1.7 && floor(q * 6) & 1, z = tick(.6, 3);
      d.art(72, 103, wag ? WAG : K.DOG, { flip: 1, pal: { o: 'b8683a', y: 'd98f4a', d: '74433f' } });
      d.art(83, 138, BOWL, BP); if (n) boxes(d, [[107, 133, 2, 4], [151, 134, 2, 4], [121, 125, 20, 2], [111, 145, 2, 2]], 'l');
      for (const [x, y, k] of [[111, 128, 0], [148, 131, 1], [119, 121, 2], [150, 145, 0], [138, 122, 1]]) if (k !== z || !go) { d.box(x - (k ? 1 : 0), y, k ? 3 : 1, 1, 'Z'); if (k) d.box(x, y - 1, 1, 3, 'Z'); }
      d.art(115, 129 - n, BOX, { till: 135 }); d.art(115, 129, { pal: BOX.pal, rows: BOX.rows.split('\n').map((r, i) => i < 6 ? r.replace(/./g, '.') : r).join('\n') });
      d.art(124, 133, SLY);
    }
  };
  const OVER = {
    guest: (d, q, o, go) => {
      d.runs([[120, 32, 11], [121, 27, 22], [122, 24, 29], [123, 22, 34], [124, 21, 37], [125, 20, 40], [126, 20, 21], [126, 45, 16], [127, 20, 14], [127, 49, 9], [128, 19, 8], [129, 20, 3]], 'c'); d.runs([[126, 41, 4], [127, 34, 4], [127, 46, 3], [128, 27, 4], [127, 58, 4], [128, 50, 5], [129, 23, 2], [130, 20, 2]], 'v');
      const m = go ? K.mod(q, 5) : 0, h = m > 3 && m < 3.2 ? 1 : 0; d.art(27, 110 - h, MAGPIE, { flip: 1, nod: m > 3.6 && m < 4.2 ? 4 : 0 });
      d.snow(q, 'c', { fall: 7, wind: -1.4, no: (x, y) => y > 158 || y < 38 || x > 38 && x < 116 && y > 44 && y < 118 || x > 12 && x < 69 && y > 118 && y < 150 || x > 107 && y > 126 && y < 151 });
    },
    gate: (d, q, o, go) => {
      for (const [x, y, k, f] of [[20, 120, 0, 0], [36, 122, 1, 0], [9, 129, 2, 0], [48, 131, 0, 1], [26, 130, 2, 1], [55, 142, 2, 0], [12, 144, 1, 0], [30, 145, 0, 0], [6, 135, 2, 1]]) d.art(x, y, CLOD[k], { flip: f });
      const m = go ? K.mod(q, 4.4) : 0; if (m > 3 && m < 3.7) d.box(58, 136 + floor((m - 3) * 18), 2, 2, 'c');
    }
  };

  const BASE = {
    0: '22706f', 1: '46988a', A: 'f6c79a', Q: 'fdf0d2', M: '6fae9a',
    C: 'fdf0d2', 2: 'c9e2b9', I: '8cc4ac', 3: 'b2d9b2', P: 'f6cf9c', c: 'fdf0d2', v: 'c9e2b9',
    L: 'fff0b0', l: 'ffd766', m: 'ffd766', k: 'f4b93c', f: 'fdf0d2',
    T: '1c4650', t: '2b6a6c', u: '4a9486', D: '152b3c',
    W: 'a8482f', w: 'd9773c', x: '74433f', X: '3a1a30',
    G: '3f9a74', g: '22706f', R: 'd8402f', q: '9b2038', Y: 'f4b93c',
    y: 'ffd766', Z: 'fff0b0', a: 'f7a948',
    b: 'd39a68', O: 'f07a4a', o: 'd8562f', s: 'f6c79a', p: 'd98a6a', K: '1a1426', h: 'f6cf9c', e: 'c48a58', N: '2f4a9a', n: '1f2c66'
  }, WHEN = {
    pouch: { 0: '7a2448', 1: 'b83f4e', A: 'f08a5c', Q: 'ffe3a4', M: 'cc6478', C: 'fff0dc', 2: 'f8d3c2', I: 'e39a9c', 3: 'f3c4b6', P: 'ffdf9a', c: 'fff0dc', v: 'f8d3c2' },
    guest: { 0: '43347a', 1: '6d55a2', A: 'b98cc6', Q: 'e6c3de', M: '8a6cb4', C: 'dcc6ec', 2: 'ceb2e2', I: 'a586cc', 3: 'ceb2e2', P: 'e8d2ea', c: 'fffbf0', v: 'c4a8de', L: 'fbe6c2' },
    gate: { 0: '130e2a', 1: '1d1440', A: '2a1a54', Q: '3a2468', M: '1a1138', C: '43307c', 2: '392872', I: '281a56', 3: '392872', P: '4e3a8c', c: 'b9a2e6', v: '8068bc', L: 'b0603c', l: '6a3550', 4: 'f7a948', 5: 'b5613c', 6: '6e3640', 7: '4a2440',
      T: '1a1644', t: '2a2562', u: '40397e', D: '100c26', W: '7a3038', w: 'b5563a', x: '4a2038', b: '6a4058', h: '9a6468', e: '52304e', G: '2a6a62', g: '1c4a54' },
    elder: { 0: 'f0ac34', 1: 'f6c456', A: 'fad97c', Q: 'fdecb0', M: 'c8a24a', C: 'fff6dc', 2: 'f8e3b2', I: 'e4b878', 3: 'f3d9a0', P: 'f3cf86', c: 'fffbea', v: 'f8e3b2', J: 'e2f2d8', U: 'b8dfc4', V: '84c0a6', 8: '3f8a7c', 9: 'd4bce0', 7: 'a988c4' },
    child: { 0: '12205a', 1: '1b4a94', A: '2f7ab8', Q: 'f2cf7c', M: '1f4a80', C: '26688e', 2: '205a80', I: '184668', 3: '205a80', P: '2f789a', c: '86d0dc', v: '4a9cb4', L: '3f8f84', l: 'f0c860', m: 'e0a848', k: 'c07f3a',
      T: '143450', t: '1f5068', u: '35728a', D: '0d1f38', W: '8a3838', w: 'c0603a', x: '55304a', b: '8a6a6a', h: 'b88a78', e: '6a4a60', G: '2f7a70', g: '1c5a62' }
  }, INK = {
    pouch: { head: 'ffd0b0', name: '4a1636', year: '2a1024', say: '8f2a4a', btn: 'a02f50', icon: 'ffd0b0' },
    guest: { head: 'e0c8f0', name: '33205a', year: '1f1438', say: '5a4090', btn: '5a4090', icon: 'e0c8f0' },
    gate: { head: 'b9a2e6', name: 'fdeacb', year: 'f6f4ea', say: 'bda8ea', btn: '6a4fae', icon: 'b9a2e6' },
    elder: { head: '7a3a1c', mark: '4a1f1c', name: '4a1f1c', year: '2a1420', say: '8f4a1c', btn: 'b0601c', icon: '7a3a1c' },
    child: { head: '9ad4e4', name: 'fdeacb', year: 'f6f4ea', say: 'a2dcea', btn: '12386a', icon: '9ad4e4' }
  };

  YUT.scene('greet', {
    pal: v => ({ ...BASE, ...WHEN[v] }),
    focus: [77, 98], ink: v => ({ head: 'c9e2b9', mark: 'fdf0d2', name: '3a1a30', year: '1a1426', say: '1c4650', btn: '22706f', btnText: 'fdf0d2', icon: 'c9e2b9', ...INK[v] }),
    back(d, V, v) {
      if (!LIVE[v]) v = 'mother';
      d.fill('0');
      d.below([[18, 26], [26, 24], [20, 25], [34, 27], [30, 25], [26, 26]], '1'); d.runs([[20, 0, 22], [21, 0, 12], [19, 114, 19], [20, 118, 9]], '1'); d.runs([[31, 60, 28], [32, 70, 12], [35, 0, 18], [34, 132, 22]], '0'); d.runs([[-8, 2, 30], [-9, 8, 13], [-20, 92, 34], [-34, 10, 26], [-46, 80, 30]], '1');
      d.below([[24, 46], [20, 44], [16, 45], [34, 47], [28, 45], [32, 46]], 118, 'A');
      d.below([[18, 70], [30, 68], [24, 71], [40, 69], [42, 70]], 118, 'Q');
      d.runs([[41, 6, 26], [42, 12, 12], [43, 118, 24]], 'A'); d.runs([[53, 0, 16], [52, 0, 9], [60, 132, 22], [61, 140, 14]], 'Q'); d.runs([[50, 116, 26], [51, 124, 12], [58, 4, 20], [59, 8, 9]], '1');
      d.runs([[55, 126, 20], [56, 120, 34], [57, 130, 24], [64, 0, 14], [65, 0, 22], [66, 0, 13]], 'Q'); d.runs([[57, 122, 8], [58, 134, 14], [66, 13, 6]], 'P');
      d.below([[6, 82], [6, 80], [5, 78], [6, 76], [7, 78], [6, 80], [10, 83], [20, 84], [30, 85], [24, 84], [6, 82], [6, 79], [5, 77], [7, 79], [10, 82]], 118, 'M');
      d.box(d.x0, 98, V.W, 20, 'b'); d.box(d.x0, 92, V.W, 6, 'T'); d.runs([[97, 0, 154]], 'D'); d.runs([[98, 0, 154]], 'W');
      d.runs([[91, 0, 20], [92, 0, 30], [93, 0, 17], [94, 0, 8], [90, 126, 28], [91, 122, 32], [92, 128, 20], [93, 140, 14]], 'c'); d.runs([[93, 17, 8], [94, 8, 6], [92, 148, 6], [93, 134, 6]], 'I');
      d.runs([[95, 2, 4], [95, 11, 3], [95, 21, 5], [96, 27, 3], [95, 124, 5], [95, 135, 3], [96, 141, 4], [95, 149, 5], [95, -6, 3], [95, -14, 3], [95, 158, 3], [95, 166, 3]], 'u');
      d.stamp([[2, 103, 2], [12, 107], [20, 102, 1], [127, 109, 1], [135, 106], [142, 110, 2], [-10, 104, 1], [-22, 108], [162, 105, 1], [174, 101, 2]], STONE); d.runs([[110, 4, 9], [111, 6, 5], [102, 134, 12], [103, 138, 6], [113, 22, 8]], 'h'); d.runs([[114, 0, 14], [115, 0, 26], [114, 144, 10], [115, 126, 28]], 'e');
      d.below([[24, 117], [40, 116], [36, 117], [30, 116], [24, 117]], 'C');
      d.runs([[117, 0, 32], [118, 0, 34], [119, 0, 22], [116, 122, 32], [117, 121, 33], [118, 124, 30], [119, 134, 20]], '2'); d.runs([[118, 10, 20], [117, 128, 18]], 'I');
      d.runs([[133, 118, 36], [134, 126, 28], [135, 140, 14], [131, 0, 8], [132, 0, 5], [157, 84, 34], [158, 76, 52], [159, 92, 26], [156, 0, 14], [157, 0, 20], [126, 130, 14]], '2'); d.runs([[134, 138, 10], [158, 98, 14]], 'I');
      d.box(33, 74, 88, 43, 'X'); d.box(55, 80, 44, 36, 'a'); d.box(57, 82, 40, 34, 'y');
      if (v === 'mother' || v === 'guest' || v === 'child') { d.runs([[88, 64, 26], [89, 62, 30], [90, 61, 32]], 'Z'); d.box(60, 91, 34, 17, 'Z'); } else { d.runs([[84, 57, 12], [85, 57, 18], [83, 86, 11], [87, 88, 9]], 'Z'); d.art(62, 90, HOME); }
      d.runs([[108, 57, 40], [109, 57, 40]], 'a'); d.box(57, 110, 40, 5, 'a'); d.runs([[111, 62, 30], [112, 60, 34], [113, 64, 26]], 'y');
      for (const [x, e] of [[39, 1], [100, 0]]) {
        d.box(x, 80, 15, 36, 'W'); for (const k of [4, 9]) d.box(x + k, 80, 1, 36, 'x'); d.box(x, 86, 15, 2, 'T'); d.box(x, 107, 15, 2, 'T'); d.box(e ? x + 13 : x, 80, 2, 36, 'w'); d.box(e ? x + 14 : x, 89, 1, 17, 'a'); d.box(e ? x : x + 13, 80, 2, 36, 'x');
      }
      d.runs([[86, 41, 1], [86, 46, 1], [86, 51, 1], [107, 41, 1], [107, 46, 1], [107, 51, 1], [86, 102, 1], [86, 107, 1], [86, 112, 1], [107, 102, 1], [107, 107, 1], [107, 112, 1]], 'Y'); d.runs([[96, 50, 2], [97, 49, 1], [98, 49, 1], [97, 52, 1], [98, 52, 1], [99, 50, 2], [96, 102, 2], [97, 101, 1], [98, 101, 1], [97, 104, 1], [98, 104, 1], [99, 102, 2]], 'Y');
      for (const x of [33, 116]) { d.box(x, 74, 5, 43, 'W'); d.box(x, 74, 2, 43, 'w'); d.box(x + 4, 74, 1, 43, 'x'); d.box(x - 1, 114, 7, 4, 'b'); d.box(x - 1, 114, 6, 1, 'h'); d.box(x + 4, 115, 2, 3, 'W'); }
      d.box(33, 74, 88, 5, 'g'); d.box(33, 74, 88, 1, 'D'); d.box(33, 79, 88, 1, 'X'); d.runs([[75, 46, 62], [76, 46, 62]], 'G');
      for (const y of [75, 76, 77, 78]) { d.runs([[y, 33, 3], [y, 39, 2], [y, 118, 3], [y, 113, 2]], 'R'); d.runs([[y, 36, 2], [y, 116, 2]], 'Y'); d.runs([[y, 38, 1], [y, 115, 1]], 'f'); }
      d.runs([[75, 75, 4], [76, 73, 8], [77, 73, 8], [78, 75, 4]], 'R'); d.runs([[76, 76, 2], [77, 76, 2]], 'Y'); d.runs([[76, 58, 5], [77, 58, 5], [76, 91, 5], [77, 91, 5]], 'O');
      d.runs([[67, 18, 118], [68, 21, 112], [69, 25, 104], [70, 30, 94], [71, 33, 88], [72, 33, 88], [73, 33, 88]], 'D'); d.stamp([[36, 72], [42, 72], [48, 72], [54, 72], [60, 72], [66, 72], [72, 72], [79, 72], [85, 72], [91, 72], [97, 72], [103, 72], [109, 72], [115, 72]], RAF);
      d.runs(ROOF, 'T');
      const rib = (L, c) => { for (const [x, y, h] of L) d.box(x, y, 1, h, c); };
      rib([[77, 53, 17], [82, 53, 7], [83, 60, 7], [87, 52, 5], [88, 57, 5], [89, 62, 5], [92, 52, 3], [93, 55, 3], [94, 58, 3], [95, 61, 3], [96, 64, 4], [98, 54, 2], [99, 56, 2], [100, 58, 2], [101, 60, 3], [102, 63, 2], [103, 65, 3], [104, 55, 2], [105, 57, 2], [106, 59, 2], [107, 61, 2], [108, 63, 2], [109, 65, 3], [111, 59, 2], [112, 61, 1], [113, 62, 2], [114, 64, 1], [115, 65, 2], [118, 63, 1], [119, 64, 1], [120, 65, 1], [121, 66, 1]], 't');
      rib([[72, 53, 7], [71, 60, 7], [67, 52, 5], [66, 57, 5], [65, 62, 5], [62, 52, 3], [61, 55, 3], [60, 58, 3], [59, 61, 3], [58, 64, 4], [56, 54, 2], [55, 56, 2], [54, 58, 2], [53, 60, 3], [52, 63, 2], [51, 65, 3], [50, 55, 2], [49, 57, 2], [48, 59, 2], [47, 61, 2], [46, 63, 2], [45, 65, 3], [43, 59, 2], [42, 61, 1], [41, 62, 2], [40, 64, 1], [39, 65, 2], [36, 63, 1], [35, 64, 1], [34, 65, 1], [33, 66, 1]], 'u');
      d.runs([[51, 45, 64], [52, 48, 58]], 'D'); d.box(46, 47, 62, 4, 'T'); d.box(44, 44, 6, 7, 'T'); d.box(104, 44, 6, 7, 'T'); d.box(43, 44, 2, 3, 'T'); d.box(109, 44, 2, 3, 'T'); d.runs([[49, 50, 54]], 't'); d.runs([[44, 44, 4], [45, 43, 2], [46, 43, 2], [47, 44, 1], [48, 44, 1]], 'u');
      d.runs([[53, 43, 3], [54, 42, 3], [55, 40, 4], [56, 39, 3], [57, 37, 4], [58, 36, 3], [59, 34, 4], [60, 32, 4], [61, 30, 4], [62, 28, 5], [63, 26, 5], [64, 23, 6], [65, 20, 6], [66, 17, 6]], 'u'); d.runs([[58, 36, 1], [59, 34, 2], [60, 32, 2], [61, 30, 2], [64, 23, 2], [65, 20, 3], [66, 17, 3]], 'Y');
      d.runs([[53, 108, 3], [54, 109, 3], [55, 110, 4], [56, 112, 3], [57, 113, 4], [58, 115, 3], [59, 116, 4], [60, 118, 4], [61, 120, 4], [62, 121, 5], [63, 123, 5], [64, 125, 6], [65, 128, 6], [66, 131, 6]], 'D');
      d.stamp([[23, 66], [29, 67], [35, 67], [41, 68], [47, 69], [53, 69], [59, 70], [65, 70], [71, 70], [77, 70], [83, 70], [89, 70], [95, 70], [101, 69], [107, 69], [113, 68], [119, 67], [125, 67], [130, 66]], END);
      d.runs([[45, 52, 20], [46, 50, 54], [47, 50, 54], [48, 51, 14], [48, 78, 24], [43, 44, 5], [43, 105, 5]], 'c'); d.runs([[48, 65, 5], [48, 74, 4], [47, 100, 4]], 'v');
      d.runs([[53, 47, 26], [53, 77, 30], [54, 46, 26], [54, 78, 30], [55, 45, 10], [55, 57, 9], [55, 68, 3], [55, 79, 9], [55, 91, 6], [55, 100, 9], [56, 44, 5], [56, 51, 3], [56, 58, 7], [56, 80, 3], [56, 85, 2], [56, 92, 5], [56, 101, 9], [57, 43, 4], [57, 59, 5], [57, 93, 3], [57, 104, 7], [58, 60, 3], [58, 93, 2], [58, 106, 4]], 'c');
      d.runs([[54, 69, 3], [55, 64, 2], [55, 86, 2], [56, 52, 2], [57, 62, 2], [57, 45, 2], [56, 95, 2], [57, 104, 3], [58, 106, 2], [54, 78, 3]], 'v');
      d.box(53, 115, 48, 3, 'w'); d.runs([[115, 55, 44]], 'a'); d.runs([[117, 53, 48]], 'x'); d.box(51, 118, 52, 4, 'b'); d.runs([[118, 51, 52]], 'Z'); d.runs([[121, 51, 52]], 'W'); d.runs([[119, 58, 34]], 'h');
      d.runs([[122, 49, 57], [123, 48, 60], [124, 48, 62], [125, 48, 62], [126, 50, 62], [127, 56, 55], [128, 64, 44], [129, 74, 28]], 'L'); d.runs([[122, 54, 46], [123, 56, 44], [124, 64, 34], [125, 72, 20]], 'l');
      if (v !== 'gate') d.runs([[128, 86, 2], [130, 81, 3], [133, 87, 3], [134, 88, 2], [136, 80, 3], [137, 80, 2], [139, 86, 3], [140, 86, 3], [143, 79, 4], [144, 80, 3], [147, 85, 4], [148, 85, 3]].filter(([y, x]) => v !== 'pouch' || x < 83 || y < 130 || y > 145), 'I');
      d.runs([[137, 124, 18], [138, 130, 20], [139, 138, 10], [146, 134, 20], [147, 142, 12], [160, 30, 26], [161, 38, 12]], 'P');
      d.art(39 + 4, 88, JORI); if (v === 'gate') path(d); else mat(d);
      d.runs([[163, 0, 40], [164, 0, 54], [165, 22, 40], [166, 108, 46], [167, 96, 58], [168, 120, 24], [170, 40, 26], [212, -34, 20], [190, 166, 22], [228, 0, 16], [231, 134, 20]], '2');
      d.below([[26, 252], [22, 254], [36, 255], [28, 253], [18, 251], [24, 252]], '2'); d.runs([[250, 0, 20], [249, 118, 36]], '2'); d.runs([[260, 8, 24], [262, 100, 34], [263, 112, 14], [272, 0, 22], [280, 60, 40], [296, 10, 30], [310, 96, 44], [328, 30, 36]], '3');
      if (v === 'gate') for (const [x, w] of [[14, 0], [123, 1]]) boxes(d, [[x + 2 + w, 74, 13, 2], [x, 76, 17, 3], [x - 1 + w, 79, 18, 3], [x + 1, 82, 14, 2], [x + 4, 84, 9, 1]], 'l');
      if (WARE[v]) WARE[v](d);
    },
    live(d, t, V, v, o) {
      if (!LIVE[v]) v = 'mother';
      const q = o.calm ? 0 : t, a = K.life(t, 1, o.poke), go = q > 2, tick = (T, n) => go ? floor(q / T) % n : 0;
      const st = STARS[v]; if (st) { const dim = floor(K.hs(floor(q / .9), 23) * 6); d.stars(st.filter((_, i) => !go || i % 6 !== dim), 'f'); }
      const sw = go ? [0, 1, 1, 0, 0, -1, -1, 0][floor(q * 1.6) & 7] : 0; for (const [x, k] of [[19, sw], [128, go ? [0, 0, 1, 1, 0, 0, -1, -1][floor(q * 1.6) & 7] : 0]]) { if (v === 'elder' && x > 77) continue; d.box(x + 3, 68, 1, 1, 'X'); d.art(x + k, 69, LAMP); }
      if (LIVE[v]) LIVE[v](d, q, o, go, tick, t);
      const at = v === 'gate' ? 34 : 40, b = go && v !== 'gate' ? K.mod(q, 5.2) > 4 ? 1 : 0 : 0;
      d.me(at, 149, { pose: BOW, up: 0, shut: a.shut, ly: b, ...LOOK[v] }); if (OVER[v]) OVER[v](d, q, o, go, tick, t);
    }
  });
})();
