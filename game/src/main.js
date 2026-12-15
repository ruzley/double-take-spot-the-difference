// Double Take — a spot-the-difference campaign of five hand-drawn scenes.
// Two near-identical pictures sit side by side; click a difference in either
// one. Finds ring green on both panels, wrong clicks cost five seconds, a
// hint rings one hiding difference, and each scene hides more than the last.
import { SCENES } from './scenes.js';
import { W, H, PANEL, PANEL_X, PANEL_Y, BUTTONS, drawBackdrop, drawHeader,
  drawPanels, drawParticles, drawFooter, drawBanner } from './hud.js';
import { playFound, playWrong, playHint, playClick, playWin, playLose, toggleMute } from './audio.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const params = new URLSearchParams(location.search);
const shotMode = params.get('shot');

const s = {
  level: 0, phase: 'playing', found: new Set(), foundAt: {}, completed: new Set(),
  score: 0, combo: 0, mistakes: 0, hintsLeft: 3, hintsUsed: 0,
  timeLeft: SCENES[0].time, now: 0, shake: 0, shakePanel: 0, wrong: null, hint: null,
  message: 'Find every difference — click either picture!', messageColor: '#ffe9c4',
  particles: [], floaters: [], stars: 0, bonus: 0,
  kb: { active: false, x: 300, y: 300 },
};

function announce(msg) { statusEl.textContent = msg; }

export function startLevel(level, keepScore = true) {
  s.level = Math.max(0, Math.min(SCENES.length - 1, level));
  s.phase = 'playing';
  s.found = new Set(); s.foundAt = {};
  s.combo = 0; s.mistakes = 0; s.hintsLeft = 3; s.hintsUsed = 0;
  s.timeLeft = SCENES[s.level].time;
  s.wrong = null; s.hint = null; s.shake = 0;
  s.particles = []; s.floaters = [];
  if (!keepScore) { s.score = 0; s.completed = new Set(); }
  s.message = `${SCENES[s.level].name}: ${SCENES[s.level].diffs.length} differences hiding. Good hunting!`;
  s.messageColor = '#ffe9c4';
  announce(s.message);
}

function burst(panel, d) {
  const colors = ['#ffd166', '#37e08b', '#ff8fab', '#8fd3f4', '#cdb4f6'];
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 190;
    s.particles.push({
      x: PANEL_X[panel] + d.x, y: PANEL_Y + d.y,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 70,
      r: 4 + Math.random() * 6, color: colors[i % colors.length], at: s.now,
    });
  }
}

function completeLevel() {
  s.phase = 'complete';
  s.bonus = Math.ceil(s.timeLeft) * 5;
  s.score += s.bonus + (s.mistakes === 0 ? 300 : 0);
  s.stars = s.mistakes === 0 && s.hintsUsed === 0 ? 3 : s.mistakes <= 3 ? 2 : 1;
  s.completed.add(s.level);
  s.message = s.level === SCENES.length - 1
    ? `Every scene cleared — final score ${s.score}!`
    : `Scene cleared with ${Math.ceil(s.timeLeft)}s to spare. Next scene awaits ▸`;
  s.messageColor = '#8ff0c8';
  announce(s.message);
  playWin();
  try {
    const best = Number(localStorage.getItem('double-take-best') || 0);
    if (s.score > best) localStorage.setItem('double-take-best', String(s.score));
  } catch { /* private mode: no persistence, no problem */ }
}

// One click in panel coordinates (0..600). Returns 'found' | 'wrong' | 'ignored'.
export function clickPanel(panel, x, y) {
  if (s.phase !== 'playing') return 'ignored';
  const scene = SCENES[s.level];
  let best = null, bestDist = Infinity;
  for (const d of scene.diffs) {
    if (s.found.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r + 14 && dist < bestDist) { best = d; bestDist = dist; }
  }
  if (best) {
    s.found.add(best.id);
    s.foundAt[best.id] = s.now;
    s.combo += 1;
    const gained = 100 + 25 * (s.combo - 1);
    s.score += gained;
    if (s.hint && s.hint.id === best.id) s.hint = null;
    s.message = `✓ ${best.label}  (+${gained})`;
    s.messageColor = '#8ff0c8';
    announce(`${best.label}. ${scene.diffs.length - s.found.size} remaining.`);
    burst(panel, best);
    s.floaters.push({ x: PANEL_X[panel] + best.x, y: PANEL_Y + best.y - 30, str: `+${gained}`, color: '#8ff0c8', at: s.now });
    playFound(s.combo);
    if (s.found.size === scene.diffs.length) completeLevel();
    return 'found';
  }
  s.mistakes += 1;
  s.combo = 0;
  s.timeLeft = Math.max(0, s.timeLeft - 5);
  s.wrong = { panel, x, y, at: s.now };
  s.shake = 0.45; s.shakePanel = panel;
  s.message = '✗ Nothing different there — minus 5 seconds!';
  s.messageColor = '#ffb3b3';
  announce('Wrong spot. Five seconds lost.');
  playWrong();
  if (s.timeLeft <= 0) timeUp();
  return 'wrong';
}

function timeUp() {
  if (s.phase !== 'playing') return;
  s.phase = 'timeout';
  s.message = 'Time up! Press R or Restart to try this scene again.';
  s.messageColor = '#ffb3b3';
  announce(s.message);
  playLose();
}

