# The Octagon, the Bow and the Turning Table

**An initial paper on the Dice Godz game boards, the Wheel of the Day, the physics of the rainbow, and the figure of
DJTimeKnot, as groundwork for placing Pixie Parable's maps in one sphere.**

First paper of an early phase, 2026-12-29, fourth version. Earlier versions are kept beside it (`-v1.md`, `-v2.md`, `-v3.md`). Fourth version: a second
reader recomputed section 3.6 by a different method, confirmed its tables, and found crossings and conditions it had
left out; they are added.
New here, all at the maker's word of that day: the rainbow may reshape the scheme of the boards and need not be forced
into it (section 3.6); DJTimeKnot is the Quillverse itself in person (section 3.5); and the first draft of the Wheel
of the Night (section 3.4). A second report is to follow the next update of the game.

**Machine-made at Cody Lestelle's asking. No person has read it. It is a study and a set of proposals, not lore, and
nothing in it is ruled.** The boards, the Wheel of the Day and DJTimeKnot are Cody Lestelle's own work of many years;
they are treated here as primary sources and described, not explained on his behalf. Where this paper reads meaning
into them, it says so and asks.

## Abstract

Five pictures by the game's maker (four Dice Godz boards and a Wheel of the Day) and one figure (DJTimeKnot) were
read closely, counted, and compared with the rules of the browser game Pixie Parable and with a physics paper on the
rainbow (Suzuki and Suzuki 2010). Three results stand. First, the boards and the game already share one skeleton:
eight round one, six mixing elements inside eight, and 64 as the count of what can be mixed. Second, the board of
octagons and squares is a faithful drawing of the game's rule of movement, which is the standard eight-direction
grid with no cutting of corners. Third, the rainbow can be put into the game's sphere honestly in two ways only, as
eight upright arches round the centre or as rings round the poles; a third way, proposed in this study's first draft,
was wrong and is withdrawn. The paper ends with what is not known and ten questions for the maker.

## 1. Method

Each picture was read by one reader and then, separately, by a second reader told to find what the first got wrong.
The rainbow figures were recomputed from Snell's law by two separate sums. Claims about the game were checked against
its code. The first draft and the second, with the list of what the checking overturned, are kept in this folder
(`light-wheel-and-boards-v1.md`, `-v2.md`). Counts are given so that anyone can check them against the pictures.

Limits: the pictures were read from image files, some small; no measurement was made on the originals; the maker was
not interviewed; the readers were machines.

## 2. The primary sources

**The nine-disc octagon** (Lestelle, n.d., a). Three nested octagons, two circles, and two squares turned an eighth
of a turn to each other so that they make an eight-pointed star on eight spokes. Nine flower-of-life discs, eight on
the spokes and one at the centre. Under the centre, a hexagon of six coloured triangles alternating with six black.

**Game 1: Capture the Forges** (Lestelle, n.d., b). The same octagon over a chart of galaxy clusters and voids, with
six elements (Fire, Water, Earth, Air, Chaos, Aether) and 57 named phenomena, each a mix of two to six elements.

**The board, V.X.1** (Lestelle, n.d., c). Fifty-four octagons, numbered in six columns and nine rows, with a small
square wherever four octagons meet. Forty inner squares are lettered (columns L to P, rows A to H). Ten carry the
Dice Godz mark, on rows A and H; one carries the Time Knot Games mark (B-L) and one the 7ABCs mark (G-P).

**The scoreboard, v.x.1.3** (Lestelle, n.d., d). A banded central octagon with a six-pointed star and a 0; eight
numbered points bearing telephone-key letters (clockwise from the top 9, 7, 5, 3, 8, 2, 4, 6; no 1); eight boards
standing out from the eight sides; and a table of seven forges and 57 phenomena, scored for Godz 2 to Godz 9.

**The Wheel of the Day** (Lestelle, n.d., e). Twenty-four sectors of forty minutes, lettered A to X, from 4:00 AM to
8:00 PM: sixteen hours in one turn. The other eight hours belong to a second wheel (section 3.4). Red at the top (8 AM), yellow at the right
(noon), sea green at the bottom (4 PM), blue at the left where 8 PM meets 4 AM. Each of the eight directions falls on
a seam between two letters. At the centre, four rings of a dragon biting its tail hold a dragon, the Earth, a tree on
an island and a schoolhouse, round a crossed pencil and sword.

