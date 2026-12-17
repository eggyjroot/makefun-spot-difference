// Difficulty tiers. Expert shrinks the click radius, speeds Vera up,
// cuts hints to two and pays double; Relaxed widens the radius and slows her.
export const TIERS = [
  { id:'relaxed', name:'RELAXED', radius:9.5, rivalScale:1.35, hints:4, scoreScale:0.8, penalty:3 },
  { id:'classic', name:'CLASSIC', radius:7.5, rivalScale:1, hints:3, scoreScale:1, penalty:5 },
  { id:'expert', name:'EXPERT', radius:5.2, rivalScale:0.68, hints:2, scoreScale:2, penalty:8 },
];
export const tierById = id => TIERS.find(t => t.id === id) || TIERS[1];
export function tierScore(tier, points) { return Math.round(points * tier.scoreScale); }
