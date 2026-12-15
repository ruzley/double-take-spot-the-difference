// Scene painters, part A: Harbor Dawn, Night Market, Garden Picnic.
// Each painter draws the same picture twice; `v` holds the difference ids
// that are switched on for the right-hand panel, so a difference is a small
// branch in the drawing (a colour swapped, a prop missing, a count changed).
import { grad, circ, ell, rr, poly, line, ring, star, heart, rng, cloud, bird,
  pine, roundTree, flower, lantern, cat, house, bunting, stringLights, waveRow } from './paint.js';

export function paintHarbor(ctx, v, t) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, 600, [[0, '#7d6bb5'], [0.45, '#e88ca0'], [0.68, '#ffc98a'], [1, '#ffd9a0']]);
  ctx.fillRect(0, 0, 600, 600);
  circ(ctx, 468, 168, 74, 'rgba(255,214,140,0.35)');
  circ(ctx, 468, 168, 46, '#ffe3a3');
  circ(ctx, 468, 168, 38, '#fff3cf');
  cloud(ctx, 110, 84, 1, 'rgba(255,226,214,0.9)');
  cloud(ctx, 330, 58, 0.75, 'rgba(255,214,220,0.85)');
  cloud(ctx, 520, 96, 0.6, 'rgba(255,226,214,0.8)');
  bird(ctx, 150, 150, 1, '#4a3a63');
  bird(ctx, 196, 128, 0.8, '#4a3a63');
  if (!v.has('gull')) bird(ctx, 96, 196, 1.15, '#4a3a63');       // a gull is missing
  bird(ctx, 356, 116, 0.9, '#4a3a63');
  // far headland
  poly(ctx, [[0, 392], [120, 300], [250, 356], [360, 392]], '#6d5a8f');
  poly(ctx, [[300, 392], [430, 322], [600, 392]], '#7d689c');
  // sea
  ctx.fillStyle = grad(ctx, 0, 388, 0, 600, [[0, '#2e7f9e'], [0.5, '#1f6484'], [1, '#174e6e']]);
  ctx.fillRect(0, 388, 600, 212);
  ell(ctx, 468, 430, 60, 10, 'rgba(255,220,150,0.5)');
  ell(ctx, 468, 466, 44, 8, 'rgba(255,220,150,0.38)');
  ell(ctx, 468, 500, 30, 6, 'rgba(255,220,150,0.3)');
  for (let i = 0; i < 5; i++) waveRow(ctx, 414 + i * 38, 3, 90, 'rgba(190,235,245,0.35)', 2.6, t * 0.7 + i * 1.7);
  // shore houses, left
  poly(ctx, [[0, 600], [0, 430], [150, 430], [190, 600]], '#8a6a72');
  house(ctx, 18, 432, 86, 96, '#f2d8b8', '#b5503f', '#7a4a35');
  house(ctx, 104, 438, 72, 78, '#f7e7c8', '#8f4a63', '#5d4a7a');
  pine(ctx, 168, 448, 0.85, '#2f6b57', '#3d8568');
  // lighthouse on its rock, right
  poly(ctx, [[452, 452], [486, 398], [540, 398], [566, 452]], '#5d5470');
  const band = v.has('lighthouse-band') ? '#3a4a8f' : '#d94f43';   // band colour swapped
  poly(ctx, [[488, 402], [536, 402], [528, 262], [496, 262]], '#fdf6ec');
  poly(ctx, [[491, 366], [533, 366], [530, 322], [494, 322]], band);
  poly(ctx, [[495, 292], [529, 292], [528, 262], [496, 262]], band);
  rr(ctx, 502, 372, 18, 30, 8, '#4a3a5e');
  circ(ctx, 512, 306, 8, '#ffd98a');
  rr(ctx, 490, 232, 44, 32, 4, '#33415e');
  circ(ctx, 512, 248, 12, '#ffe9a8');
  poly(ctx, [[484, 232], [540, 232], [512, 204]], '#d94f43');
  circ(ctx, 512, 200, 5, '#d94f43');
  // big sailboat
  const bob = Math.sin(t * 1.1) * 3;
  ctx.save(); ctx.translate(0, bob);
  line(ctx, 212, 452, 212, 238, '#6b4632', 6);
  const sail = v.has('sail') ? '#2a9d8f' : '#ff7a5c';              // sail colour swapped
  poly(ctx, [[220, 252], [220, 438], [306, 438]], sail);
  poly(ctx, [[220, 252], [220, 438], [262, 438]], 'rgba(255,255,255,0.22)');
  poly(ctx, [[204, 272], [204, 438], [128, 438]], '#fdf3e0');
  poly(ctx, [[204, 272], [204, 438], [168, 438]], 'rgba(240,200,160,0.5)');
  if (!v.has('flag')) poly(ctx, [[212, 238], [212, 262], [248, 250]], '#ffd166');  // flag missing
  poly(ctx, [[118, 446], [316, 446], [282, 492], [152, 492]], '#8a4b38');
  rr(ctx, 118, 446, 198, 10, 4, '#a85f45');
  circ(ctx, 182, 466, 9, '#ffd98a'); circ(ctx, 222, 466, 9, '#ffd98a'); circ(ctx, 262, 466, 9, '#ffd98a');
  ctx.restore();
  ell(ctx, 216, 508, 104, 9, 'rgba(10,40,60,0.35)');
  // small rowboat
  const bob2 = Math.sin(t * 1.3 + 2) * 2.4;
  ctx.save(); ctx.translate(0, bob2);
  poly(ctx, [[352, 512], [452, 512], [428, 544], [376, 544]], '#3d7a8c');
  rr(ctx, 352, 512, 100, 8, 4, '#5b9db0');
  line(ctx, 402, 512, 402, 452, '#6b4632', 4);
  poly(ctx, [[406, 458], [406, 506], [444, 506]], '#f7e7c8');
  circ(ctx, 388, 498, 10, '#f2b880');
  rr(ctx, 378, 504, 20, 14, 5, '#d94f43');
  ctx.restore();
  // buoy
  const buoy = v.has('buoy') ? '#37b06b' : '#e0492f';               // buoy colour swapped
  ctx.save(); ctx.translate(0, Math.sin(t * 1.6) * 3);
  poly(ctx, [[78, 540], [112, 540], [104, 500], [86, 500]], buoy);
  rr(ctx, 82, 516, 26, 9, 3, '#fdf6ec');
  circ(ctx, 95, 494, 7, '#ffd166');
  ctx.restore();
  // dock crates and barrels
  rr(ctx, 22, 540, 46, 46, 4, '#a9764f'); rr(ctx, 22, 540, 46, 10, 4, '#c08d5f');
  line(ctx, 22, 540, 68, 586, 'rgba(90,55,30,0.5)', 3); line(ctx, 68, 540, 22, 586, 'rgba(90,55,30,0.5)', 3);
  if (!v.has('crate')) { rr(ctx, 74, 552, 36, 36, 4, '#b9835a'); rr(ctx, 74, 552, 36, 8, 4, '#d09e6c'); }  // crate missing
  ell(ctx, 140, 574, 17, 22, '#7a5a8f'); rr(ctx, 123, 560, 34, 7, 3, '#5d4470'); rr(ctx, 123, 580, 34, 7, 3, '#5d4470');
  // harbour lamp
  line(ctx, 548, 600, 548, 486, '#33415e', 6);
  circ(ctx, 548, 476, 22, 'rgba(255,205,110,0.35)');
  circ(ctx, 548, 476, 11, '#ffe9a8');
  poly(ctx, [[534, 468], [562, 468], [548, 450]], '#33415e');
}