**DJTimeKnot** (Lestelle, n.d., f). A living, wooded hill with faces, carried on many arms, at a turntable on which
lie a record, playing cards and dice. Its arms hold a mortar, a mug, a honey pot, a ringed mirror, a game controller
and a bar of chocolate. The same figure, in silhouette, is the Time Knot Games mark on the boards.

## 3. Findings

### 3.1 One skeleton

The boards and the game agree on three counts without having been made to.

- *Eight round one.* Eight discs and a ninth; eight boards and a 0; in the game, eight petals on the eight compass
  directions round the Middle of the Nexus (`public/data/petals.js`).
- *Six inside eight.* The hexagon inside the octagon; in the game, six elements that mix and two guilds (Order and
  Coin) that do not.
- *Sixty-four.* The number of ways to take two or more of six things is 15 + 20 + 15 + 6 + 1 = 57. Add the six taken
  singly and the one way of taking none and the sum is 2 to the sixth power, 64. The scoreboard reaches 64 as seven
  forges and 57 phenomena; the game reaches it as 64 wilds, one for each way of having or lacking each element
  (`public/data/league.js`). The scoreboard has the Order forge where the game has the place with no element.

### 3.2 The board draws the rule of movement

The tiling of octagons and squares is one of the eleven Archimedean (uniform) tilings of the plane, written 4.8.8 or
(4.8²) and commonly called the truncated square tiling (Grünbaum and Shephard 1987). In it an octagon meets four octagons across an edge and four
more only across a small square.

Pixie Parable moves its units on a square grid in eight directions by A* search (Hart, Nilsson and Raphael 1968),
with the usual rule that a diagonal step is allowed only when both squares beside it are open (`public/sim/path.js`).
Read each octagon as a grid square and each small square as the corner between four of them, and the two are the same
picture of where one may go: four moves across an edge, four across a corner, and the corner must be free.

They differ in one respect. On the board the small squares are places: they carry marks. In the game nothing stands
on a corner. If the squares are to hold things in the digital game (a gate between fields, a crossing), that is a new
kind of place, and a proposal, not a finding.

### 3.3 The rainbow, and two honest ways to place it

For water, the primary bow lies at 42.37° from the point opposite the light for red and 40.65° for blue; the
secondary at 50.37° for red and 53.48° for blue, wider and with its colours reversed; between them is Alexander's
dark space; the sky is brighter inside the primary and outside the secondary; the light is polarized along the arc;
and faint supernumerary bows lie just inside the primary when the drops are small and even (Suzuki and Suzuki 2010,
after Jackson 1999, Adam 2002, Nussenzveig 1977 and Boyer 1987). The geometric account of the two bows goes back to
Descartes (1637), the colours to Newton (1704), and the supernumerary bows to the wave theory of Young (1804) and
Airy (1838).

Two further facts matter for a world whose roads are made of light. A bow is centred on the point opposite the light
*as seen by its watcher*, so it is not a thing in a place. And every angle is fixed by the refractive index of the
drops: with an index of 1.333 in place of 1.331 the red primary moves from 42.37° to 42.08°.

The game's sphere has a level plane at its centre (the Lotus Core) and an axis through it (The Up and The Down).
A bow can be set in it truthfully in two ways.

- **Eight arches.** Light crossing the plane level, from the opposite petal, gives each petal an upright circle of
  42° round its own direction: an arch that crests 42° above the plane and meets the plane 42.4° of bearing to
  either side, 2.6° short of its neighbours. Eight arches stand round the centre almost foot to foot.
- **Rings round the poles.** Light along the axis gives a watcher at the centre a whole ring round the far pole: the
  primary about 48° from the plane and the secondary about 38°.

The first draft of this study proposed that the five heights of a road ("lifts") stand at 42° and 51° above the plane
"by physics". That mixed the two pictures and was wrong: an upright arch touches the 42° ring only at its crest. It
is withdrawn. So is a remark that the dark band is "eight degrees wide, one for each petal": it is 8.00° only for
the index chosen for red, and 8.81° for 1.333.

That real primary bows stand at about 42° and the maker's world has 42 roads is a coincidence of number. The paper
records it and builds nothing on it.

