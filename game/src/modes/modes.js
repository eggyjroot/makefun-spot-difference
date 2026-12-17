// Play modes: each mode re-tunes the clock, the rival and the scoring table.
// Campaign is the four-venue tour; Blitz is a 60-second sprint against Vera;
// Zen removes the clock for a calm hunt; Daily doubles the venue of the day.
export const MODES = [
  { id:'campaign', name:'CAMPAIGN', icon:'◆', timeScale:1, rivalScale:1, scoreScale:1,
    blurb:'Four-venue tour · beat Vera · earn 12 stars' },
  { id:'blitz', name:'BLITZ 60', icon:'⚡', timeScale:0.4, rivalScale:0.72, scoreScale:1.5,
    blurb:'Sixty-second sprint · Vera hunts faster · 1.5× score' },
  { id:'zen', name:'ZEN', icon:'☾', timeScale:99, rivalScale:99, scoreScale:0.6,
    blurb:'No clock, no rival · a calm, careful hunt' },
  { id:'daily', name:'DAILY', icon:'★', timeScale:1, rivalScale:0.9, scoreScale:2,
    blurb:'Venue of the day · double score · one proud run' },
];
export const modeById = id => MODES.find(m => m.id === id) || MODES[0];
export function modeClock(mode, venueSeconds) {
  if (mode.id === 'blitz') return 60;
  if (mode.id === 'zen') return 599;
  return Math.round(venueSeconds * mode.timeScale);
}
export function modeRivalPace(mode, baseSeconds) {
  if (mode.id === 'zen') return 9999;
  return baseSeconds * mode.rivalScale;
}
export function modeScore(mode, points) { return Math.round(points * mode.scoreScale); }
