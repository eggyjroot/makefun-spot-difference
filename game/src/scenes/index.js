// Venue registry: four photoreal venues, twelve base differences each.
// The casebook (../casebook.js) expands each venue into three cases,
// so the tour holds 12 cases and 144 playable differences in total.
import { WEDDING } from './wedding.js';
import { AVIARY } from './aviary.js';
import { KITCHEN } from './kitchen.js';
import { CIRCUS } from './circus.js';

export const SCENES = [WEDDING, AVIARY, KITCHEN, CIRCUS];
export const VENUE_COUNT = SCENES.length;
export const DIFFS_PER_CASE = 12;
export const CASES_PER_VENUE = 3;
export const TOTAL_CASES = VENUE_COUNT * CASES_PER_VENUE;      // 12
export const TOTAL_DIFFS = TOTAL_CASES * DIFFS_PER_CASE;       // 144