### 3.4 The Wheel of the Day

By the maker's word (Lestelle, personal communication, 29 December 2026), the Wheel of the Day is the game's model of
time: the timeslots A to X subdivide its time and calendar as the base model. So the wheel is a unit system, not a
decoration: a slot is forty minutes, six slots are a quarter of the wheel, and twenty-four are one turn. The game as
built does not yet use it; its matches count seconds and its League counts days and months. There is also a Wheel of the Night, unfinished, for the hours from 8 PM to 4 AM (Lestelle, personal communication,
same day). Its colours are cooler, those of the Earth's night sky under stars and moonlight alone. **Y is the fork
into slumberland and Z is slumberland.** In his first draft Y is cut into Y1 to Y4, perhaps four slices of fifteen
minutes, and Z into slices written with more and more z's (Z, Zz, Zzz and so on), about twelve sections in all where
the day wheel has twenty-four. He expects people to cut the night their own way, and notes that children sleep longer
and would not wake at slot A.

One sum for the maker, offered and not decided: four Y slices of fifteen minutes take one hour and leave seven
hours. Seven Z slices of an hour each would fill them exactly, which makes eleven sections; twelve sections would
need eight Z slices of fifty-two and a half minutes, or a different cut of Y.

So the alphabet is whole: A to X by day, Y and Z by night. How slots become days and a calendar is the maker's to
say; this paper does not guess.

Three properties of the wheel bear on the game. It is
sixteen hours wide, so it turns once for the waking day and leaves a gap. Its colours are four anchors on four
quarter points, not an even dial. And the eight directions fall between letters, so it divides cleanly into eight
wedges of three letters each *between* directions, while the game sets a guild *on* each direction. Its colours and
the guilds' colours agree on two directions of eight and are best kept as two systems: one says whose, one says when.

### 3.5 DJTimeKnot

By the maker's word (Lestelle, personal communication, 29 December 2026), the figure is **the massive celestial form
of the Quillverse in person**. The trees at its crown, its tendrils and the sacred things they hold, the mixing table,
the cards and the dice are to be taken for their feel, not measured: every instance of play, of games and of
storytelling in the Quillverse is what forms the body, or bodies, of the TimeKnot. The geometry of the world need not
follow the picture.

This settles the paper's earlier question of how a map can be "somewhere". A match, a campaign, a story told, a
tabletop game: each is a part of one living body. The sphere of places studied here is then one way of drawing that
body's inside, as an anatomy is one way of drawing a person. Two things follow for the game, as proposals:

- nothing played need be thrown away as "only a match": the record of play is what the body is made of, which is the
  purpose the Long Game screen already serves in a small way;
- the globe should be shown as something alive (it turns, it is lit from within, it grows where it is played in) and
  not as a chart.

The earlier versions of this paper read the picture from outside and guessed at it. That reading is replaced by the
maker's own.

### 3.6 The shape the rainbow makes when it is allowed to lead

The maker has said that if better physics would break the scheme of the boards, the rainbow should give the boards
their shape and not be forced into theirs. This section works out what that shape is. The arithmetic is spherical
trigonometry on the paper's angles (two circles of radius r whose centres lie s apart on a great circle cross at a
height h above it where cos h = cos r / cos (s/2)); it was done by one reader and then redone by a second with unit vectors and root-finding, who confirmed every figure
in the tables below.

**Three conditions.** The figures hold for parallel light (a source very far off, or a beam), not for a lamp
standing on the sphere at the opposite petal: for that, a watcher at the centre would see the inner bow about 85°
from the petal's direction and the whole lattice would differ. They hold for one watcher, at the Middle. And the
violet edge here uses the index 1.344, where section 3.3 quotes the paper's "blue" at 1.343.

**Level light: eight arches.** Let each petal be lit from the opposite petal across the Lotus plane. Each petal then
has an upright bow of radius 42.4° (red edge) about its own direction.

| What | Where |
|---|---|
| Crest of each arch | 42.4° above the plane on the petal's own bearing (and 42.4° below) |
| Foot of each arch | on the plane, 42.4° of bearing to either side: 2.6° short of the neighbouring petal |
| Gate at each petal | the feet of its two neighbours' arches, 5.3° apart, one on each side of its direction |
| Where neighbouring arches cross | 36.9° above and below the plane, on the bearing halfway between two petals |
| Arches two apart | never meet |

