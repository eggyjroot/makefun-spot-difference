// Casebook: every venue is a case file with three playable cases.
// Case A is the first take as authored. Case B mirrors the hunt to the
// other side of the room (positions flipped, original/second-take sides
// swapped). Case C shuffles every difference to a new hiding place and
// cycles its side. Each case is a real, separately winnable hunt with
// its own 12 differences, so the book holds 12 cases / 144 differences.
export const VARIANTS = [
  { id: 0, code: 'A', name: 'First Take' },
  { id: 1, code: 'B', name: 'Mirror Take' },
  { id: 2, code: 'C', name: 'Shuffled Take' },
];
export const variantById = id => VARIANTS[id] || VARIANTS[0];
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const flipSide = s => (s === 'R' ? 'L' : s === 'L' ? 'R' : 'C');
const cycleSide = s => (s === 'R' ? 'L' : s === 'L' ? 'C' : 'R');

export function caseDiffs(scene, variant) {
  if (variant === 1) {
    return scene.diffs.map(d => ({ ...d, x: 100 - d.x, side: flipSide(d.side) }));
  }
  if (variant === 2) {
    return scene.diffs.map((d, i) => ({
      ...d,
      x: clamp(((d.x + 84) % 88) + 6, 6, 94),
      y: clamp(((d.y + 32) % 84) + 8, 8, 92),
      side: cycleSide(d.side),
    }));
  }
  return scene.diffs.map(d => ({ ...d }));
}
export function caseLabel(sceneIdx, variant) {
  return `CASE ${sceneIdx * 3 + variant + 1} OF 12 · ${variantById(variant).name.toUpperCase()}`;
}
export function casebookLabel() {
  return '📖 CASEBOOK · 12 CASES · 144 DIFFERENCES';
}
