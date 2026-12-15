// Header, footer, markers and banners: everything drawn around the two
// pictures. The counter of differences remaining is always on screen.
import { grad, circ, ell, rr, poly, line, ring, star, text } from './paint.js';
import { SCENES } from './scenes.js';

export const W = 1280, H = 800;
export const PANEL = 600;
export const PANEL_X = [28, 652];
export const PANEL_Y = 104;

export const BUTTONS = [
  { id: 'hint', x: 866, y: 726, w: 142, h: 52, label: '💡 Hint' },
  { id: 'restart', x: 1018, y: 726, w: 118, h: 52, label: '↻ Restart' },
  { id: 'next', x: 1146, y: 726, w: 110, h: 52, label: 'Next ▸' },
];

export function drawBackdrop(ctx) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#241536'], [0.6, '#1a1029'], [1, '#140c21']]);
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,220,170,0.05)';
  for (let x = 24; x < W; x += 48) for (let y = 20; y < H; y += 48) {
    ctx.beginPath(); ctx.arc(x + ((y / 48) % 2) * 24, y, 2, 0, Math.PI * 2); ctx.fill();
  }
}

function pill(ctx, x, y, w, h, fill) {
  rr(ctx, x, y, w, h, h / 2, fill);
  ctx.strokeStyle = 'rgba(255,214,150,0.35)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.stroke();
}

export function drawHeader(ctx, s) {
  const scene = SCENES[s.level];
  text(ctx, 'DOUBLE TAKE', 30, 34, 34, '#ffe9c4', 'left', 900);
  text(ctx, `Scene ${s.level + 1} of ${SCENES.length} · ${scene.name}`, 32, 68, 19, '#cdb4f6', 'left', 700);
  // the counter: found, total, and how many remain — big and central
  const found = s.found.size, total = scene.diffs.length, remain = total - found;
  pill(ctx, 432, 14, 416, 64, 'rgba(46,28,74,0.92)');
  text(ctx, `${found} / ${total} FOUND`, 548, 47, total > 9 ? 27 : 30, '#8ff0c8', 'center', 900);
  circ(ctx, 668, 46, 3.4, '#8a76b8');
  text(ctx, remain === 0 ? 'ALL CLEAR!' : `${remain} TO GO`, 756, 47, total > 9 ? 27 : 30, remain <= 2 ? '#ffd166' : '#ffe9c4', 'center', 900);
  // score and combo
  text(ctx, 'SCORE', 884, 28, 15, '#a68fd0', 'left', 800);
  text(ctx, String(s.score), 884, 58, 30, '#ffe9c4', 'left', 900);
  if (s.combo >= 2) text(ctx, `🔥 ×${s.combo} combo`, 1006, 58, 21, '#ffb347', 'left', 900);
  // timer: clock plus a draining bar that reddens under pressure
  const frac = Math.max(0, s.timeLeft / scene.time);
  const urgent = s.timeLeft <= 30 && s.phase === 'playing';
  const mm = Math.floor(Math.max(0, s.timeLeft) / 60), ss = Math.floor(Math.max(0, s.timeLeft) % 60);
  text(ctx, `⏱ ${mm}:${String(ss).padStart(2, '0')}`, 1250, 34, 30, urgent ? '#ff6b6b' : '#ffe9c4', 'right', 900);
  rr(ctx, 1126, 58, 124, 12, 6, 'rgba(255,255,255,0.14)');
  if (frac > 0) rr(ctx, 1126, 58, Math.max(12, 124 * frac), 12, 6, urgent ? '#ff6b6b' : frac < 0.45 ? '#ffb347' : '#2ec4b6');
}