The violet edge of the same bow has radius 40.5°, so each of these is a band, red outermost: crests and feet about
1.9° deep, the crossings 2.3° deep (34.6° to 36.9°), and the gates 5.3° wide in red and 9.0° wide in violet.

**The outer bows.** Each petal's secondary bow has radius 50.4° (red, its inner edge) to 53.7° (violet).

| What | Where |
|---|---|
| Crest | 50.4° to 53.7° above the plane |
| Foot | 5.4° to 8.7° beyond the neighbouring petal's direction |
| Crossing with a neighbour's outer bow | 46.3° to 50.2° above the plane, on the bearing halfway between |
| Crossing with the outer bow two petals away | 25.6° to 33.2° above the plane, directly over the petal between them |

So over each petal's own direction stand, from the plane upward: the crossing of its two neighbours' outer bows
(about 26° to 33°), its own bright crest (40.5° to 42.4°), the dim band, and its own outer crest (50.4° to 53.7°).

**Where inner bows meet outer bows.** The first working left these out.

| What | Where |
|---|---|
| A petal's inner bow and a neighbour's outer bow | 39.3° to 41.8° above the plane, 5.7° to 12.5° of bearing from the petal: two bright patches flanking every crest, almost at its height |
| A petal's inner bow and the outer bow two petals away | 7.0° to 18.8° above the plane, 37.9° to 40.8° of bearing from the petal: low, just outside each gate |
| Anything three petals apart, or opposite | nothing meets |

On the plane, outward from a petal's direction on each side: a neighbour's inner foot (2.6° to 4.5°), a clear gap
(4.5° to 5.4°), then the outer foot of the neighbour on the other side (5.4° to 8.7°).

**Counted**, above the plane only: 72 places of light (8 + 8 + 8 + 8 + 8 + 16 + 16), which are: 8 crests, 8 crossings of inner bows, 8 outer crests, 8 crossings of neighbouring
outer bows, 8 of outer bows two apart, 16 patches where an inner bow meets a neighbour's outer bow and 16 where it
meets the outer bow two away; and on the plane 16 inner feet in 8 gates and 16 outer feet. The same again below. This lattice
does not have five evenly spaced lifts and does not count to 42. It is a different shape from the present globe, and
whether the 42 roads are re-read through it or stand beside it is the maker's to rule.

**Light along the axis: rings.** Light from The Up gives a watcher at the Middle whole rings round The Down, and the
other way about: the bright ring 47.6° to 49.5° from the plane, the faint ring 36.3° to 39.6° (the faint one is nearer the plane), the
dim band between them. Light from The Up puts both rings in the lower half. Two meetings with the arches: the bright
ring runs inside every petal's dim band on the petal's own bearing, and the faint ring overlaps the crossings of the
inner bows on the halfway bearings.

**Each light may bend by its own measure.** The radius of a bow depends only on the refractive index of the drops:

| Index | Inner bow | Outer bow |
|---|---|---|
| 1.31 | 45.5° | 44.7° |
| 1.333 (water) | 42.1° | 50.9° |
| 1.40 | 33.2° | 67.0° |
| 1.50 (about that of glass) | 22.8° | 86.9° |

A denser medium makes a smaller, tighter inner bow and throws the outer bow far out. Three thresholds: the two bows
meet and the dim band closes at an index of 1.312 (at 1.31 they already overlap); the inner feet reach the
neighbouring petal and the gates close at 1.3135; and the outer bow passes a right angle at 1.518, so at 1.50 it is
nearly a great circle. (1.31 is close to the index of ice, but ice crystals are not spheres and make halos, not bows;
it is only a number here.) Eight guilds with eight indices would have eight arches of different sizes by one
law. That would break the board's eightfold sameness on purpose. It is offered as a lever, not a recommendation.

**What the rainbow does not touch.** The flat board of octagons and squares is the plane itself, and the optics say
nothing against it. What would change is the vertical scheme: the lifts, the count of roads, and the eleven layers
that the present globe takes from the icosphere.

## 4. What follows for the game (proposals)

1. Draw the **eight arches** of light, with their crossings and gates (section 3.6), on the globe as a view to turn
   and look at, before anything is ruled or moved.
