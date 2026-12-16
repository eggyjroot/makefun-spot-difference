// Scene registry: six hand-built venues, rising difficulty.
import{orchestra}from'./orchestra.js';
import{aquarium}from'./aquarium.js';
import{train}from'./train.js';
import{circus}from'./circus.js';
import{bakery}from'./bakery.js';
import{greenhouse}from'./greenhouse.js';
export const SCENES=[orchestra,aquarium,train,circus,bakery,greenhouse];
export const TOTAL_DIFFS=SCENES.reduce((n,s)=>n+s.diffs.length,0);
