// Vintage Circus — 12 base differences; the casebook derives
// three playable cases (36 differences) from this one venue.
import { D } from './diff.js';
export const CIRCUS = {
  id: 'circus', name: 'Vintage Circus', short: 'Vintage Circus',
  img: 'assets/circus.jpg', time: 135,
  diffs: [
    D(16, 20, 'balloon', 'C', "A balloon changed colour", '#d92b2b', '#2456c8', 50),
    D(86, 24, 'star', 'R', "A star over the ticket booth", '#ffd75e', null, 46),
    D(50, 30, 'crown', 'L', "A crown above the ring", '#f2b705', null, 48),
    D(30, 52, 'hat', 'R', "A top hat on the popcorn cart", '#2b2b3a', null, 50),
    D(68, 58, 'gem', 'R', "A diamond by the juggling pins", '#7ec8e3', null, 42),
    D(12, 80, 'bell', 'L', "A bell by the drum crate", '#f2b705', null, 44),
    D(42, 82, 'key', 'R', "A gold key on the confetti", '#c99700', null, 52),
    D(80, 78, 'rose', 'R', "A rose by the trumpet", '#d92b4f', null, 44),
    D(60, 16, 'feather', 'L', "A feather in the tent stripes", '#e75480', null, 46),
    D(92, 56, 'egg', 'C', "A painted egg by the balloons", '#7ac74f', '#e75480', 40),
    D(24, 38, 'ribbon', 'R', "A ribbon on the carousel rail", '#d92b2b', null, 44),
    D(56, 68, 'butterfly', 'R', "A butterfly over the ring floor", '#8e6cc8', null, 46),
  ],
};
