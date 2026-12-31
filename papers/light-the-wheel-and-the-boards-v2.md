# Light, the Wheel and the Boards (second draft)

A study for placing the game's maps in one sphere, and for drawing rainbow roads by the physics of real rainbows.

**Machine-made on 2026-12-29 at Cody's asking. No person has read it. It is a proposal, not lore: nothing here is
ruled, and nothing here is built.** The first draft is kept as `light-wheel-and-boards-v1.md`. Four independent
checkers read that draft against the pictures, the paper and the code; section 8 lists what they overturned.

Sources: Suzuki and Suzuki, "Physics of rainbow" (SUNY Binghamton, 2010); Cody's Wheel of the Day; four Dice Godz
board pictures; the DJTimeKnot picture; and in this repository `public/data/petals.js`, `league.js`, `posts.js`,
`maps.js`, `public/globe.js`, `public/explore/sky.js`, `public/sim/path.js`, `studies/eleven-layers-of-the-globe.md`.

## 1. The rainbow, in plain numbers

Angles are measured from the point opposite the light, for a watcher with the light behind.

| | Red (n 1.331) | Blue (n 1.343) | Violet (n 1.344) |
|---|---|---|---|
| Primary bow (one reflection inside the drop) | 42.37° | 40.65° | 40.51° |
| Secondary bow (two reflections) | 50.37° | 53.48° | 53.73° |

The red and blue figures are the paper's. The violet column is my own sum from the paper's formulas; a checker's
separate sum agreed.

**From the paper:**

- The primary is narrow (about 1.7° red to blue) with red outermost. Its middle is about 41.5°.
- The secondary is about twice as broad (about 3.1°), with the colours reversed. Its middle is about 52°.
- Between them is Alexander's dark space: a band of little light, darker than its neighbours, not black.
- The sky is brighter inside the primary and brighter again outside the secondary.
- A bow forms because many rays leave the drop in nearly one direction. So each bow has one hard edge (on the side of
  the dark band) and fades slowly on its other side.
- Faint extra bows, green and purple, lie just inside the primary. They are one bow's light interfering with itself.
  They show only when the drops are small and all one size, and the smaller the drop the wider apart they are. The
  secondary has its own, outside it, very rarely seen.
- The light is polarized along the arc: 94 parts in a hundred for the primary, 90 for the secondary.

**True, but not from the paper** (ordinary optics):

- A bow belongs to its watcher: its centre is the point opposite the light as seen from where the watcher stands.
- A bow is a whole circle of fixed size. Height does not enlarge it; it only uncovers more of the lower arc, and only
  if there are lit drops below the watcher.
- The top of a bow stands at 42° less the height of the light. Once the light is higher than 42°, the primary is
  wholly below level ground.
- A bow made by light at the horizon is mostly red.
- **Every angle above is set by what the drops are made of.** With n = 1.333 the primary is at 42.08° and the
  secondary at 50.89°. A different medium gives a different bow. For a world whose roads are made of light, that is a
  real lever: each petal's light could bend by its own measure.

**Withdrawn from the first draft:** that the dark band is "eight degrees, one for each petal". It is 8.00° only for
the red index the paper chose, and 8.81° for n = 1.333. It is a coincidence of one number.

## 2. What each picture holds

### The Wheel of the Day (Cody's design)

- 24 sectors of 40 minutes, lettered A (4:00 AM) to X (ends 8:00 PM), clockwise. Sixteen hours in one turn; the hours
  from 8:00 PM to 4:00 AM are not on it.
- Four quarter points: 8:00 AM at the top, noon at the right, 4:00 PM at the bottom, and 8:00 PM meeting 4:00 AM at
  the left. The gap of the unlit hours opens at the left.
- **Every one of the eight directions falls on a seam between two letters**, never on a letter: F|G, I|J, L|M, O|P,
  R|S, U|V, X|A, C|D. So the wheel divides cleanly into eight wedges BETWEEN the directions (three letters each:
  A-C, D-F, G-I, J-L, M-O, P-R, S-U, V-X). The game puts a guild ON each direction, so a guild's petal would hold
  two whole letters and two halves.
