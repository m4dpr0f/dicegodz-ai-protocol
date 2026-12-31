# Sources — Earth (Warden Brannoch Loam, d6)

Dated 2026-12-09. What in Earth's files is Cody's, and what is the studio's draft.

## Cody's, taken as given (CONTRACT.md §2.4, `public/data/petals.js`)

- The compass of the eight petals: d20 N, d100 NE, d8 E, d2 SE, d4 S, d6 SW, d12 W, d10 NW.
  `sim/map.js` reads it from `PETALS[petal].dir`; it holds no copy of its own and maps nothing else to it.
- The lotus with a centre that the Rainbow Roads grow toward; the three lights and where they are
  gathered (seed groves, Garu nests, meteorites); Forge nodes where Cryptofae are bound.
  Names and amounts are from the starter table in `public/data/neutral.js` (Vargas and Teller), unchanged.

## Studio's draft (mine; not canon until Cody says so)

- **"The Earth gate"** as the name of the centre point (`map.gate`), and the terrain name "Gate Stones".
  The brief to this seat called it the gate; nothing in Cody's documents was checked for the name.
- **Terrain names**: Meadow, Deep Wood, Deep Water, Standing Stone, Mist, Flower Meadow, Shallows.
- **Kinds of country** (`KINDS` in `sim/map.js`): Lotus Meadow, Deep Wood, Petal Isles, Stone Garden, Mist Moor, Open Field.
- **Skirmish map names and blurbs** (`public/data/maps.js`): First Petals, Lotus Meadow, Lantern Isles,
  Stonebloom Garden, Mistmoor Crossing, Deepwood Ring, Wide Sky Field, Two Lamps. All invented here;
  none is a real place, and none is taken from a published game.
- **The layout of a map**: eight arms, a ring at the starts and one near the gate, a meteor in each gap
  between arms, Forge nodes alternating near and far, four small meteors by the gate. A design choice
  for fairness, not lore.
- **The rule that a building may not seal off walkable ground** (`whyNot` → `'seals'`), and that the
  gate stones cannot be built on. Design choices.

## Nothing copied

No map, terrain set, name or layout comes from any published game. Pathfinding is the textbook A* and
string-pulling, written here from scratch. No files were copied into the project by this seat.

## Second wave, 2026-12-09 (added; the text above is unchanged)

- **Beacons** are from MCTopia 0.9.0 by way of CONTRACT.md §10.1 (Vargas): lights that belong to nobody, tended and
  never taken. The table entry is §10.1's. **Where they stand is the studio's draft:** one beyond each arm's start,
  toward the rim, the same for all eight arms. The description line shown to players is mine.
- **Room between starts** (two neighbouring petals do not begin side by side; the first seat keeps its arm, the later
  one takes the nearest arm that is at least 24 tiles off) is the studio's draft, made after Pip's audit. Cody's compass
  is not changed: a petal's direction is still read from `PETALS[petal].dir`, and a moved seat's start says which arm
  it is really on.
- **Starts 10, 14 and 19 tiles from the edge** (were 8, 11, 15) and the nest moved to the gate side: layout only.
