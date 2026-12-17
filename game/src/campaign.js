// Campaign progression: stars per venue, tour completion and the daily venue.
export class Campaign {
  constructor(venueCount){ this.stars=Array(venueCount).fill(0); this.cleared=Array(venueCount).fill(false); }
  record(idx, stars){ this.cleared[idx]=true; this.stars[idx]=Math.max(this.stars[idx],stars); }
  get totalStars(){ return this.stars.reduce((a,b)=>a+b,0); }
  get maxStars(){ return this.stars.length*3; }
  get clearedCount(){ return this.cleared.filter(Boolean).length; }
  get tourComplete(){ return this.clearedCount===this.stars.length; }
  label(){ return `★ ${this.totalStars}/${this.maxStars} · ${this.clearedCount}/${this.stars.length} CASES`; }
}
export function dailyVenueIndex(date, venueCount){
  const seed=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/864e5);
  return ((seed%venueCount)+venueCount)%venueCount;
}
export const DAILY_MODIFIERS=['2× SCORE','Vera starts fast','Golden hints','Combo fever','Calm clock','Expert light','Streak Sunday'];
export function dailyModifier(date){ return DAILY_MODIFIERS[date.getDay()%DAILY_MODIFIERS.length]; }
