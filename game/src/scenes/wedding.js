// Grand Wedding Hall — 12 base differences; the casebook derives
// three playable cases (36 differences) from this one venue.
import { D } from './diff.js';
export const WEDDING = {
  id: 'wedding', name: 'Grand Wedding Hall', short: 'Wedding Hall',
  img: 'assets/wedding.jpg', time: 150,
  diffs: [
    D(12, 16, 'butterfly', 'R', "A blue butterfly over the roses", '#3a7bd5', null, 46),
    D(86, 14, 'star', 'L', "A gold star by the floral arch", '#f2b705', null, 46),
    D(64, 30, 'rose', 'C', "The cake rose changed colour", '#e75480', '#7b2d8b', 42),
    D(30, 44, 'gem', 'R', "A sapphire on the banquet table", '#2456c8', null, 40),
    D(48, 62, 'candle', 'L', "A candle vanished from the centrepiece", '#ff9d2e', null, 44),
    D(78, 58, 'ribbon', 'R', "A pink ribbon on the chair", '#e75480', null, 46),
    D(18, 78, 'key', 'R', "A brass key by the candles", '#c99700', null, 52),
    D(92, 82, 'bell', 'L', "A silver bell by the sofa", '#cfd8e3', null, 42),
    D(40, 24, 'feather', 'R', "A white feather in the garland", '#f5f0e6', null, 44),
    D(56, 84, 'apple', 'C', "The table apple ripened red", '#7ac74f', '#d92b2b', 42),
    D(70, 76, 'crown', 'R', "A tiny crown near the glasses", '#f2b705', null, 46),
    D(24, 60, 'egg', 'L', "A painted egg among the plates", '#8e6cc8', null, 40),
  ],
};