- Colour is four anchors on the quarter points: red at the top, yellow at the right, sea green at the bottom, blue at
  the left, with magenta near 6 AM and clear cyan about 5 to 6 PM. It goes once round the hue circle, not at an even
  pace. The fields are pale tints; the strong colour is in the rim and the dividing lines.
- The wheel carries no compass mark. Calling its top "north" is an assumption.
- At the centre, on a blue disc: four rings, each a dragon biting its tail, holding a dragon (upper left), the Earth
  (upper right), a tree on an island (lower left) and a schoolhouse (lower right). A pencil stands upright and a sword
  lies level between them, with a star, a twenty-sided die, a turtle and a game controller in the corners. The pencil
  and sword are the wheel's two axes; the four rings lie in the diagonal quarters.

### The nine-disc octagon

- Three nested octagons; two circles; two squares turned an eighth of a turn to each other, making an eight-pointed
  star whose points lie on eight spokes.
- Nine flower-of-life discs: eight on the spokes, one at the centre.
- Under the centre disc a hexagon of six coloured triangles (red, blue, purple, brown, yellow, white) alternating
  with six black ones.

### Game 1: Capture the Forges

- The same octagon over a map of galaxy clusters and voids.
- Six elements (Fire, Water, Earth, Air, Chaos, Aether) and 57 phenomena, each a mix of two to six of them:
  15 + 20 + 15 + 6 + 1 = 57. These names are already the game's beacons (`public/data/phenomena.js`).

### The board of octagons and squares (V.X.1)

- Octagons numbered in 6 columns and 9 rows (54). Small squares where four octagons meet, lettered in columns L to P
  and rows A to H (40). Two ways of naming, then: a number for a field, a letter for a site between fields.
- Half-squares stand along the rim, and the four corner octagons are cut.
- Ten Dice Godz marks stand on the squares of rows A and H. The Time Knot Games mark stands on square B-L and the
  7ABCs mark on G-P. The other 28 lettered squares are plain.
- The side strip gives each of the 57 a number, its element signs and a small picture; no names.

### The scoreboard (v.x.1.3)

- A central octagon of about five alternating bands round a six-pointed star of six colours, with a 0 at the centre.
- Eight numbered points with telephone-key letters, clockwise from the top: 9, 7, 5, 3, 8, 2, 4, 6. Odd numbers run
  down the right side and even numbers up the left. There is no 1.
- Eight boards stand out from the eight sides. Each appears to have its row 1 toward the centre and row 9 outermost.
- The score table has seven forges (Fire, Earth, Air, Chaos, Aether, Water, Order), the 57 phenomena and a total: 64
  scoring rows, with columns Godz 2 to Godz 9.
- The six colours are the same set as on the nine-disc octagon but in a different order, and the lists of elements
  are in different orders on different pictures. A data file made from them must choose one order.

### DJTimeKnot

- A living wooded hill with faces, on many tentacles, at a turntable with a record, cards and dice. It is the Time
  Knot Games mark: the same figure stands on square B-L of the board.

## 3. Where the pictures and the game already agree

1. **Eight round one**: eight discs and a ninth; eight boards and a 0; eight petals and the Middle of the Nexus.
2. **Six inside eight**: the hexagon inside the octagon is the six mixing elements inside the eight guilds. The game's
   64 wilds are the 64 ways of having or lacking each of the six (`league.js`), and Order and Coin do not mix.
3. **64 two ways**: 7 forges + 57 phenomena on the scoreboard; 6 single elements + 57 mixes + 1 with none in the game.
4. **The board draws the game's movement rule.** The RTS moves on squares in eight directions, and a diagonal step
   needs both squares beside it open (`sim/path.js`). On the board an octagon touches four others edge to edge and
   four more only across a small square. As a picture of how one may move, they are the same. They are not the same
   in one respect: in the RTS nothing can stand on a corner, while the board's small squares hold marks.
5. **Typing**: the scoreboard's points are telephone keys. The game is cast by typing.

## 4. Where they do not agree

