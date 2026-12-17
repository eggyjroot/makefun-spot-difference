// Narration bank: find, miss, rival and victory lines rotated so no two finds read alike.
export const FIND_LINES = [
  'Sharp eye — that one was hiding in plain sight.',
  'Beautiful spot. The picture confesses.',
  'Yes! The second look pays off.',
  'Found it. Vera felt that one.',
  'Clean click, cleaner eye.',
  'That difference never stood a chance.',
  'Spotted like a detective.',
  'The venue gives up another secret.',
  'Precision. Keep the streak alive.',
  'One more crack in the illusion.',
  'You saw what the room tried to hide.',
  'Excellent — the twin picture blinks first.',
  'That was the sneaky one.',
  'Your eye is faster than the frame.',
  'Found, marked, celebrated.',
  'The difference surrenders.',
  'Another secret dragged into the light.',
  'Calm hands, ruthless eyes.',
  'That spot was earned.',
  'The picture cannot lie to you twice.',
];
export const MISS_LINES = [
  'Not there — the room keeps its secret.',
  'Close, but the picture holds its nerve.',
  'That corner is innocent.',
  'Vera smiles somewhere off-frame.',
  'No difference there; trust the edges.',
  'The illusion survives another click.',
  'Wrong patch of wallpaper.',
  'Hunt the light, not the shadows.',
  'That detail is identical in both.',
  'Patience — scan in rows.',
  'The venue is bluffing you.',
  'Nothing hiding there.',
  'Your click found only decoration.',
  'Reset the eye, breathe, rescan.',
  'The twin pictures agree there.',
  'A decoy. The real one waits.',
  'Not that candle, not that rose.',
  'The frame shrugs.',
  'Wrong, but the combo can rebuild.',
  'Look where the light changes.',
];
export const RIVAL_LINES = [
  'Vera found one — her pencil never rests.',
  'Vera marks another. The race tightens.',
  'Vera is reading the room like a letter.',
  'Another for Vera. Answer her.',
  'Vera spots one in the corner you skipped.',
  'Her marker lands. Your move.',
  'Vera hums and finds another.',
  'The rival bar creeps forward.',
  'Vera does not blink. Neither should you.',
  'She found the quiet one.',
  "Vera's streak is a warning.",
  'Another pink ring. Chase her down.',
];
export const WIN_LINES = [
  'Venue cleared — the second look wins.',
  'Every secret found. The room applauds.',
  'Twelve differences, twelve confessions.',
  'You out-looked Vera and the venue both.',
  'The twin pictures finally agree: you won.',
];
let fi=0, mi=0, ri=0;
export const findLine = () => FIND_LINES[fi++ % FIND_LINES.length];
export const missLine = () => MISS_LINES[mi++ % MISS_LINES.length];
export const rivalLine = () => RIVAL_LINES[ri++ % RIVAL_LINES.length];
export const winLine = seed => WIN_LINES[Math.abs(seed) % WIN_LINES.length];
