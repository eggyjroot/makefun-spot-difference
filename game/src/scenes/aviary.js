// Tropical Aviary — 12 base differences; the casebook derives
// three playable cases (36 differences) from this one venue.
import { D } from './diff.js';
export const AVIARY = {
  id: 'aviary', name: 'Tropical Aviary', short: 'Tropical Aviary',
  img: 'assets/aviary.jpg', time: 145,
  diffs: [
    D(16, 22, 'butterfly', 'C', "The butterfly turned orange", '#3a7bd5', '#ff7a1a', 48),
    D(84, 18, 'star', 'R', "A star in the glass roof", '#ffd75e', null, 46),
    D(52, 36, 'rose', 'R', "A red rose by the waterfall", '#d92b4f', null, 44),
    D(30, 58, 'mushroom', 'L', "A mushroom by the birdbath", '#d92b2b', null, 46),
    D(70, 64, 'fish', 'C', "A koi changed colour", '#ff7a1a', '#2456c8', 54),
    D(90, 48, 'bell', 'R', "A bell on the branch", '#f2b705', null, 42),
    D(12, 82, 'egg', 'R', "A speckled egg in the leaves", '#5fb8a6', null, 42),
    D(42, 80, 'gem', 'L', "An emerald by the pond", '#1fa36b', null, 40),
    D(62, 24, 'feather', 'R', "A scarlet feather falling", '#d92b2b', null, 46),
    D(78, 84, 'apple', 'R', "An apple by the orchids", '#d92b2b', null, 42),
    D(36, 40, 'ribbon', 'L', "A ribbon on the fern", '#e75480', null, 44),
    D(58, 52, 'crown', 'R', "A crown on the bridge rail", '#f2b705', null, 44),
  ],
};
