# double-take-spot-the-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ruzley/double-take-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ruzley/double-take-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Double Take — Spot the Difference**: a complete, original spot-the-difference campaign that plays offline in a desktop browser from its own files. Two near-identical pictures sit side by side — the original and the changed copy — and every difference you click rings green on both panels with a burst of stars, while the big counter up top always tells you how many are still hiding.

![Harbor Dawn: three differences ringed, three still hiding](screenshots/01-harbor-dawn.jpg)

## Run it

Serve the `game/` folder with any static file server and open it in a desktop browser (Chrome works great), for example:

```sh
node serve.ts   # then open http://localhost:8080
```

No build step and no network beyond your own machine: every scene is drawn with canvas paths and every sound is synthesized with WebAudio.

```sh
node main.ts   # hands game/ + screenshots/ + dossier.json to the output folder
```

## How to play

- **Click a difference in either picture** — colour swaps, missing props, extra visitors, changed counts. A find rings green on both panels, pops a check badge, and names what changed in the message bar.
- **The counter never leaves**: `3 / 6 FOUND · 3 TO GO` sits in the header, next to your score, combo flame, and the draining timer bar that turns red under 30 seconds.
- **Wrong clicks cost 5 seconds** and break your combo; clean streaks pay +25 more per find.
- **Hint (H)**: three per scene, −150 points each — a dashed gold ring shrinks onto one hiding difference.
- **Five scenes, rising difficulty**: Harbor Dawn (6 differences) → Night Market (7) → Garden Picnic (8) → Snowy Village (10) → the Clockwork Observatory (13), each with its own timer. Clear a scene for a time bonus, flawless bonus, and up to three stars.
- **Keyboard**: arrow keys move a crosshair mirrored on both panels, Enter marks the spot; H hint, R restart, P pause, M mute, 1–5 jump between scenes.

![Night Market: the hint ring closing on a pink bulb](screenshots/02-night-market-hint.jpg)
![Clockwork Observatory: seven found, six to go, 47 seconds left](screenshots/03-clockwork-observatory.jpg)
![Snowy Village cleared: all ten ringed, three stars](screenshots/04-snowy-village-complete.jpg)

## What's inside

- `game/index.html` — the page; loads `game/src/main.js` as a module.
- `game/src/main.js` — game state, scoring, timer, input (mouse, touch, keyboard).
- `game/src/scenes.js` — the five scenes and every difference: where to click, and what changed.
- `game/src/paint-scenes-a.js` / `paint-scenes-b.js` — the scene painters; a difference is one small branch in the drawing.
- `game/src/paint.js` — shared canvas helpers and props (lanterns, cats, pines, string lights…).
- `game/src/hud.js` — header counter, panels, markers, hint ring, banners, footer.
- `game/src/audio.js` — synthesized WebAudio chimes; no audio files.
- `game/src/shots.js` — staged screenshot moments (`?shot=1..4`), real states of play.
- `main.ts` + `vendor/makefun-game.ts` — the make.fun hand-in program and its vendored dossier builder.
- `screenshots/` — four real renders of the game, cover first.
