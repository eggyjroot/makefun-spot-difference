// Run statistics: clicks, accuracy, streaks, best combo and hint economy,
// shown live in the HUD and summarised on the results card.
export class RunStats {
  constructor(){ this.reset(); }
  reset(){ this.clicks=0; this.hits=0; this.streak=0; this.bestStreak=0;
    this.bestCombo=1; this.hintsUsed=0; this.magnifierFinds=0; this.startedAt=Date.now(); }
  hit(combo, zoomed){ this.clicks++; this.hits++; this.streak++;
    this.bestStreak=Math.max(this.bestStreak,this.streak);
    this.bestCombo=Math.max(this.bestCombo,combo); if(zoomed) this.magnifierFinds++; }
  miss(){ this.clicks++; this.streak=0; }
  hint(){ this.hintsUsed++; }
  get accuracy(){ return this.clicks ? Math.round(this.hits/this.clicks*100) : 100; }
  get elapsed(){ return Math.round((Date.now()-this.startedAt)/1000); }
  rows(found, rival, score, tells){
    return [['Found', `${found} of 12`],['Versus Vera', `${found}–${rival}`],
      ['Forger tells', `${tells ?? 0} of 3`],
      ['Accuracy', `${this.accuracy}%`],['Best combo', `×${this.bestCombo}`],
      ['Best streak', `${this.bestStreak}`],['Hints used', `${this.hintsUsed}`],
      ['Score', score.toLocaleString()]];
  }
}
