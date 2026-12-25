(() => {
  const HOUSE = `
    ....................FFFFFFFFFF..........................
    ...............FFFFFWWWWWWWWWWWWWWWWWW..................
    ...........FFFFWWWWWWWWWWWWWWWWWWWWWWWWWssss............
    ........FFFWWWWWWWWWWWWWWWWWWWWWWWWWWWWWsssssss.........
    ......FFWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWsssssssll.......
    ....FFWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWsssssssllllll....
    ...FWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWsssssssllllllLLL...
    ..WWWWWWWWWWWWWWWWWWWsssWWWWWWWWWWWssssssslllllllLLLLL..
    .WWWWWWWWWWWWWWWWWssssssssWWWWWWWsssssssllllllllLLLLLLL.
    .WWWWWWWWWWWWsssssslllllssssWWssssssslllllllllLLLLLLLLL.
    WWWWWWWssssssslllllllllllllssssssslllllllllLLLLLLLLLLLLL
    ssssssssssllllllllLLLLllllllllllllllllLLLLLLLLLLLLLLLLLL
    llllLLLLlllllLLLLLLLLLLLllllLLLLLLLLLLLLLLLLLttLLLLtttLL
    tLLLttttLLLttttLLLLttttLLLLLtttttLLLttttLLttttttttttttt.
    .ttttTttttttTTtttttttTTttttttttTTTttttttTTttttTTtttttt..
    ..TT.TTTT.TTTTT.TTTTTTTT.TTTTT.TTTTTT.TTTT.TTTTTT.TTT...
    .....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb......
    .....bbDDDDdddbooooooooooobooooooooooobdddDDDDDDbb......
    .....bbDDDddddboyyoyyyoyyoboyyoyyyoyyobdddddDDDDbb......
    .....bbDDdddddboyyoyyyoyyoboyyoyyyoyyobddooooodDbb......
    .....bbDDdddddbooooooooooobooooooooooobddoyoyodDbb......
    .....bbDDdddddboyyoYYYoyyoboyyoYYYoyyobddoooooDDbb......
    .....bbDDDddddboyyoYYYoyyoboyyoYYYoyyobddoyoyoDDbb......
    .....bbDDDDdddboyyoYYYoyyoboyyoYYYoyyobddoooooDDbb......
    .....bbDDDDdddbooooooooooobooooooooooobddddDDDDDbb......
    .....bbDDDDDddbeeeeeeeeeeebeeeeeeeeeeebdddDDDDDDbb......
    ....eeeeeeeeeettttttttttttttttttttttttteeeeeeeeeee......
    ....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb......`;
  const TREE = `
    ..........b..................
    .....b....b......b...........
    .....b....bb.....b.....b.....
    ..b..bb....b....bb.....b.....
    ..bb..b....bb...b.....bb...b.
    ...b..bb...bb..bb....bb....b.
    ...bb..b....b..b.....b....bb.
    ....b..bb...bbbb....bb...bb..
    b...bb..bb..bbb....bb...bb...
    bWW..bb..bb..bb...bbb.bbb....
    .bbbW.bb..bbbbbb.bbbbbbWW...b
    ...bbbbbbWWbbbbbbbbb..WWWWbbb
    ......bbbbWWbbbbbbb.WWWbbbb..
    .........bbbbbbbbbbWbbbb.....
    ...........bbbbbbbbbbb.......
    ............bbbbbbbb.........
    .............bbbbbb..........
    .............rbbbb...........
    .............rbbb............
    .............rbbb............
    .............rbbb............
    .............rbbb............
    .............rbbbb...........
    .............rbbb............
    .............rbbb............
    .............rbbb............
    ............rrbbbb...........
    ...........bbbbbbbb..........`;
  const JAR = `
    ...kkkk...
    .kksWsskk.
    .cDrrrrrc.
    ..bDrrdo..
    .bDrrrrdo.
    bDDrrrrrdo
    bDDrrrrrdo
    bDDrrrrrdo
    .bDDrrrrd.
    ..bDDDrr..`;
  const POT = `
    ..kkkk..
    .kssskk.
    .cDrrrc.
    bDDrrrdo
    bDDrrrdo
    bDDrrrdo
    .bDDrrr.`;
  const PINE = [`
    ..n..
    .nnn.
    .nnLL
    nnnn.
    LLnnn`, `
    ..n.
    .nLL
    .nn.
    nnnn`, `
    ...n...
    ..nnn..
    ..nnLL.
    .nnnnn.
    .LLnnnn
    nnnnnLL`];
  const GRASS = `
    .....t...
    .t...t..T
    .t..t...T
    .t..t..T.
    ..t.t..T.
    ..t.t.T..
    ..tt..T..
    ..tt..T..
    .lttllTl.`;
  const FOOT = ['cc', 'lcc\n.cc', 'lccc\n.ccc'];
  YUT.scene('yard', {
    pal: {
      1: '10172e', 2: '15304a', 3: '1c4a5a', 4: '2f6d6c', 5: 'd8815f', 6: 'f7b985', 7: 'ffdfa6',
      M: '2b3160', m: '1d3a52', n: '15283f',
      F: 'fcd2a4', W: 'f8f0e0', S: 'f7f4e4', a: 'fbe3c6', s: 'd8e6d0', k: 'afd6c0', c: '74b5a6', l: '4f9295', L: '2c6076', p: '1f4a63',
      t: 'c98f4e', T: '7d4a3c', b: '3b2238', r: 'b5613c', d: 'a8603f', D: '7a3f3e', y: 'ffe08f', Y: 'fff3c4', o: 'e8913f', e: 'c48a58', q: 'e2583a', R: '9b2038'
    },
    tone: { title: 'f6f4ea', sub: 'f6d199', head: '9ccaa0', mark: 'fdeacb', icon: '9ccaa0', prompt: '1c3f52', dim: '74b5a6', shadow: '74b5a6', shade: '9ccdb8', puff: 'afd6c0', bae: 'f5cd8a', baeEdge: 'b9743f', snow: 'f8f0e0' },
    back(d) {
      d.fill('1');
      d.below([[24, 48], [18, 46], [30, 49], [26, 47], [32, 50], [24, 48]], 130, '2');
      d.below([[16, 76], [34, 78], [22, 75], [30, 77], [28, 79], [24, 76]], 130, '3');
      d.below([[28, 92], [20, 91], [36, 93], [26, 92], [44, 93]], 130, '4');
      d.below([[34, 98], [26, 97], [38, 96], [30, 97], [26, 99]], 130, '5');
      d.below([[26, 100], [40, 99], [32, 98], [24, 99], [32, 101]], 130, '6');
      d.below([[20, 105], [44, 104], [34, 105], [28, 104], [28, 105]], 130, '7');
      d.runs([[91, 98, 34], [92, 92, 50], [93, 100, 54], [94, 112, 42]], '3'); d.runs([[94, 92, 14], [95, 104, 22], [95, 134, 20], [96, 124, 12]], '5'); d.runs([[95, 112, 8]], '6');
      d.runs([[95, 0, 14], [96, 0, 8]], '3'); d.runs([[97, 0, 12]], '6');
      d.stars([[12, 10], [22, 15], [9, 58], [17, 140], [30, 144], [40, 148], [6, 100], [-9, 30], [-20, 88], [-14, 132], [20, -16], [44, -28], [26, 170], [50, 184]], 'F');
      d.below([[4, 101], [4, 99], [8, 98], [5, 99], [3, 101], [4, 102], [3, 100], [2, 98], [3, 96], [5, 95], [4, 96], [4, 98], [6, 99], [4, 101], [4, 103], [5, 105], [6, 107], [4, 106], [4, 104], [6, 102], [12, 101], [10, 100], [8, 101], [8, 103], [6, 105], [8, 106], [6, 104], [8, 103]], 130, 'M');
      d.runs([[98, 8, 7], [95, 34, 4], [96, 31, 3], [98, 28, 2], [99, 48, 5], [101, 3, 1]], 'F');
      d.runs([[99, 7, 4], [100, 5, 4], [101, 4, 3], [102, 1, 5], [103, 0, 3], [96, 34, 3], [97, 32, 4], [98, 31, 3], [99, 29, 4], [100, 28, 3], [101, 26, 4], [102, 25, 3], [100, 46, 4], [101, 44, 4]], 'l');
      d.runs([[99, 14, 3], [100, 15, 3], [101, 17, 3], [102, 18, 4], [97, 38, 2], [98, 39, 2], [99, 39, 3], [100, 40, 3], [101, 41, 2], [102, 42, 3], [103, 43, 2], [101, 34, 2], [102, 34, 3], [103, 35, 3], [104, 35, 2], [103, 10, 3], [104, 9, 3], [105, 8, 3], [103, 52, 3], [104, 54, 3], [105, 24, 3], [106, 22, 4]], 'L');
      d.below([[14, 114], [10, 112], [18, 114], [22, 117], [20, 116], [36, 119], [34, 117]], 132, 'm');
      d.stamp([[2, 110, 1], [6, 108, 2], [15, 109], [31, 112, 1], [36, 111, 2], [44, 114], [54, 113, 1], [-10, 111, 2], [-19, 109], [160, 113, 2], [172, 114]], PINE);
      d.below([[14, 122], [12, 121], [18, 123], [16, 124], [22, 123], [14, 122], [20, 124], [16, 123], [22, 122]], 'S');
      d.runs([[122, 0, 26], [123, 0, 40], [124, 6, 46], [125, 18, 30], [126, 24, 22], [123, 62, 12]], 'a'); d.runs([[121, 14, 12], [122, 30, 10], [123, 44, 14]], 'F'); d.runs([[127, 0, 14], [128, 0, 24], [129, 8, 20]], 's');
      d.runs([[131, 70, 14], [132, 74, 10], [131, 114, 11], [132, 112, 9]], 'k'); d.runs([[131, 124, 30], [132, 126, 28], [133, 132, 22]], 'k'); d.runs([[131, 134, 16], [132, 138, 11]], 'c'); d.runs([[134, 50, 13], [133, 63, 11]], 'c'); d.runs([[135, 47, 15], [134, 63, 8]], 'k');
      d.runs([[140, 6, 28], [141, 0, 40], [142, 0, 30], [143, 10, 12]], 's'); d.runs([[141, 6, 13]], 'k'); d.runs([[146, 30, 26], [147, 36, 14]], 'a');
      d.runs([[142, 112, 30], [143, 104, 50], [144, 110, 44], [145, 122, 32], [146, 136, 18]], 's'); d.runs([[144, 126, 20], [145, 134, 14]], 'k'); d.runs([[141, 120, 12], [142, 106, 6]], 'a');
      d.runs([[158, 0, 18], [159, 0, 34], [160, 0, 42], [161, 0, 36], [162, 4, 24]], 's'); d.runs([[160, 4, 20], [161, 0, 16]], 'k'); d.runs([[157, 6, 14], [158, 18, 12]], 'a');
      d.runs([[168, 96, 20], [169, 88, 38], [170, 94, 30]], 's'); d.runs([[176, 136, 18], [177, 128, 26], [178, 134, 20]], 's'); d.runs([[177, 140, 14]], 'k'); d.runs([[184, 0, 14], [185, 0, 24], [186, 4, 16]], 's'); d.runs([[185, 2, 9]], 'k'); d.runs([[183, 4, 9], [175, 140, 10]], 'a');
      d.runs([[204, 122, 32], [205, 112, 42], [206, 118, 36], [207, 132, 22]], 's'); d.runs([[206, 128, 18]], 'k'); d.runs([[208, 6, 14], [209, 0, 24]], 's');
      d.runs([[227, 100, 34], [228, 86, 62], [229, 78, 76], [230, 84, 70], [231, 98, 56], [232, 118, 36], [233, 134, 20]], 's'); d.runs([[229, 112, 26], [230, 104, 44], [231, 122, 24]], 'k');
      d.runs([[238, 0, 30], [239, 0, 48], [240, 0, 62], [241, 0, 58], [242, 0, 44], [243, 0, 26]], 's'); d.runs([[240, 0, 28], [241, 0, 38], [242, 0, 20]], 'k'); d.runs([[237, 4, 18], [226, 108, 18]], 'a');
      d.runs([[259, 96, 40], [260, 84, 70], [261, 80, 74], [262, 90, 64], [263, 112, 42]], 's'); d.runs([[261, 104, 40], [262, 120, 22]], 'k'); d.runs([[270, 14, 40], [271, 6, 62], [272, 10, 50], [273, 24, 26]], 's');
      d.runs([[288, 84, 50], [289, 70, 74], [290, 78, 60], [304, 0, 44], [305, 0, 58], [306, 8, 36], [322, 60, 48], [323, 48, 78], [324, 66, 50], [340, 0, 40], [341, 0, 54]], 's'); d.runs([[289, 90, 34], [305, 6, 26], [323, 70, 34]], 'k');
      d.runs([[120, 134, 9], [120, 148, 6], [121, 124, 30], [122, 124, 30]], 'W'); d.runs([[123, 124, 30], [124, 131, 7], [124, 146, 5]], 'l'); d.runs([[125, 124, 30], [126, 124, 30], [127, 124, 30], [128, 124, 30], [129, 124, 30], [130, 124, 30], [124, 124, 7], [124, 138, 8], [124, 151, 3]], 'p'); d.runs([[126, 126, 6], [127, 127, 4], [126, 146, 6], [127, 147, 4], [129, 133, 5], [129, 149, 5], [128, 150, 4]], 'L');
      d.runs([[131, 87, 11], [131, 99, 11], [132, 86, 11], [132, 98, 11], [133, 85, 11], [133, 97, 11], [134, 84, 11], [134, 96, 11], [135, 83, 11], [135, 95, 11], [136, 82, 11], [136, 94, 11]], 'y'); d.runs([[137, 81, 11], [137, 93, 11], [138, 80, 11], [138, 92, 11], [139, 79, 10], [139, 91, 10]], '6'); d.runs([[140, 78, 8], [140, 90, 8]], '5');
      d.art(74, 103, HOUSE); d.art(127, 104, TREE); d.art(53, 124, JAR); d.art(64, 126, POT);
      for (const [x, y, h] of [[128, 107, 3], [136, 105, 2], [143, 110, 3], [148, 104, 3], [139, 116, 2], [152, 111, 3]]) { d.box(x, y, 3, h, 'q'); d.box(x, y, 1, 1, 'o'); d.box(x + 2, y + h - 1, 1, 1, 'R'); }
      d.stamp([[84, 144], [91, 142], [96, 146], [103, 145], [108, 150], [115, 149]], FOOT); d.stamp([[118, 154, 1], [125, 156, 1], [122, 162, 1], [129, 164, 1], [124, 169, 1], [131, 172, 1], [124, 177, 1], [130, 181, 1]], FOOT); d.stamp([[120, 185, 2], [125, 190, 2], [114, 192, 2], [118, 198, 2], [106, 199, 2], [108, 206, 2], [97, 205, 2], [97, 212, 2]], FOOT);
      d.art(9, 249, GRASS); d.art(112, 312, GRASS, { flip: 1 }); d.art(-24, 212, GRASS, { flip: 1 }); d.art(176, 246, GRASS);
    }
  });
})();
