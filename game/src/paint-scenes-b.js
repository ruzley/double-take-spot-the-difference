// Scene painters, part B: Snowy Village and the Clockwork Observatory.
// Same contract as part A: `v` switches the right panel's differences on.
import { grad, circ, ell, rr, poly, line, ring, star, rng, cloud, bird,
  pine, cat, house, stringLights } from './paint.js';

export function paintSnow(ctx, v, t) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, 600, [[0, '#1d2a52'], [0.5, '#3a4a7d'], [1, '#7d94c4']]);
  ctx.fillRect(0, 0, 600, 600);
  const r = rng(99);
  for (let i = 0; i < 80; i++) circ(ctx, r() * 600, r() * 280, 0.8 + r() * 1.6, 'rgba(255,250,230,0.8)');
  circ(ctx, 92, 84, 40, 'rgba(255,240,200,0.25)');
  circ(ctx, 92, 84, 30, '#fdf3d8');
  circ(ctx, 82, 76, 6, 'rgba(220,200,160,0.55)'); circ(ctx, 102, 94, 4.4, 'rgba(220,200,160,0.55)');
  if (v.has('shooting-star')) {                                     // a shooting star appears
    line(ctx, 348, 66, 424, 112, 'rgba(255,246,214,0.9)', 3.4);
    line(ctx, 360, 60, 424, 102, 'rgba(255,246,214,0.45)', 2);
    star(ctx, 430, 114, 9, '#fff6d6');
  }
  cloud(ctx, 300, 70, 0.85, 'rgba(210,222,248,0.5)');
  cloud(ctx, 510, 120, 0.7, 'rgba(210,222,248,0.45)');
  // distant pines and hills
  ell(ctx, 80, 430, 320, 150, '#a8bde0');
  ell(ctx, 540, 420, 320, 160, '#9db2d8');
  for (const [x, s] of [[36, 1.1], [84, 0.85], [540, 1.15], [578, 0.9], [496, 0.8]]) pine(ctx, x, 442, s, '#2c4a63', '#3a5f7d', 'rgba(240,248,255,0.85)');
  // snow ground
  ctx.fillStyle = grad(ctx, 0, 428, 0, 600, [[0, '#eef4ff'], [1, '#c9d9f2']]);
  ctx.fillRect(0, 428, 600, 172);
  ell(ctx, 150, 520, 180, 40, 'rgba(255,255,255,0.65)');
  ell(ctx, 470, 556, 190, 44, 'rgba(255,255,255,0.55)');
  // left cottage with chimney smoke
  house(ctx, 66, 452, 128, 118, '#8a5a4a', '#5d3a52', '#4a2f28');
  poly(ctx, [[52, 334], [208, 334], [130, 282]], 'rgba(255,255,255,0.92)');
  rr(ctx, 158, 262, 26, 44, 3, '#7a4a42');
  rr(ctx, 154, 256, 34, 10, 3, '#fdf6ec');
  if (!v.has('smoke')) {                                            // chimney smoke is missing
    for (let i = 0; i < 4; i++) {
      const sy = 240 - i * 26, sx = 171 + Math.sin(t * 0.8 + i * 1.4) * 7 + i * 6;
      circ(ctx, sx, sy, 11 + i * 4.5, `rgba(240,246,255,${0.75 - i * 0.14})`);
    }
  }
  // centre house; wreath and icicles
  house(ctx, 238, 458, 140, 126, '#6b7fae', '#3a4a7d', '#8a3b34');
  poly(ctx, [[224, 332], [392, 332], [308, 276]], 'rgba(255,255,255,0.92)');
  const icicles = v.has('icicles') ? 3 : 7;                         // icicles thin out
  for (let i = 0; i < icicles; i++) {
    const ix = 244 + i * 21;
    poly(ctx, [[ix, 336], [ix + 9, 336], [ix + 4.5, 336 + 18 + (i % 3) * 7]], 'rgba(200,232,255,0.95)');
  }
  if (!v.has('wreath')) {                                           // the door wreath is missing
    ring(ctx, 308, 424, 15, '#2f7d45', 8);
    circ(ctx, 296, 414, 4, '#e0492f'); circ(ctx, 320, 414, 4, '#e0492f'); circ(ctx, 308, 438, 4, '#e0492f');
    poly(ctx, [[308, 440], [296, 452], [308, 452]], '#d94f43');
    poly(ctx, [[308, 440], [320, 452], [308, 452]], '#d94f43');
  }
  stringLights(ctx, 238, 348, 378, 348, 26, 8, '#ffd166');
  // right house; one window goes dark
  house(ctx, 428, 452, 118, 108, '#7d6a9e', '#4a3560', '#33415e');
  poly(ctx, [[414, 344], [560, 344], [487, 294]], 'rgba(255,255,255,0.92)');
  if (v.has('window')) rr(ctx, 508, 370, 24, 28, 3, '#26304a');     // a lit window goes dark
  // decorated pine; its star topper vanishes
  pine(ctx, 322, 540, 1.55, '#27604a', '#33805f', 'rgba(240,248,255,0.8)');
  const baubles = [[300, 470, '#e0492f'], [344, 462, '#ffd166'], [322, 500, '#4a90d9'], [296, 512, '#ff8fab'], [350, 508, '#2ec4b6'], [322, 436, '#ffd166']];
  for (const [bx, by, bc] of baubles) { circ(ctx, bx, by, 7, bc); circ(ctx, bx - 2, by - 2, 2.2, 'rgba(255,255,255,0.7)'); }
  if (!v.has('tree-star')) star(ctx, 322, 386, 15, '#ffd166');
  // snowman; scarf colour and button count change
  ell(ctx, 140, 556, 52, 13, 'rgba(140,170,220,0.45)');
  circ(ctx, 140, 516, 42, '#ffffff');
  circ(ctx, 140, 448, 30, '#ffffff');
  circ(ctx, 140, 398, 22, '#ffffff');
  circ(ctx, 132, 394, 3, '#22304a'); circ(ctx, 148, 394, 3, '#22304a');
  poly(ctx, [[140, 400], [172, 406], [140, 410]], '#f78c3c');
  circ(ctx, 128, 408, 5, 'rgba(255,150,170,0.6)'); circ(ctx, 154, 408, 5, 'rgba(255,150,170,0.6)');
  const scarf = v.has('scarf') ? '#2a9d8f' : '#d94f43';
  rr(ctx, 114, 416, 52, 13, 6, scarf);
  rr(ctx, 152, 424, 14, 38, 5, scarf);
  line(ctx, 152, 452, 166, 452, 'rgba(255,255,255,0.6)', 3);
  const buttons = v.has('buttons') ? 2 : 3;
  for (let i = 0; i < buttons; i++) circ(ctx, 140, 452 + i * 24, 4.4, '#22304a');
  line(ctx, 112, 448, 76, 420, '#6b4632', 5);
  line(ctx, 76, 420, 64, 406, '#6b4632', 3.4); line(ctx, 76, 420, 88, 404, '#6b4632', 3.4);
  line(ctx, 168, 448, 204, 424, '#6b4632', 5);
  rr(ctx, 118, 362, 44, 10, 4, '#22304a'); rr(ctx, 126, 332, 28, 32, 4, '#2c3a5e'); rr(ctx, 126, 354, 28, 8, 2, '#d94f43');
  // sled; its colour swaps
  const sled = v.has('sled') ? '#4a90d9' : '#d94f43';
  ctx.save(); ctx.translate(452, 522); ctx.rotate(-0.06);
  rr(ctx, -52, 18, 112, 8, 4, '#8a93a6');
  line(ctx, 56, 22, 72, 6, '#8a93a6', 5);
  for (let i = 0; i < 4; i++) rr(ctx, -48 + i * 27, -4, 20, 9, 3, sled);
  rr(ctx, -50, -22, 10, 24, 3, sled);
  rr(ctx, -34, -20, 30, 18, 5, '#ffd166'); rr(ctx, -34, -20, 30, 6, 3, '#f4a261');
  ctx.restore();
  // lamp post; its light goes out
  line(ctx, 552, 566, 552, 452, '#26304a', 7);
  if (!v.has('lamp')) circ(ctx, 552, 438, 30, 'rgba(255,205,110,0.4)');
  circ(ctx, 552, 438, 12, v.has('lamp') ? '#5a6a8a' : '#ffe9a8');
  poly(ctx, [[536, 430], [568, 430], [552, 410]], '#26304a');
  // falling snow, identical in both panels
  const sr = rng(7);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 70; i++) {
    const x = (sr() * 600 + t * 14 * (0.5 + sr())) % 600;
    const y = (sr() * 600 + t * 34 * (0.6 + sr())) % 600;
    ctx.beginPath(); ctx.arc(x, y, 1.6 + sr() * 2.2, 0, Math.PI * 2); ctx.fill();
  }
}

