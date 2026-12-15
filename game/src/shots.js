// Staged scenes for the entry screenshots (?shot=1..4). Each one is a real
// moment of play — markers on the differences found, several still hiding,
// the remaining counter up top — frozen so the shot is reproducible.
export function stageShot(s, shot, startLevel) {
  s.now = 10;
  const mark = (ids) => ids.forEach((id, i) => { s.found.add(id); s.foundAt[id] = 4 + i; });
  if (shot === '1') {
    startLevel(0, false);
    mark(['sail', 'flag', 'gull']);
    s.score = 375; s.combo = 3; s.timeLeft = 84;
    s.message = '✓ The big sail changed colour  (+150)';
    s.messageColor = '#8ff0c8';
  } else if (shot === '2') {
    startLevel(1, false);
    mark(['lantern', 'moon', 'awning', 'sign']);
    s.score = 1125; s.combo = 4; s.timeLeft = 96; s.hintsLeft = 2; s.hintsUsed = 1;
    s.hint = { id: 'bulb', until: s.now + 1.7 };
    s.message = '💡 The gold ring is closing on one difference… (−150)';
    s.messageColor = '#ffd166';
  } else if (shot === '3') {
    startLevel(4, false);
    mark(['clock', 'gear', 'globe', 'curtain', 'owl', 'potion', 'chart-star']);
    s.score = 2875; s.combo = 5; s.timeLeft = 47; s.mistakes = 2;
    s.message = '✓ The owl flew away  (+200)';
    s.messageColor = '#8ff0c8';
  } else if (shot === '4') {
    startLevel(3, false);
    mark(['scarf', 'window', 'smoke', 'tree-star', 'sled', 'shooting-star',
      'icicles', 'wreath', 'buttons', 'lamp']);
    s.phase = 'complete';
    s.completed = new Set([0, 1, 2, 3]);
    s.score = 3960; s.bonus = 460; s.stars = 3; s.timeLeft = 92; s.mistakes = 0;
    s.message = 'Scene cleared with 92s to spare. Next scene awaits ▸';
    s.messageColor = '#8ff0c8';
  }
}