export function paintMarket(ctx, v, t) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, 600, [[0, '#191238'], [0.55, '#33235e'], [1, '#4a2c63']]);
  ctx.fillRect(0, 0, 600, 600);
  const r = rng(77);
  for (let i = 0; i < 90; i++) {
    const x = r() * 600, y = r() * 300, s = 0.8 + r() * 1.7;
    circ(ctx, x, y, s, `rgba(255,244,214,${0.35 + 0.5 * Math.abs(Math.sin(t * 1.4 + i))})`);
  }
  if (v.has('moon')) { circ(ctx, 516, 82, 34, '#ffeec2'); circ(ctx, 504, 72, 7, 'rgba(220,190,140,0.6)'); circ(ctx, 528, 94, 5, 'rgba(220,190,140,0.6)'); }
  else { circ(ctx, 516, 82, 34, '#ffeec2'); circ(ctx, 500, 70, 30, '#241a4a'); }   // crescent becomes full
  // rooftops silhouette
  poly(ctx, [[0, 330], [0, 240], [70, 196], [150, 240], [150, 330]], '#241a45');
  poly(ctx, [[430, 330], [430, 228], [510, 186], [600, 232], [600, 330]], '#241a45');
  poly(ctx, [[180, 330], [180, 262], [300, 216], [420, 262], [420, 330]], '#2c2050');
  for (const [x, y] of [[40, 262], [96, 282], [240, 282], [330, 272], [478, 258], [548, 278]]) rr(ctx, x, y, 18, 24, 3, '#ffd98a');
  // ground and lane
  ctx.fillStyle = grad(ctx, 0, 470, 0, 600, [[0, '#4a3266'], [1, '#33224e']]);
  ctx.fillRect(0, 470, 600, 130);
  poly(ctx, [[238, 600], [300, 472], [356, 472], [430, 600]], '#5d4076');
  for (let i = 0; i < 4; i++) ell(ctx, 322 + i * 6, 500 + i * 28, 34 + i * 16, 6, 'rgba(255,220,170,0.13)');
  // string lights, two swags; one bulb changes colour
  stringLights(ctx, 6, 150, 300, 118, 66, 11, '#ffd166', v.has('bulb') ? 5 : -1);
  stringLights(ctx, 300, 118, 594, 150, 66, 11, '#ffb3c8');
  // big centre lantern
  line(ctx, 300, 96, 300, 128, 'rgba(20,16,34,0.85)', 3);
  const sway = Math.sin(t * 0.9) * 4;
  lantern(ctx, 300 + sway, 168, 1.9, v.has('lantern') ? '#9b5de5' : '#ef476f');   // lantern colour swapped
  lantern(ctx, 88, 196 + Math.sin(t + 1) * 3, 1.15, '#f78c3c');
  lantern(ctx, 512, 196 + Math.sin(t + 3) * 3, 1.15, '#2ec4b6');
  lantern(ctx, 196, 150 + Math.sin(t + 2) * 3, 0.9, '#ffd166');
  lantern(ctx, 404, 150 + Math.sin(t + 4) * 3, 0.9, '#ff8fab');
  // left stall
  rr(ctx, 36, 392, 196, 96, 6, '#6b4632');
  rr(ctx, 48, 404, 172, 14, 4, '#8a5f40');
  const awn = v.has('awning') ? '#ff8fab' : '#2ec4b6';              // awning stripes swapped
  for (let i = 0; i < 6; i++) poly(ctx, [[28 + i * 36, 330], [64 + i * 36, 330], [58 + i * 36, 372], [34 + i * 36, 372]], i % 2 ? '#fdf3e0' : awn);
  line(ctx, 48, 372, 48, 392, '#5b3a29', 6); line(ctx, 220, 372, 220, 392, '#5b3a29', 6);
  // fruit piles: oranges become green apples
  const fruit = v.has('fruit') ? '#8ac926' : '#f78c3c';
  for (const [fx, fy] of [[84, 396], [110, 396], [97, 378], [150, 396], [176, 396], [163, 378], [202, 396]]) {
    circ(ctx, fx, fy, 14, fruit); circ(ctx, fx - 4, fy - 5, 4, 'rgba(255,255,255,0.35)');
    line(ctx, fx, fy - 13, fx + 3, fy - 19, '#3d8b4f', 2.4);
  }
  rr(ctx, 56, 440, 70, 44, 4, '#a9764f'); rr(ctx, 140, 440, 70, 44, 4, '#b9835a');
  for (let i = 0; i < 5; i++) circ(ctx, 72 + i * 13, 438, 8, '#ef476f');
  for (let i = 0; i < 5; i++) circ(ctx, 156 + i * 13, 438, 8, '#ffd166');
  // right stall
  rr(ctx, 372, 392, 196, 96, 6, '#5d4470');
  rr(ctx, 384, 404, 172, 14, 4, '#7a5a8f');
  for (let i = 0; i < 6; i++) poly(ctx, [[364 + i * 36, 330], [400 + i * 36, 330], [394 + i * 36, 372], [370 + i * 36, 372]], i % 2 ? '#7b2d8b' : '#fdf3e0');
  line(ctx, 384, 372, 384, 392, '#4a3560', 6); line(ctx, 556, 372, 556, 392, '#4a3560', 6);
  // hanging sign: star becomes a heart
  line(ctx, 470, 372, 470, 392, '#2b2135', 3);
  rr(ctx, 438, 392, 64, 52, 8, '#fdf3e0');
  if (v.has('sign')) heart(ctx, 470, 416, 15, '#ef476f'); else star(ctx, 470, 418, 17, '#f4a261');
  // jars and bottles on the right counter
  for (const [jx, jc] of [[404, '#2ec4b6'], [428, '#ffd166'], [522, '#ff8fab'], [546, '#8ac926']]) {
    rr(ctx, jx - 10, 362, 20, 32, 6, jc); rr(ctx, jx - 6, 354, 12, 9, 3, '#5b3a29');
    rr(ctx, jx - 6, 370, 5, 18, 2, 'rgba(255,255,255,0.4)');
  }
  // crates, barrels and the market cat
  rr(ctx, 392, 500, 62, 52, 4, '#a9764f'); line(ctx, 392, 500, 454, 552, 'rgba(90,55,30,0.5)', 3); line(ctx, 454, 500, 392, 552, 'rgba(90,55,30,0.5)', 3);
  if (!v.has('cat')) cat(ctx, 420, 492, 1.15, '#f4a261');           // the cat is missing
  ell(ctx, 516, 530, 24, 32, '#7a4a63'); rr(ctx, 492, 512, 48, 8, 3, '#5d3550'); rr(ctx, 492, 540, 48, 8, 3, '#5d3550');
  ell(ctx, 86, 536, 24, 32, '#4a6b8a'); rr(ctx, 62, 518, 48, 8, 3, '#35506b'); rr(ctx, 62, 546, 48, 8, 3, '#35506b');
  bunting(ctx, 232, 300, 372, 300, 34, ['#ef476f', '#ffd166', '#2ec4b6', '#ff8fab'], 7);
  lantern(ctx, 300, 392, 1.0, '#ffd166');
  line(ctx, 300, 340, 300, 366, 'rgba(20,16,34,0.8)', 2.6);
}