- **Colour.** Taking the wheel's top as north, two of eight directions roughly match the guilds (west is blue-violet
  and Ether; north-west is purple and Chaos). The other six do not. They are two systems: guild colour says whose,
  wheel colour says when.
- **The telephone keys and the dice.** No rule was found that turns Godz 2 to 9 into the eight dice.
- **The globe's present heights** (0°, 27°, 54°) are close to the corner latitudes of a once-divided icosphere
  (the eleven-layers paper says so). They are not arbitrary, and any change to them moves away from that.
- **What the code already does with maps and places**, found while checking:
  - Every League place already has a map: `posts.js groundOf` picks one by `(place x 7 + 3) mod the number of maps`.
    **With 21 maps this is broken**: 7 divides 21, so all 107 places use only three maps (Stonebloom Garden, Four
    Winds Green, The High Table). It worked with 16 maps and broke at version 0.5 when the count reached 21.
  - A wild's place on the globe follows its guild's turn on the wheel (`posts.js kindOf`), not its elements: the pure
    Fire wild stands beside Air's road. That guild also decides which post kind the wild lends, so it cannot be moved
    without care.
  - The eleven-layers paper and `CLAUDE.md` both say a match's elevations are local ground and name no layer of the
    world. Tying a map's height to its band would reverse that. It is Cody's to reverse.

## 5. Two honest ways to put a rainbow in the sphere

The first draft said the five lifts could stand at 42° and 51° above the Lotus plane "by physics", lit level from
the opposite petal. **That was wrong.** A bow lit level across the plane is an upright circle round a point ON the
plane. It touches the 42° ring only at its crest. A ring of latitude is a circle round the pole, a different circle.

There are two true pictures. They can both be used.

**A. Eight arches (light level, from the opposite petal).** Each petal's bow is an upright circle of 42° round its own
direction. It rises to 42° above the plane at its crest, dips 42° below, and meets the plane 42.4° of bearing to
either side, 2.6° short of its neighbours at 45°. Eight such arches stand round the Core, almost foot to foot, each
with a fainter, wider, reversed arch outside it and a dim band between. Seen from the Middle the Lotus has eight
petals of light. Lit level, they would truthfully be mostly red.

**B. Rings round the poles (light along the axis).** Light from The Up makes, for a watcher at the Middle, a bow that
is a whole ring round The Down: the primary 42° from the pole (48° below the plane) and the secondary about 52° from
the pole (38° below). Light from The Down gives the same above. These are real rings of latitude.

| | Primary ring | Dim band | Secondary ring |
|---|---|---|---|
| Height above or below the plane | about 48° | 40° to 48° | about 38° |

So if a road's lifts are to stand on the rainbow, picture B is the one that gives rings, and the honest heights are
about 38° and 48°, not 42° and 51°. Either way, the eleven bands would no longer be evenly spaced, the wild band at
40.5° would fall inside the dim band, and the drawing would move away from the icosphere's own latitudes. And either
way these are heights **named after** the bow as seen from the Middle. A watcher elsewhere sees their own bow
somewhere else.

My recommendation: leave the globe's heights where they are (they follow the icosphere), and use picture A as art:
eight arches of light round the Core. It adds something true and beautiful and moves nothing.

## 6. Proposals

**P1. Eight arches round the Core** (art only): picture A above, drawn on the globe and at the gate of a map.

**P2. An address for every place**: a bearing, a band and a depth from the centre. The board gives a ready scale for
depth: nine rows of octagons outward from the Core, six across.

**P3. A place for every map, set down as a table, not derived by a rule.** The first draft's rule (bearing from the
country's element, band from its height) fails against the real 21 maps: it leaves Fire, Chaos, Order and Coin with
no map, crowds Earth with five to seven, and puts The Long Stair above Broken Crown, the reverse of Cody's example.
So: Cody names the pairs he knows, and the rest are laid out by hand in one data file so that every direction has
maps, small maps lie near the Core and large ones on the shell. 21 maps cannot fill 107 places; most places would
share, as they do now.