function gear(ctx, x, y, r, teeth, color, hole, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    ctx.save(); ctx.rotate((i / teeth) * Math.PI * 2);
    ctx.fillRect(-r * 0.14, -r * 1.18, r * 0.28, r * 0.34);
    ctx.restore();
  }
  circ(ctx, 0, 0, r, color);
  circ(ctx, 0, 0, r * 0.42, hole);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    circ(ctx, Math.cos(a) * r * 0.7, Math.sin(a) * r * 0.7, r * 0.13, hole);
  }
  ctx.restore();
}

function bookshelf(ctx, x, y, w, rows, v) {
  rr(ctx, x, y, w, rows * 74 + 16, 6, '#4a2f3a');
  const palette = ['#b5503f', '#2a7f8f', '#e0a458', '#5d7a4a', '#7b5ea7', '#c96f4a', '#4a6b9e'];
  const r = rng(x * 3 + 5);
  for (let row = 0; row < rows; row++) {
    const sy = y + 12 + row * 74;
    let bx = x + 10;
    while (bx < x + w - 24) {
      const bw = 13 + r() * 9, bh = 44 + r() * 14;
      let color = palette[Math.floor(r() * palette.length)];
      // one spine on the top-left shelf changes colour
      if (v.has('book') && x < 200 && row === 0 && bx > x + 52 && bx < x + 78) color = '#ffd166';
      rr(ctx, bx, sy + 58 - bh, bw, bh, 2, color);
      rr(ctx, bx + 2, sy + 58 - bh + 6, bw - 4, 3, 'rgba(255,240,200,0.65)');
      bx += bw + 3;
      if (r() < 0.14) bx += 16;
    }
    rr(ctx, x + 4, sy + 58, w - 8, 8, 3, '#65404d');
  }
}

