// Shared canvas paint helpers and props. Every scene is drawn with paths —
// no image files, no fonts fetched, nothing from the network.

export function grad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

export function circ(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ell(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function rr(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function poly(ctx, pts, fill) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x0, y0, x1, y1, color, width = 3, cap = 'round') {
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = cap; ctx.stroke();
}

export function ring(ctx, x, y, r, color, width = 4, dash = null) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color; ctx.lineWidth = width;
  ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]);
}

export function star(ctx, x, y, r, fill, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function heart(ctx, x, y, s, fill) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.9);
  ctx.bezierCurveTo(x - s * 1.3, y + s * 0.1, x - s * 0.7, y - s, x, y - s * 0.35);
  ctx.bezierCurveTo(x + s * 0.7, y - s, x + s * 1.3, y + s * 0.1, x, y + s * 0.9);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

// Deterministic pseudo-random from a seed, so both panels scatter identically.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function cloud(ctx, x, y, s, fill) {
  ell(ctx, x, y, 42 * s, 17 * s, fill);
  ell(ctx, x - 30 * s, y + 5 * s, 28 * s, 13 * s, fill);
  ell(ctx, x + 32 * s, y + 5 * s, 30 * s, 14 * s, fill);
  ell(ctx, x + 2 * s, y - 12 * s, 26 * s, 15 * s, fill);
}

export function bird(ctx, x, y, s, color) {
  ctx.beginPath();
  ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = color; ctx.lineWidth = 2.6 * s; ctx.lineCap = 'round'; ctx.stroke();
}

export function pine(ctx, x, y, s, dark, light, snow = null) {
  rr(ctx, x - 4 * s, y - 16 * s, 8 * s, 18 * s, 2, '#6b4632');
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 11) * s, top = y - (96 - i * 26) * s, bot = y - (34 - i * 24) * s;
    poly(ctx, [[x - w / 2, bot], [x + w / 2, bot], [x, top]], i % 2 ? light : dark);
    if (snow) poly(ctx, [[x - w * 0.28, bot - 14 * s], [x + w * 0.28, bot - 14 * s], [x, top + 6 * s]], snow);
  }
}

export function roundTree(ctx, x, y, s, trunk, leaf, leafDark) {
  rr(ctx, x - 6 * s, y - 64 * s, 12 * s, 66 * s, 5, trunk);
  line(ctx, x, y - 52 * s, x - 30 * s, y - 84 * s, trunk, 8 * s);
  line(ctx, x, y - 58 * s, x + 32 * s, y - 90 * s, trunk, 8 * s);
  circ(ctx, x - 38 * s, y - 96 * s, 34 * s, leafDark);
  circ(ctx, x + 38 * s, y - 100 * s, 36 * s, leafDark);
  circ(ctx, x, y - 128 * s, 44 * s, leaf);
  circ(ctx, x - 22 * s, y - 112 * s, 30 * s, leaf);
  circ(ctx, x + 24 * s, y - 116 * s, 30 * s, leaf);
}

export function flower(ctx, x, y, s, petal, center = '#ffd166') {
  line(ctx, x, y, x, y - 16 * s, '#3d8b4f', 2.4 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ell(ctx, x + Math.cos(a) * 6 * s, y - 20 * s + Math.sin(a) * 6 * s, 5.5 * s, 5.5 * s, petal);
  }
  circ(ctx, x, y - 20 * s, 3.6 * s, center);
}

export function lantern(ctx, x, y, s, body, glow = true) {
  if (glow) circ(ctx, x, y, 30 * s, 'rgba(255,190,90,0.16)');
  ell(ctx, x, y, 15 * s, 18 * s, body);
  ell(ctx, x, y, 8 * s, 18 * s, 'rgba(255,255,255,0.18)');
  rr(ctx, x - 8 * s, y - 22 * s, 16 * s, 5 * s, 2, '#5b3a29');
  rr(ctx, x - 8 * s, y + 17 * s, 16 * s, 5 * s, 2, '#5b3a29');
  line(ctx, x, y + 22 * s, x, y + 32 * s, '#e8b64c', 2.4 * s);
  circ(ctx, x, y + 34 * s, 3 * s, '#e8b64c');
}