**P4. Mend `groundOf`** so the 107 places use all the maps. This changes which ground each post is fought on. The
address table of P3 can replace the formula outright.

**P5. The board as the middle scale**: one octagon of a petal's board as one battlefield; the lettered squares as
sites between battlefields (a gate, a crossing). In the RTS this would be a new kind of place, not something the
grid has today.

**P6. The golden angle, for scattering only**: stars, sites on a made map, and other things that should be spread
evenly with no rows. Not for the roads, and not for the 64 wilds unless their post kinds are kept as they are.

**P7. Rainbow roads drawn by the paper** (page-side art, no rule):
- red outermost; a hard outer edge and a soft inner one;
- a second band outside, about twice as wide, fainter, reversed, with its hard edge inward;
- a dim gap between, and the ground a little brighter inside the first and outside the second;
- faint green and purple fringes inside the first band, wider apart when "finer";
- the bend of each petal's light set by its own index, so guilds' roads differ by a law, not by taste.
Which way a shimmer for the polarization should run depends on whether a road is the bow's arc or a line outward;
that is not settled, so it is left out.

**P8. The Wheel of the Day as a clock of light** (looks only): tint the globe and menus by the player's own hour,
using the wheel's four anchors, with the unlit hours as night. The first draft also had roads stand tallest "at dawn
and dusk at the wheel's left edge"; the wheel is a schedule of clock times, not a dial of the sun's height, so that
is withdrawn.

**P9. Seeing the place below**: where a map shows the starry floor, draw there a dim, slowly drifting picture of the
map below it in the address table. Needs P3.

## 7. Questions for Cody

- **L1.** Which map lies under which? Name any pairs you know (Broken Crown over The Long Stair?).
- **L2.** Is "below" toward The Down (same bearing, one band lower) or toward the Lotus Core (inward)?
- **L3.** Of the five lifts, the code calls them level, up, down, climbing, descending. Which pair is your
  "diagonal up, diagonal down", and which is the steeper?
- **L4.** Should the globe keep its present heights (near the icosphere's), or move to the rainbow's rings (about
  38° and 48°)? This is part of the open question R3 (eight meridians by five lifts, or a true icosphere).
- **L5.** Do Godz 2 to 9 stand for the eight petals, and which number is which die?
- **L6.** Is one octagon of a petal's board one battlefield? Is row 1 the end nearest the Core?
- **L7.** May a map's elevations be tied to its place in the world? Until now they have been local ground only.
- **L8.** May the posts' grounds be changed so all 21 maps are used (P4)?
- **L9.** Does the wheel's unlit gap, opening at the left, mean something in the world?
- **L10.** On the Wheel of the Day there is a small green mark with a red outline at the left edge of the centre
  disc, beside W. Is it meant?

## 8. What the checkers overturned in the first draft

- The lifts at 42° and 51° "by physics" (wrong geometry; see section 5).
- "Eight dark degrees, one for each petal" (a coincidence of one index).
- That magenta stands for two bows overlapping (the two bows never overlap; the purple fringes are one bow).
- "The 21 maps have no place today" (every place already has a map, through a formula that is now broken).
- The rule for placing maps by element and height (empties four directions; inverts Cody's own example).
- "Changes only `stand()` in `globe.js`" (the heights are also restated in `public/explore/sky.js`, `explore.js`,
  `test/explore.mjs`, the eleven-layers paper and the wiki's Atlas).
- Several counts and positions on the pictures (the squares' turn, the marks on B-L and G-P, the strip without
  names, the total row, the colour of 4 PM).
- That height shows "more of the circle" without the condition that lit drops lie below the watcher.

## 9. Order of building, once the questions are answered

1. The address table (P3) and the mended grounds (P4): one data file read by the globe, the League and the chooser.
2. The globe opened: a cut-away with the Core plane, the 42 roads, the eight arches (P1) and each map at its place.
3. Each map's place shown in the map chooser, and choosing a map on the globe.
4. The floor that shows the place below (P9).
5. Rainbow roads by the paper (P7), then the wheel's light (P8).
6. Terraforming, as its own opt-in rule.