export function drawPanels(ctx, s, t) {
  const scene = SCENES[s.level];
  for (let p = 0; p < 2; p++) {
    const x = PANEL_X[p];
    const shake = s.shake > 0 && s.shakePanel === p ? Math.sin(s.shake * 46) * 5 * s.shake : 0;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
    rr(ctx, x + shake, PANEL_Y, PANEL, PANEL, 18, '#000');
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.roundRect(x + shake, PANEL_Y, PANEL, PANEL, 18); ctx.clip();
    ctx.translate(x + shake, PANEL_Y);
    scene.paint(ctx, p === 1 ? new Set(scene.diffs.map((d) => d.id)) : new Set(), t);
    ctx.restore();
    ctx.strokeStyle = p === 0 ? 'rgba(205,180,246,0.55)' : 'rgba(255,209,102,0.75)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(x + shake, PANEL_Y, PANEL, PANEL, 18); ctx.stroke();
    drawMarkers(ctx, s, p, x + shake, t);
    // panel tag, drawn last so markers never hide it
    const tag = p === 0 ? 'ORIGINAL' : 'SPOT THE CHANGES';
    pill(ctx, x + 14, PANEL_Y + 12, p === 0 ? 118 : 196, 34, 'rgba(20,12,34,0.78)');
    text(ctx, tag, x + 14 + (p === 0 ? 59 : 98), PANEL_Y + 30, 16, p === 0 ? '#cdb4f6' : '#ffd166', 'center', 900);
  }
}

function drawMarkers(ctx, s, panel, ox, t) {
  const scene = SCENES[s.level];
  for (const d of scene.diffs) {
    if (!s.found.has(d.id)) continue;
    const x = ox + d.x, y = PANEL_Y + d.y;
    const age = s.now - (s.foundAt[d.id] ?? 0);
    const pop = age < 0.35 ? 1 + Math.sin((age / 0.35) * Math.PI) * 0.35 : 1;
    const r = Math.max(26, d.r * 0.82) * pop;
    ring(ctx, x, y, r + 5, 'rgba(20,60,40,0.55)', 7);
    ring(ctx, x, y, r, '#37e08b', 4.5);
    ring(ctx, x, y, r - 7, 'rgba(255,255,255,0.85)', 1.8);
    circ(ctx, x + r * 0.72, y - r * 0.72, 13, '#37e08b');
    line(ctx, x + r * 0.72 - 6, y - r * 0.72, x + r * 0.72 - 1.5, y - r * 0.72 + 5, '#0d3b26', 3.4);
    line(ctx, x + r * 0.72 - 1.5, y - r * 0.72 + 5, x + r * 0.72 + 7, y - r * 0.72 - 6, '#0d3b26', 3.4);
  }
  // hint ring, shrinking onto one unfound difference
  if (s.hint && s.now < s.hint.until) {
    const d = scene.diffs.find((q) => q.id === s.hint.id);
    if (d && !s.found.has(d.id)) {
      const k = 1 - (s.hint.until - s.now) / 2.6;
      const r = 110 - k * 62 + Math.sin(t * 7) * 4;
      ring(ctx, ox + d.x, PANEL_Y + d.y, r, 'rgba(255,209,102,0.95)', 4, [12, 9]);
      ring(ctx, ox + d.x, PANEL_Y + d.y, r + 12, 'rgba(255,209,102,0.35)', 2.4, [4, 10]);
    }
  }
  // wrong-click X
  if (s.wrong && s.wrong.panel === panel && s.now - s.wrong.at < 0.7) {
    const a = 1 - (s.now - s.wrong.at) / 0.7;
    const x = ox + s.wrong.x, y = PANEL_Y + s.wrong.y;
    ctx.globalAlpha = a;
    circ(ctx, x, y, 20, 'rgba(180,30,40,0.85)');
    line(ctx, x - 9, y - 9, x + 9, y + 9, '#fff', 4.4);
    line(ctx, x + 9, y - 9, x - 9, y + 9, '#fff', 4.4);
    ctx.globalAlpha = 1;
  }
  // keyboard cursor, mirrored on both panels
  if (s.kb.active && s.phase === 'playing') {
    const x = ox + s.kb.x, y = PANEL_Y + s.kb.y;
    ring(ctx, x, y, 17, 'rgba(255,255,255,0.9)', 2.6);
    line(ctx, x - 24, y, x - 10, y, '#fff', 2.6); line(ctx, x + 10, y, x + 24, y, '#fff', 2.6);
    line(ctx, x, y - 24, x, y - 10, '#fff', 2.6); line(ctx, x, y + 10, x, y + 24, '#fff', 2.6);
  }
}

export function drawParticles(ctx, s) {
  for (const p of s.particles) {
    const age = s.now - p.at;
    if (age > 0.9) continue;
    ctx.globalAlpha = 1 - age / 0.9;
    star(ctx, p.x + p.vx * age, p.y + p.vy * age + 130 * age * age, p.r, p.color, age * 4);
  }
  ctx.globalAlpha = 1;
  for (const f of s.floaters) {
    const age = s.now - f.at;
    if (age > 1.25) continue;
    ctx.globalAlpha = 1 - Math.max(0, age - 0.75) / 0.5;
    text(ctx, f.str, f.x, f.y - age * 46, 25, f.color, 'center', 900);
  }
  ctx.globalAlpha = 1;
}