2. Draw **rainbow roads by the paper**: red outermost, a hard outer edge and a soft inner one, a fainter and wider
   reversed band outside, a dim gap between, faint fringes inside, and the bend of each guild's light set by an index
   of its own.
3. Give every map an **address** (bearing, band, depth) set down in one table by the maker's word, not derived by a
   rule. A rule tried in the first draft emptied four directions and inverted the maker's own example.
4. Use the **board as the middle scale**: nine rows outward and six across for each petal, between the sphere and a
   single battlefield.
5. Use the **golden angle** only to scatter things evenly without rows (Vogel 1979), never for the roads.

Found on the way: the game already gives every one of its 107 League places a map, by a formula that since version
0.5 uses only three of the 21 maps. It is reported, not yet mended.

## 5. Not known

Which map lies under which; whether "below" is toward The Down or toward the centre; which two of a road's five
lifts are the diagonals; whether Godz 2 to 9 are the eight dice; whether one octagon is one battlefield; whether a
map's own heights may be tied to its place in the world; how the Wheel of the Night divides its hours; and whether the
sphere is eight meridians by five lifts or a true icosphere, which is the older open question behind all of them.

## References

Adam, J. A. (2002). The mathematical physics of rainbows and glories. *Physics Reports*, 356, 229-365.

Airy, G. B. (1838). On the intensity of light in the neighbourhood of a caustic. *Transactions of the Cambridge
Philosophical Society*, 6, 379-402. (Read 1836.)

Boyer, C. B. (1987). *The Rainbow: From Myth to Mathematics*. Princeton University Press. (First published 1959, New
York: Thomas Yoseloff.)

Descartes, R. (1637). *Les Météores*, Discours VIII, "De l'arc-en-ciel". In *Discours de la méthode ... plus la
Dioptrique, les Météores et la Géométrie*. Leiden: Jan Maire.

Grünbaum, B., and Shephard, G. C. (1987). *Tilings and Patterns*. W. H. Freeman.

Hart, P. E., Nilsson, N. J., and Raphael, B. (1968). A formal basis for the heuristic determination of minimum cost
paths. *IEEE Transactions on Systems Science and Cybernetics*, 4(2), 100-107.

Jackson, J. D. (1999). From Alexander of Aphrodisias to Young and Airy. *Physics Reports*, 320, 27-36.

Lestelle, C. (n.d., a). Nine-disc octagon board [game board image]. Time Knot Games. Maker's own archive.

Lestelle, C. (n.d., b). Dice Godz, Game 1: Capture the Forges [game board image]. Time Knot Games.

Lestelle, C. (n.d., c). Dice Godz board V.X.1 [game board image]. Time Knot Games.

Lestelle, C. (n.d., d). Dice Godz scoreboard v.x.1.3 [game board image]. Time Knot Games.

Lestelle, C. (n.d., e). Wheel of the Day [diagram]. Maker's own archive.

Lestelle, C. (n.d., f). DJTimeKnot [illustration]. Time Knot Games.

Lestelle, C. (2026). Personal communications to the studio, 29 December 2026 (the Wheel of the Day as the model of
time; the Wheel of the Night; DJTimeKnot as the Quillverse in person; leave for the rainbow to reshape the boards).

Newton, I. (1704). *Opticks*. London.

Nussenzveig, H. M. (1977). The theory of the rainbow. *Scientific American*, 236(4), 116-127.

Pixie Parable: Rise of the Cryptofae (2026). Source code, version 0.9.5: `public/data/petals.js`, `league.js`,
`posts.js`, `maps.js`; `public/sim/path.js`; `public/globe.js`. Repository m4dpr0f/pixie-parable-rts.

Suzuki, M., and Suzuki, I. S. (2010). *Physics of rainbow*. Lecture note, Department of Physics, State University of
New York at Binghamton, 22 July 2010.

Vogel, H. (1979). A better way to construct the sunflower head. *Mathematical Biosciences*, 44, 179-189.

Young, T. (1804). The Bakerian Lecture: Experiments and calculations relative to physical optics. *Philosophical
Transactions of the Royal Society of London*, 94, 1-16. (Read 24 November 1803.)

---

*Lines meant only for the studio are left out of this copy.*
