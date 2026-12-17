// Chef Kitchen — 12 base differences; the casebook derives
// three playable cases (36 differences) from this one venue.
import { D } from './diff.js';
export const KITCHEN = {
  id: 'kitchen', name: 'Chef Kitchen', short: 'Chef Kitchen',
  img: 'assets/kitchen.jpg', time: 140,
  diffs: [
    D(14, 18, 'star', 'R', "A star among the spice jars", '#ffd75e', null, 42),
    D(84, 16, 'butterfly', 'L', "A butterfly by the window herbs", '#e75480', null, 46),
    D(48, 34, 'hat', 'R', "A chef hat over the pans", '#f5f0e6', null, 52),
    D(28, 56, 'apple', 'C', "An apple in the bowl turned green", '#d92b2b', '#7ac74f', 44),
    D(66, 60, 'candle', 'R', "A candle by the oven", '#ff9d2e', null, 44),
    D(90, 66, 'key', 'L', "A key by the stacked plates", '#c99700', null, 50),
    D(18, 84, 'mushroom', 'R', "A mushroom by the bread board", '#d92b2b', null, 44),
    D(44, 78, 'egg', 'C', "An egg in the bowl turned blue", '#f5f0e6', '#7ec8e3', 40),
    D(60, 22, 'bell', 'R', "A bell on the shelf", '#f2b705', null, 42),
    D(76, 42, 'rose', 'L', "A rose by the firewood", '#d92b4f', null, 44),
    D(34, 38, 'ribbon', 'R', "A ribbon on the utensil jar", '#2456c8', null, 44),
    D(56, 88, 'gem', 'R', "A ruby on the marble counter", '#c81e3a', null, 40),
  ],
};