export function paintObservatory(ctx, v, t) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, 600, [[0, '#2c2340'], [0.7, '#3a2c52'], [1, '#46355e']]);
  ctx.fillRect(0, 0, 600, 600);
  // arched window with the night sky; curtain colour swaps
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(216, 372); ctx.lineTo(216, 168);
  ctx.arc(300, 168, 84, Math.PI, 0);
  ctx.lineTo(384, 372); ctx.closePath(); ctx.clip();
  ctx.fillStyle = grad(ctx, 0, 60, 0, 380, [[0, '#101a3e'], [1, '#2c3a6e']]);
  ctx.fillRect(210, 60, 180, 320);
  const r = rng(31);
  for (let i = 0; i < 60; i++) circ(ctx, 216 + r() * 168, 84 + r() * 280, 0.8 + r() * 1.6, 'rgba(255,246,214,0.9)');
  circ(ctx, 338, 138, 24, '#fdf3d8');
  circ(ctx, 328, 130, 21, '#16204a');
  poly(ctx, [[216, 372], [272, 300], [330, 344], [384, 306], [384, 372]], '#1c2a52');
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(216, 372); ctx.lineTo(216, 168); ctx.arc(300, 168, 84, Math.PI, 0); ctx.lineTo(384, 372);
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 7; ctx.stroke();
  line(ctx, 300, 86, 300, 372, '#c9a35c', 5);
  line(ctx, 216, 240, 384, 240, '#c9a35c', 5);
  const curtain = v.has('curtain') ? '#2a7f8f' : '#a63d5e';
  poly(ctx, [[206, 96], [246, 110], [238, 330], [206, 372]], curtain);
  poly(ctx, [[394, 96], [354, 110], [362, 330], [394, 372]], curtain);
  circ(ctx, 224, 332, 7, '#e8b64c'); circ(ctx, 376, 332, 7, '#e8b64c');
  // clock above the window; the hands move
  circ(ctx, 300, 66, 40, '#4a2f3a');
  circ(ctx, 300, 66, 34, '#fdf3e0');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 300 + Math.cos(a) * 27, 66 + Math.sin(a) * 27, 300 + Math.cos(a) * 31, 66 + Math.sin(a) * 31, '#4a2f3a', 2.6);
  }
  const hourA = v.has('clock') ? -0.5 : -2.2;
  line(ctx, 300, 66, 300 + Math.cos(hourA) * 17, 66 + Math.sin(hourA) * 17, '#33224e', 5);
  line(ctx, 300, 66, 300 + Math.cos(v.has('clock') ? 2.4 : 0.9) * 25, 66 + Math.sin(v.has('clock') ? 2.4 : 0.9) * 25, '#33224e', 3.6);
  circ(ctx, 300, 66, 4, '#c9a35c');
  // gears in the top corners; the big one changes metal
  gear(ctx, 66, 70, 34, 9, v.has('gear') ? '#b87333' : '#c9a35c', '#2c2340', t * 0.12);
  gear(ctx, 128, 44, 20, 8, '#8a93a6', '#2c2340', -t * 0.2);
  gear(ctx, 538, 66, 30, 9, '#c9a35c', '#2c2340', -t * 0.14);
  gear(ctx, 484, 40, 17, 8, '#b87333', '#2c2340', t * 0.22);
  // star chart, left wall; a constellation gains a star
  rr(ctx, 26, 128, 128, 104, 6, '#1c2a52');
  rr(ctx, 26, 128, 128, 104, 6, null);
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 3; ctx.strokeRect(26, 128, 128, 104);
  const stars = [[48, 204], [72, 176], [96, 190], [112, 156], [134, 170]];
  for (let i = 0; i < stars.length - 1; i++) line(ctx, stars[i][0], stars[i][1], stars[i + 1][0], stars[i + 1][1], 'rgba(200,220,255,0.55)', 1.8);
  for (const [sx, sy] of stars) star(ctx, sx, sy, 6, '#ffe9a8');
  if (v.has('chart-star')) star(ctx, 58, 148, 7, '#ffe9a8');
  circ(ctx, 128, 214, 9, '#fdf3d8'); circ(ctx, 124, 210, 8, '#1c2a52');
  // bookshelves
  bookshelf(ctx, 22, 252, 152, 3, v);
  bookshelf(ctx, 436, 252, 142, 2, v);
  // owl on the right shelf; it flies away
  if (!v.has('owl')) {
    ell(ctx, 506, 232, 19, 24, '#8a5f40');
    ell(ctx, 506, 240, 12, 16, '#e8d3ae');
    circ(ctx, 498, 218, 8.5, '#fdf6ec'); circ(ctx, 514, 218, 8.5, '#fdf6ec');
    circ(ctx, 498, 218, 3.6, '#22304a'); circ(ctx, 514, 218, 3.6, '#22304a');
    poly(ctx, [[502, 226], [510, 226], [506, 232]], '#f78c3c');
    poly(ctx, [[490, 202], [496, 192], [500, 204]], '#8a5f40');
    poly(ctx, [[522, 202], [516, 192], [512, 204]], '#8a5f40');
  }
  // floor and rug; the rug diamond changes colour
  ctx.fillStyle = grad(ctx, 0, 478, 0, 600, [[0, '#5d4038'], [1, '#46302c']]);
  ctx.fillRect(0, 478, 600, 122);
  for (let x = 0; x < 600; x += 76) line(ctx, x, 478, x - 26, 600, 'rgba(30,18,16,0.4)', 3);
  ell(ctx, 300, 548, 196, 44, '#7a3350');
  ell(ctx, 300, 548, 168, 35, '#93395c');
  const diamond = v.has('rug') ? '#2ec4b6' : '#ffd166';
  for (const dx of [-110, -55, 0, 55, 110]) poly(ctx, [[300 + dx, 532], [316 + dx, 548], [300 + dx, 564], [284 + dx, 548]], diamond);
  // globe, left; its oceans change colour
  line(ctx, 104, 500, 104, 452, '#8a5f40', 7);
  poly(ctx, [[76, 500], [132, 500], [120, 486], [88, 486]], '#65404d');
  circ(ctx, 104, 408, 46, v.has('globe') ? '#7b5ea7' : '#3a7ca5');
  ell(ctx, 88, 392, 20, 13, '#7cc47e', 0.5);
  ell(ctx, 122, 424, 16, 11, '#8fd18a', -0.4);
  ell(ctx, 126, 388, 10, 8, '#7cc47e', 0.3);
  ctx.beginPath(); ctx.arc(104, 408, 50, Math.PI * 0.72, Math.PI * 1.72);
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 4; ctx.stroke();
  // desk with candles, potions and an hourglass
  rr(ctx, 196, 470, 208, 16, 4, '#65404d');
  rr(ctx, 210, 486, 14, 52, 3, '#4a2f3a'); rr(ctx, 376, 486, 14, 52, 3, '#4a2f3a');
  const candle = (x, h, lit) => {
    rr(ctx, x - 7, 470 - h, 14, h, 3, '#fdf3e0');
    if (lit) {
      circ(ctx, x, 458 - h, 15, 'rgba(255,190,90,0.3)');
      ell(ctx, x, 460 - h, 5, 9, '#ffb347');
      ell(ctx, x, 463 - h, 2.6, 5, '#ffe9a8');
    }
  };
  candle(224, 34, true);
  candle(248, 24, !v.has('candle'));                                // one flame goes out
  // potion bottles; one changes colour
  const potion = (x, color) => {
    circ(ctx, x, 452, 15, color);
    rr(ctx, x - 5, 424, 10, 18, 3, color);
    rr(ctx, x - 6, 418, 12, 8, 2, '#c9a35c');
    circ(ctx, x - 5, 446, 4, 'rgba(255,255,255,0.45)');
  };
  potion(330, '#2ec4b6');
  potion(362, v.has('potion') ? '#ffd166' : '#9b5de5');
  // hourglass; the sand runs through
  rr(ctx, 282, 416, 30, 6, 3, '#8a5f40'); rr(ctx, 282, 464, 30, 6, 3, '#8a5f40');
  poly(ctx, [[286, 422], [308, 422], [297, 444]], 'rgba(200,232,255,0.5)');
  poly(ctx, [[286, 464], [308, 464], [297, 444]], 'rgba(200,232,255,0.5)');
  if (v.has('hourglass')) poly(ctx, [[289, 464], [305, 464], [297, 450]], '#e8b64c');
  else poly(ctx, [[289, 422], [305, 422], [297, 436]], '#e8b64c');
  // telescope, right; it swings to a new angle
  const ang = v.has('telescope') ? -0.32 : -0.62;
  ctx.save(); ctx.translate(486, 452); ctx.rotate(ang);
  rr(ctx, -16, -14, 118, 28, 12, '#b87333');
  rr(ctx, 74, -17, 30, 34, 8, '#c9a35c');
  rr(ctx, -30, -9, 18, 18, 6, '#65404d');
  circ(ctx, 102, 0, 11, '#8fd3f4');
  ctx.restore();
  line(ctx, 486, 452, 446, 540, '#4a2f3a', 7);
  line(ctx, 486, 452, 528, 540, '#4a2f3a', 7);
  line(ctx, 486, 452, 486, 542, '#4a2f3a', 7);
  circ(ctx, 486, 452, 10, '#c9a35c');
  // the observatory cat asleep on the rug
  if (!v.has('cat')) cat(ctx, 300, 556, 1.2, '#3a2c4a', '#5d4a7a');
  // hanging lamp
  line(ctx, 300, 0, 300, 26, '#2b2135', 3);
  circ(ctx, 300, 40, 26, 'rgba(255,205,110,0.22)');
}
