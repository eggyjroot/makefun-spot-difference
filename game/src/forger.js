// Name the Forger: three of the twelve differences in every case were
// planted by the forger and carry a tell — a faint gold seam ring around
// the patch, visible when you look closely. Spot all three tells to name
// the forger. Each tell pays a bonus on top of the normal find points,
// and Vera is racing you for the same twelve, tells included.
export const TELLS_PER_CASE = 3;
export const FORGER_BONUS = 300;

// Deterministic per case: the same case always hides the same tells.
export function forgerTells(sceneIdx, variant) {
  const base = (sceneIdx * 5 + variant * 7) % 12;
  return new Set([base, (base + 4) % 12, (base + 8) % 12]);
}
export const isTell = (tells, di) => tells.has(di);
export function tellsFound(tells, found) {
  let n = 0;
  for (const di of found) if (tells.has(di)) n++;
  return n;
}
export function forgerLabel(foundCount) {
  return `🕵 NAME THE FORGER · TELLS ${foundCount}/${TELLS_PER_CASE} · +${FORGER_BONUS} EACH`;
}
export function forgerLine(foundCount) {
  if (foundCount >= TELLS_PER_CASE) return '🕵 FORGER NAMED — all three tells exposed!';
  if (foundCount === 2) return '🕵 Two tells exposed — one seam left to find.';
  return '🕵 A forged tell — that gold seam gave it away.';
}
