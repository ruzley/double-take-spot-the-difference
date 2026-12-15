// Tiny synthesized sound: WebAudio blips, no audio files, nothing fetched.
let ctx = null;
let muted = false;

function ensureCtx() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.12, delay = 0, slideTo = null) {
  if (muted) return;
  const ac = ensureCtx();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export function toggleMute() { muted = !muted; return muted; }
export function isMuted() { return muted; }

// A bright two-note chime that climbs with the combo streak.
export function playFound(combo = 1) {
  const base = 620 * Math.pow(1.059, Math.min(combo - 1, 8));
  tone(base, 0.16, 'sine', 0.14);
  tone(base * 1.5, 0.24, 'sine', 0.12, 0.07);
}

export function playWrong() { tone(180, 0.22, 'triangle', 0.12, 0, 120); }
export function playHint() { tone(880, 0.3, 'sine', 0.08, 0, 1320); }
export function playClick() { tone(440, 0.06, 'sine', 0.05); }
export function playWin() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.32, 'sine', 0.13, i * 0.11));
  tone(1319, 0.5, 'sine', 0.1, 0.46);
}
export function playLose() {
  [392, 330, 262].forEach((f, i) => tone(f, 0.3, 'triangle', 0.11, i * 0.16));
}
