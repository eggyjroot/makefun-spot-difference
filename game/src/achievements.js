// Achievement catalogue: 24 badges tracked across the tour, toasted in-frame when earned.
export const ACHIEVEMENTS = [
  { id:'first', name:'First Look', desc:'Find your first difference' },
  { id:'sharp', name:'Sharp Eye', desc:'Find 5 differences in one venue' },
  { id:'combo5', name:'Combo ×5', desc:'Reach a ×5 combo' },
  { id:'combo9', name:'Combo ×9', desc:'Reach the maximum combo' },
  { id:'nohint', name:'No-Hint Hero', desc:'Clear a venue without a hint' },
  { id:'beatvera', name:'Vera Beaten', desc:'Finish ahead of Vera' },
  { id:'photo', name:'Photo Finish', desc:'Clear a venue with under 10s left' },
  { id:'swift', name:'Swift Hands', desc:'Clear a venue with 60s to spare' },
  { id:'accurate', name:'Surgeon', desc:'Finish a venue at 90% accuracy' },
  { id:'streak8', name:'On Fire', desc:'Eight finds in a row' },
  { id:'daily', name:'Daily Devotee', desc:'Clear the daily challenge venue' },
  { id:'blitz', name:'Blitz Brain', desc:'Clear a Blitz 60 venue' },
  { id:'zen', name:'Zen Master', desc:'Clear a Zen venue' },
  { id:'expert', name:'Expert Eye', desc:'Clear a venue on Expert' },
  { id:'stars6', name:'Star Collector', desc:'Earn 6 campaign stars' },
  { id:'stars12', name:'Twelve Stars', desc:'Earn every campaign star' },
  { id:'tour', name:'Grand Tour', desc:'Clear all four venues' },
  { id:'comeback', name:'Comeback', desc:'Win after trailing Vera by 3' },
  { id:'magnifier', name:'Lens Lover', desc:'Find 3 differences with the magnifier' },
  { id:'perfect', name:'Flawless', desc:'Clear a venue with no wrong clicks' },
  { id:'century', name:'Century Club', desc:'Score 10,000 in one tour' },
  { id:'owl', name:'Night Owl', desc:'Play the daily venue' },
  { id:'detective', name:'Detective', desc:'Find 48 differences in total' },
  { id:'legend', name:'Second Look Legend', desc:'Beat Vera on Expert in Blitz' },
];
export class Achievements {
  constructor(onEarn){ this.earned=new Set(); this.onEarn=onEarn; }
  award(id){ if(this.earned.has(id)) return false; this.earned.add(id);
    const a=ACHIEVEMENTS.find(x=>x.id===id); if(a) this.onEarn(a); return true; }
  seed(ids){ for(const id of ids) this.earned.add(id); }
  get count(){ return this.earned.size; }
  get total(){ return ACHIEVEMENTS.length; }
}