export function paintGarden(ctx, v, t) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, 600, [[0, '#8fd3f4'], [0.5, '#c8ecf7'], [1, '#eafaf1']]);
  ctx.fillRect(0, 0, 600, 600);
  circ(ctx, 84, 80, 58, 'rgba(255,230,150,0.45)');
  circ(ctx, 84, 80, 36, '#ffdf6b');
  cloud(ctx, 250, 74, 0.9, 'rgba(255,255,255,0.95)');
  cloud(ctx, 480, 56, 0.7, 'rgba(255,255,255,0.9)');
  bird(ctx, 360, 120, 0.9, '#3a5a7a');
  // kite with a bow tail; the bows change colour
  const kx = 138 + Math.sin(t * 0.8) * 6, ky = 128 + Math.cos(t * 0.6) * 5;
  poly(ctx, [[kx, ky - 44], [kx + 32, ky], [kx, ky + 52], [kx - 32, ky]], '#ef476f');
  poly(ctx, [[kx, ky - 44], [kx + 32, ky], [kx, ky]], '#ffd166');
  poly(ctx, [[kx, ky], [kx - 32, ky], [kx, ky + 52]], '#2ec4b6');
  ctx.beginPath(); ctx.moveTo(kx, ky + 52);
  ctx.quadraticCurveTo(kx - 26, ky + 108, kx + 8, ky + 158);
  ctx.strokeStyle = 'rgba(58,90,122,0.7)'; ctx.lineWidth = 2.2; ctx.stroke();
  const bow = v.has('kite-bows') ? '#9b5de5' : '#f78c3c';
  for (let i = 0; i < 4; i++) {
    const bx = kx - 8 + i * 5, by = ky + 76 + i * 26;
    poly(ctx, [[bx, by], [bx - 13, by - 7], [bx - 13, by + 7]], bow);
    poly(ctx, [[bx, by], [bx + 13, by - 7], [bx + 13, by + 7]], bow);
  }
  // rolling hills and meadow
  ell(ctx, 90, 430, 300, 130, '#8fd18a');
  ell(ctx, 520, 420, 300, 140, '#7cc47e');
  ctx.fillStyle = grad(ctx, 0, 420, 0, 600, [[0, '#6fbf73'], [1, '#4e9e57']]);
  ctx.fillRect(0, 420, 600, 180);
  // picket fence
  for (let x = 6; x < 600; x += 34) {
    if (x > 380 && x < 580) continue;
    poly(ctx, [[x, 448], [x + 9, 434], [x + 18, 448], [x + 18, 486], [x, 486]], '#fdf6ec');
  }
  rr(ctx, 0, 456, 386, 7, 3, '#f2e4cc');
  // apple tree, right; some apples vanish
  roundTree(ctx, 486, 470, 1.5, '#7a4a35', '#3d9e57', '#2f7d45');
  const apples = [[452, 330], [512, 318], [486, 356], [438, 372], [532, 362], [470, 300], [516, 398], [448, 404]];
  apples.forEach(([ax, ay], i) => {
    if (v.has('apples') && i % 2 === 0) return;
    circ(ctx, ax, ay, 9, '#e0492f'); circ(ctx, ax - 3, ay - 3, 3, 'rgba(255,255,255,0.5)');
    line(ctx, ax, ay - 8, ax + 3, ay - 14, '#5d3a24', 2.2);
  });
  if (!v.has('tree-bird')) {                                        // a bird leaves the branch
    ell(ctx, 402, 356, 15, 11, '#4a90d9', -0.3);
    circ(ctx, 414, 346, 8, '#4a90d9');
    poly(ctx, [[421, 346], [431, 349], [421, 352]], '#f78c3c');
    circ(ctx, 416, 344, 1.8, '#22304a');
    poly(ctx, [[390, 360], [374, 370], [392, 368]], '#3570b0');
    ell(ctx, 404, 354, 9, 6, '#8fc3ee', -0.4);
  }
  // parasol, left; its colour swaps
  line(ctx, 168, 486, 188, 330, '#8a5f40', 6);
  const umb = v.has('parasol') ? '#4a90d9' : '#ff7a5c';
  ctx.beginPath(); ctx.arc(188, 336, 104, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = umb; ctx.fill();
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(188, 336);
    ctx.arc(188, 336, 104, Math.PI + (i * Math.PI) / 4, Math.PI + ((i + 0.5) * Math.PI) / 4);
    ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fill();
  }
  circ(ctx, 188, 228, 7, '#ffd166');
  // picnic blanket; stripe colour swaps
  poly(ctx, [[196, 540], [428, 540], [466, 592], [160, 592]], '#fdf6ec');
  const stripe = v.has('blanket') ? '#9b5de5' : '#ef476f';
  for (let i = 0; i < 5; i++) {
    const x0 = 196 + i * 48;
    poly(ctx, [[x0, 540], [x0 + 24, 540], [x0 + 34, 592], [x0 - 8, 592]], stripe);
  }
  // teapot and cups; the teapot is missing
  if (!v.has('teapot')) {
    ell(ctx, 262, 522, 26, 19, '#2ec4b6');
    circ(ctx, 262, 502, 7, '#1f8a7d');
    poly(ctx, [[284, 514], [306, 504], [288, 528]], '#2ec4b6');
    ctx.beginPath(); ctx.arc(240, 518, 13, Math.PI * 0.6, Math.PI * 1.6);
    ctx.strokeStyle = '#1f8a7d'; ctx.lineWidth = 5; ctx.stroke();
    circ(ctx, 256, 518, 4, '#fdf6ec'); circ(ctx, 270, 526, 3.4, '#fdf6ec');
  }
  rr(ctx, 316, 522, 20, 14, 4, '#fdf6ec'); ell(ctx, 326, 522, 10, 3.4, '#c98a5a');
  rr(ctx, 352, 526, 20, 14, 4, '#fdf6ec'); ell(ctx, 362, 526, 10, 3.4, '#c98a5a');
  // cake stand and basket
  line(ctx, 402, 540, 402, 514, '#8a93a6', 4);
  ell(ctx, 402, 512, 30, 6, '#dfe6f2');
  rr(ctx, 380, 488, 44, 24, 5, '#ffb3c8'); rr(ctx, 380, 488, 44, 9, 4, '#fdf6ec');
  circ(ctx, 392, 484, 6, '#e0492f'); circ(ctx, 406, 482, 6, '#e0492f'); circ(ctx, 418, 486, 5, '#e0492f');
  poly(ctx, [[96, 540], [156, 540], [146, 586], [106, 586]], '#c08d5f');
  ctx.beginPath(); ctx.arc(126, 540, 28, Math.PI, 0);
  ctx.strokeStyle = '#a9764f'; ctx.lineWidth = 6; ctx.stroke();
  circ(ctx, 112, 532, 11, '#f78c3c'); circ(ctx, 134, 530, 11, '#e0492f'); circ(ctx, 124, 520, 10, '#ffd166');
  // butterflies; one extra appears
  const butterfly = (x, y, c1, c2, ph) => {
    const flap = 0.55 + 0.45 * Math.sin(t * 9 + ph);
    ell(ctx, x - 11 * flap, y - 6, 12 * flap, 8, c1, -0.5);
    ell(ctx, x + 11 * flap, y - 6, 12 * flap, 8, c1, 0.5);
    ell(ctx, x - 9 * flap, y + 7, 9 * flap, 6.5, c2, 0.5);
    ell(ctx, x + 9 * flap, y + 7, 9 * flap, 6.5, c2, -0.5);
    ell(ctx, x, y, 3, 11, '#3a2c4a');
  };
  butterfly(330, 240, '#ff8fab', '#ffc2d4', 0);
  butterfly(96, 300, '#4a90d9', '#a8d8f0', 2.4);
  if (v.has('butterfly')) butterfly(448, 196, '#9b5de5', '#cdb4f6', 4.1);
  // flower beds; one patch changes colour
  const r = rng(41);
  for (let i = 0; i < 26; i++) flower(ctx, 24 + r() * 552, 500 + r() * 88, 0.8 + r() * 0.5, ['#ff8fab', '#fdf6ec', '#cdb4f6'][i % 3]);
  const patch = v.has('flowers') ? '#ffd166' : '#ff5d8f';
  for (const [fx, fy] of [[58, 512], [84, 528], [44, 540], [104, 512], [72, 556]]) flower(ctx, fx, fy, 1.25, patch);
  cat(ctx, 520, 552, 1.05, '#8a93a6');
}