export function useHint() {
  if (s.phase !== 'playing' || s.hintsLeft <= 0) return false;
  const hiding = SCENES[s.level].diffs.filter((d) => !s.found.has(d.id));
  if (!hiding.length) return false;
  const d = hiding[Math.floor(Math.random() * hiding.length)];
  s.hintsLeft -= 1; s.hintsUsed += 1;
  s.score = Math.max(0, s.score - 150);
  s.combo = 0;
  s.hint = { id: d.id, until: s.now + 2.6 };
  s.message = '💡 The gold ring is closing on one difference… (−150)';
  s.messageColor = '#ffd166';
  announce('Hint: a gold ring marks one hiding difference.');
  playHint();
  return true;
}

function pressButton(id) {
  playClick();
  if (id === 'hint') useHint();
  else if (id === 'restart') startLevel(s.level, s.phase !== 'complete');
  else if (id === 'next' && s.phase === 'complete') {
    if (s.level < SCENES.length - 1) startLevel(s.level + 1);
    else startLevel(0, false);
  }
}

// ---- input: mouse, touch, keyboard ----
let view = { scale: 1, ox: 0, oy: 0 };
function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(innerWidth * dpr);
  canvas.height = Math.round(innerHeight * dpr);
  view.scale = Math.min(canvas.width / W, canvas.height / H);
  view.ox = (canvas.width - W * view.scale) / 2;
  view.oy = (canvas.height - H * view.scale) / 2;
}
addEventListener('resize', resize);
resize();

function toGame(ev) {
  const rect = canvas.getBoundingClientRect();
  const px = (ev.clientX - rect.left) * (canvas.width / rect.width);
  const py = (ev.clientY - rect.top) * (canvas.height / rect.height);
  return [(px - view.ox) / view.scale, (py - view.oy) / view.scale];
}

canvas.addEventListener('pointerdown', (ev) => {
  const [gx, gy] = toGame(ev);
  for (const b of BUTTONS) {
    if (gx >= b.x && gx <= b.x + b.w && gy >= b.y && gy <= b.y + b.h) { pressButton(b.id); return; }
  }
  // scene dots jump between scenes
  SCENES.forEach((_, i) => {
    if (Math.hypot(gx - (44 + i * 46), gy - 738) <= 20) { playClick(); startLevel(i); }
  });
  for (let p = 0; p < 2; p++) {
    if (gx >= PANEL_X[p] && gx <= PANEL_X[p] + PANEL && gy >= PANEL_Y && gy <= PANEL_Y + PANEL) {
      s.kb.active = false;
      clickPanel(p, gx - PANEL_X[p], gy - PANEL_Y);
      return;
    }
  }
});

addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  if (k === 'h') useHint();
  else if (k === 'r') pressButton('restart');
  else if (k === 'm') { s.message = toggleMute() ? '🔇 Sound off' : '🔊 Sound on'; }
  else if (k === 'p' || k === 'escape') {
    if (s.phase === 'playing') s.phase = 'paused';
    else if (s.phase === 'paused') s.phase = 'playing';
  } else if (k === 'n' && s.phase === 'complete') pressButton('next');
  else if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown'].includes(k)) {
    ev.preventDefault();
    s.kb.active = true;
    const step = ev.shiftKey ? 42 : 14;
    if (k === 'arrowleft') s.kb.x -= step;
    if (k === 'arrowright') s.kb.x += step;
    if (k === 'arrowup') s.kb.y -= step;
    if (k === 'arrowdown') s.kb.y += step;
    s.kb.x = Math.max(8, Math.min(PANEL - 8, s.kb.x));
    s.kb.y = Math.max(8, Math.min(PANEL - 8, s.kb.y));
  } else if ((k === 'enter' || k === ' ') && s.kb.active) {
    ev.preventDefault();
    clickPanel(1, s.kb.x, s.kb.y);
  } else if (/^[1-5]$/.test(k)) startLevel(Number(k) - 1);
});

// ---- main loop ----
if (shotMode) stageShot(s, shotMode, startLevel);
else startLevel(0, false);

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  if (!shotMode) {
    s.now += dt;
    if (s.phase === 'playing') {
      s.timeLeft -= dt;
      if (s.timeLeft <= 0) { s.timeLeft = 0; timeUp(); }
    }
    if (s.shake > 0) s.shake = Math.max(0, s.shake - dt);
    s.particles = s.particles.filter((p) => s.now - p.at < 0.95);
    s.floaters = s.floaters.filter((f) => s.now - f.at < 1.3);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#140c21';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(view.scale, 0, 0, view.scale, view.ox, view.oy);
  drawBackdrop(ctx);
  drawHeader(ctx, s);
  drawPanels(ctx, s, shotMode ? 2.4 : s.now);
  drawParticles(ctx, s);
  drawBanner(ctx, s);
  drawFooter(ctx, s);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// A small handle for playtests and curious consoles.
window.DoubleTake = {
  snapshot: () => ({
    level: s.level, scene: SCENES[s.level].id, phase: s.phase,
    found: [...s.found], remain: SCENES[s.level].diffs.length - s.found.size,
    score: s.score, combo: s.combo, mistakes: s.mistakes,
    hintsLeft: s.hintsLeft, timeLeft: Math.round(s.timeLeft),
    diffs: SCENES[s.level].diffs.map((d) => ({ id: d.id, x: d.x, y: d.y })),
  }),
  clickPanel, startLevel, useHint,
};
