# Second Chair — Spot the Difference

[![make.fun](https://img.shields.io/badge/make.fun-bounty-ffd166)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Six hand-drawn venues, 72 differences: The Orchestra Pit, The Midnight
Aquarium, The Night Train, The Paper Circus, The Corner Bakery and The Glass
Greenhouse. Every scene is painted in code on canvas — original art, names and
sounds, no third-party assets.

## Play

Serve `game/` with any static server and open `index.html`, or:

```sh
node serve.ts   # http://localhost:8080
```

Click either picture to mark a difference. Combo scoring, three hints per
scene (pulsing quadrant), a magnifier lens, wrong-click time penalty, star
ratings and a six-venue campaign with shrinking clocks.

Keys: `H` hint · `M` magnifier · `P` pause · `R` retry · `N` next venue ·
`1`–`6` scene · arrow keys + `Enter` keyboard play.

## Structure

- `game/src/main.js` — engine, HUD, input, campaign
- `game/src/paint.js` — shared canvas painters
- `game/src/audio.js` — WebAudio chimes, no audio files
- `game/src/scenes/*.js` — one file per venue: differences + painter
- `main.ts` + `vendor/makefun-game.ts` — make.fun hand-in and dossier

MIT licensed.
