// The five scenes of the campaign, easiest first. Each difference names the
// spot to click (in 600x600 panel coordinates), its click radius, and what
// changed — the label is shown when the player finds it.
import { paintHarbor, paintMarket, paintGarden } from './paint-scenes-a.js';
import { paintSnow, paintObservatory } from './paint-scenes-b.js';

export const SCENES = [
  {
    id: 'harbor', name: 'Harbor Dawn', paint: paintHarbor, time: 120,
    blurb: 'A sleepy harbour at first light. Six things drifted overnight.',
    diffs: [
      { id: 'sail', x: 258, y: 345, r: 52, label: 'The big sail changed colour' },
      { id: 'flag', x: 228, y: 250, r: 34, label: 'The mast flag is gone' },
      { id: 'lighthouse-band', x: 512, y: 344, r: 40, label: 'A lighthouse band turned indigo' },
      { id: 'gull', x: 96, y: 196, r: 36, label: 'One gull flew away' },
      { id: 'buoy', x: 95, y: 518, r: 36, label: 'The buoy turned green' },
      { id: 'crate', x: 92, y: 570, r: 34, label: 'A dock crate is missing' },
    ],
  },
  {
    id: 'market', name: 'Night Market', paint: paintMarket, time: 150,
    blurb: 'Lanterns, stalls and one very smug cat. Seven differences hide here.',
    diffs: [
      { id: 'lantern', x: 300, y: 168, r: 46, label: 'The great lantern turned violet' },
      { id: 'awning', x: 134, y: 350, r: 52, label: 'The awning stripes changed colour' },
      { id: 'cat', x: 420, y: 490, r: 40, label: 'The market cat slipped away' },
      { id: 'moon', x: 516, y: 82, r: 42, label: 'The crescent moon filled in' },
      { id: 'bulb', x: 153, y: 188, r: 34, label: 'One string-light bulb turned pink' },
      { id: 'fruit', x: 140, y: 392, r: 50, label: 'Oranges became green apples' },
      { id: 'sign', x: 470, y: 418, r: 40, label: 'The stall sign: star to heart' },
    ],
  },
  {
    id: 'garden', name: 'Garden Picnic', paint: paintGarden, time: 150,
    blurb: 'Tea, cake and a kite in a fair breeze. Eight differences to spot.',
    diffs: [
      { id: 'parasol', x: 188, y: 285, r: 58, label: 'The parasol changed colour' },
      { id: 'butterfly', x: 448, y: 196, r: 38, label: 'An extra butterfly arrived' },
      { id: 'teapot', x: 268, y: 518, r: 40, label: 'The teapot vanished' },
      { id: 'apples', x: 486, y: 350, r: 62, label: 'Half the apples are gone' },
      { id: 'flowers', x: 72, y: 532, r: 46, label: 'A flower patch turned gold' },
      { id: 'kite-bows', x: 138, y: 240, r: 44, label: 'The kite-tail bows turned violet' },
      { id: 'tree-bird', x: 404, y: 354, r: 38, label: 'The little bird left its branch' },
      { id: 'blanket', x: 312, y: 566, r: 52, label: 'The blanket stripes changed colour' },
    ],
  },
  {
    id: 'snow', name: 'Snowy Village', paint: paintSnow, time: 180,
    blurb: 'First snow over the village. Ten differences, and the light is fading.',
    diffs: [
      { id: 'scarf', x: 140, y: 430, r: 40, label: "The snowman's scarf changed colour" },
      { id: 'window', x: 520, y: 384, r: 36, label: 'A lit window went dark' },
      { id: 'smoke', x: 180, y: 205, r: 48, label: 'The chimney smoke stopped' },
      { id: 'tree-star', x: 322, y: 386, r: 38, label: "The pine's star topper is gone" },
      { id: 'sled', x: 452, y: 515, r: 52, label: 'The sled changed colour' },
      { id: 'shooting-star', x: 390, y: 90, r: 48, label: 'A shooting star streaked by' },
      { id: 'icicles', x: 308, y: 348, r: 50, label: 'Most of the icicles melted' },
      { id: 'wreath', x: 308, y: 424, r: 38, label: 'The door wreath is missing' },
      { id: 'buttons', x: 140, y: 476, r: 38, label: 'The snowman lost a button' },
      { id: 'lamp', x: 552, y: 438, r: 40, label: 'The street lamp went out' },
    ],
  },
  {
    id: 'observatory', name: 'Clockwork Observatory', paint: paintObservatory, time: 210,
    blurb: 'The final room: gears, charts and candlelight. Thirteen differences.',
    diffs: [
      { id: 'clock', x: 300, y: 66, r: 44, label: 'The clock hands jumped' },
      { id: 'gear', x: 66, y: 70, r: 44, label: 'The great gear turned copper' },
      { id: 'chart-star', x: 58, y: 148, r: 36, label: 'The star chart gained a star' },
      { id: 'curtain', x: 226, y: 240, r: 48, label: 'The curtains changed colour' },
      { id: 'book', x: 88, y: 292, r: 40, label: 'One book spine turned gold' },
      { id: 'owl', x: 506, y: 226, r: 42, label: 'The owl flew away' },
      { id: 'globe', x: 104, y: 408, r: 52, label: "The globe's oceans turned violet" },
      { id: 'candle', x: 248, y: 436, r: 36, label: 'A candle flame went out' },
      { id: 'hourglass', x: 297, y: 443, r: 36, label: 'The hourglass sand ran through' },
      { id: 'potion', x: 362, y: 448, r: 38, label: 'A potion changed colour' },
      { id: 'telescope', x: 545, y: 405, r: 50, label: 'The telescope swung round' },
      { id: 'cat', x: 312, y: 552, r: 44, label: 'The observatory cat woke and left' },
      { id: 'rug', x: 190, y: 548, r: 36, label: 'The rug diamonds changed colour' },
    ],
  },
];