export function cat(ctx, x, y, s, fur, belly = '#fff4e0') {
  ell(ctx, x, y, 20 * s, 14 * s, fur);                       // body
  circ(ctx, x + 17 * s, y - 12 * s, 12 * s, fur);           // head
  poly(ctx, [[x + 8 * s, y - 20 * s], [x + 12 * s, y - 30 * s], [x + 16 * s, y - 21 * s]], fur);
  poly(ctx, [[x + 19 * s, y - 22 * s], [x + 25 * s, y - 30 * s], [x + 27 * s, y - 19 * s]], fur);
  ell(ctx, x - 2 * s, y + 4 * s, 12 * s, 8 * s, belly);
  ctx.beginPath();                                          // tail curl
  ctx.arc(x - 22 * s, y - 4 * s, 11 * s, Math.PI * 0.4, Math.PI * 1.5);
  ctx.strokeStyle = fur; ctx.lineWidth = 6 * s; ctx.lineCap = 'round'; ctx.stroke();
  circ(ctx, x + 21 * s, y - 13 * s, 1.8 * s, '#2b2135');    // eye
  line(ctx, x + 26 * s, y - 8 * s, x + 34 * s, y - 9 * s, 'rgba(43,33,53,0.5)', 1.2 * s);
  line(ctx, x + 26 * s, y - 6 * s, x + 34 * s, y - 4 * s, 'rgba(43,33,53,0.5)', 1.2 * s);
}

export function house(ctx, x, y, w, h, wall, roof, door, litWindows = true) {
  rr(ctx, x, y - h, w, h, 4, wall);
  poly(ctx, [[x - 10, y - h], [x + w + 10, y - h], [x + w / 2, y - h - w * 0.42]], roof);
  rr(ctx, x + w / 2 - 13, y - 52, 26, 52, 10, door);
  circ(ctx, x + w / 2 + 7, y - 26, 3, '#ffd166');
  const win = litWindows ? '#ffd98a' : '#33415e';
  rr(ctx, x + 14, y - h + 26, 24, 28, 3, win);
  rr(ctx, x + w - 38, y - h + 26, 24, 28, 3, win);
  line(ctx, x + 26, y - h + 26, x + 26, y - h + 54, 'rgba(90,60,30,0.55)', 2.4);
  line(ctx, x + w - 26, y - h + 26, x + w - 26, y - h + 54, 'rgba(90,60,30,0.55)', 2.4);
}

export function bunting(ctx, x0, y0, x1, y1, sag, colors, n = 9) {
  ctx.beginPath(); ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
  ctx.strokeStyle = 'rgba(40,30,50,0.65)'; ctx.lineWidth = 2.4; ctx.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
    const py = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + sag) + t * t * y1;
    poly(ctx, [[px - 11, py], [px + 11, py], [px, py + 24]], colors[i % colors.length]);
  }
}

export function stringLights(ctx, x0, y0, x1, y1, sag, bulbs, litColor, oddIndex = -1, oddColor = '#ff5d8f') {
  ctx.beginPath(); ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
  ctx.strokeStyle = 'rgba(20,16,34,0.8)'; ctx.lineWidth = 2.2; ctx.stroke();
  for (let i = 0; i < bulbs; i++) {
    const t = (i + 0.5) / bulbs;
    const px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
    const py = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + sag) + t * t * y1;
    line(ctx, px, py, px, py + 7, 'rgba(20,16,34,0.8)', 2);
    const c = i === oddIndex ? oddColor : litColor;
    circ(ctx, px, py + 13, 11, 'rgba(255,205,110,0.20)');
    circ(ctx, px, py + 13, 5.4, c);
  }
}

export function waveRow(ctx, y, amp, len, color, width = 3, phase = 0) {
  ctx.beginPath();
  for (let x = -10; x <= 610; x += 6) {
    const yy = y + Math.sin((x / len) * Math.PI * 2 + phase) * amp;
    x === -10 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy);
  }
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}

export function text(ctx, str, x, y, size, color, align = 'center', weight = 800) {
  ctx.font = `${weight} ${size}px "Segoe UI", system-ui, -apple-system, sans-serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillStyle = color; ctx.fillText(str, x, y);
}