export function drawFooter(ctx, s) {
  // scene progress dots with names
  SCENES.forEach((scene, i) => {
    const x = 44 + i * 46, y = 738;
    const done = s.completed.has(i), here = i === s.level;
    circ(ctx, x, y, here ? 17 : 14, done ? '#37e08b' : here ? '#ffd166' : 'rgba(255,255,255,0.16)');
    text(ctx, done ? '✓' : String(i + 1), x, y + 1, 16, done || here ? '#241536' : '#cdb4f6', 'center', 900);
  });
  text(ctx, SCENES[s.level].blurb, 30, 776, 17.5, '#b9a3dd', 'left', 600);
  // message line: last find, or the running instruction
  if (s.message) {
    pill(ctx, 292, 716, 566, 46, 'rgba(46,28,74,0.9)');
    text(ctx, s.message, 575, 740, 20, s.messageColor || '#ffe9c4', 'center', 800);
  }
  for (const b of BUTTONS) {
    const enabled = b.id === 'hint' ? s.hintsLeft > 0 && s.phase === 'playing'
      : b.id === 'next' ? s.phase === 'complete' : true;
    const hot = b.id === 'next' && s.phase === 'complete';
    rr(ctx, b.x, b.y, b.w, b.h, 14, hot ? '#37e08b' : enabled ? 'rgba(70,44,110,0.95)' : 'rgba(50,38,74,0.6)');
    ctx.strokeStyle = hot ? '#b8ffd9' : 'rgba(255,214,150,0.4)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 14); ctx.stroke();
    const label = b.id === 'hint' ? `💡 Hint ×${s.hintsLeft}` : b.id === 'next' && s.level === SCENES.length - 1 ? 'Finish ▸' : b.label;
    text(ctx, label, b.x + b.w / 2, b.y + b.h / 2 + 1, 20, hot ? '#0d3b26' : enabled ? '#ffe9c4' : '#8a76b8', 'center', 900);
  }
  text(ctx, 'Click either picture · H hint · R restart · P pause · arrows + Enter', 1256, 790, 14.5, '#8a76b8', 'right', 600);
}

export function drawBanner(ctx, s) {
  if (s.phase === 'complete') {
    const last = s.level === SCENES.length - 1;
    rr(ctx, 290, PANEL_Y + 16, 700, 86, 20, 'rgba(18,44,34,0.93)');
    ctx.strokeStyle = '#37e08b'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(290, PANEL_Y + 16, 700, 86, 20); ctx.stroke();
    text(ctx, last ? '🏆 CAMPAIGN COMPLETE!' : '🎉 SCENE COMPLETE!', 640, PANEL_Y + 44, 31, '#8ff0c8', 'center', 900);
    for (let i = 0; i < 3; i++) star(ctx, 520 + i * 44, PANEL_Y + 78, 16, i < s.stars ? '#ffd166' : 'rgba(255,255,255,0.22)');
    text(ctx, `+${s.bonus} time bonus${s.mistakes === 0 ? ' · +300 flawless' : ''}`, 636, PANEL_Y + 79, 19, '#ffe9c4', 'left', 800);
  } else if (s.phase === 'timeout') {
    rr(ctx, 340, PANEL_Y + 16, 600, 86, 20, 'rgba(58,20,28,0.94)');
    ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(340, PANEL_Y + 16, 600, 86, 20); ctx.stroke();
    text(ctx, '⏰ TIME UP!', 640, PANEL_Y + 44, 31, '#ffb3b3', 'center', 900);
    text(ctx, `${SCENES[s.level].diffs.length - s.found.size} differences were still hiding — press R to retry`, 640, PANEL_Y + 79, 19, '#ffe9c4', 'center', 800);
  } else if (s.phase === 'paused') {
    rr(ctx, 440, PANEL_Y + 16, 400, 70, 20, 'rgba(30,20,52,0.94)');
    text(ctx, '⏸ PAUSED — press P', 640, PANEL_Y + 52, 28, '#ffe9c4', 'center', 900);
  }
}
