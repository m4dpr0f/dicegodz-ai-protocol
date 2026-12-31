# Eleven Layers: how the globe's 107 points stack from The Down to The Up

A working paper for Pixie Parable. Written 2026-12-29 by the machine at Cody Lestelle's asking. Every number was computed from the game's own code or by a short script, and is given so it can be checked. It is not lore and not canon; where it reads the geometry one way, that reading is the studio's until Cody rules.

## 1. The question

Cody asked how many levels of ground a match map may have, "up to the total possible number for the total number of layers of the core Quillverse icosphere at an elemental level according to our core geometry of the 8 petals and rainbow roads", and then asked for the mathematics of it "with our whole icosphere from bottom to top and ALL the points indicated in our globe".

Asked to choose between three honest counts (7, 9 or 11), **Cody ruled: 11.** This paper sets out what each count is, why eleven is the count of the globe as the game draws it, and what remains unruled.

## 2. What the game holds today

The League (public/data/league.js) has 107 places:

- **43 Nexus spaces.** Cody's ruling of 2026-12-21: "the middle, the up and the down, and eight directions by five". That is 1 + 2 + 8 x 5 = 43.
- **64 wilds**, one for each of the 64 art biomes (the six-element masks, 2 to the power 6).

The eight directions are the compass of the eight petals, each with its die: West d12 Ether, Northwest d10 Chaos, North d20 Water, Northeast d100 Order, East d8 Air, Southeast d2 Coin, South d4 Fire, Southwest d6 Earth.

Each direction's road has five **lifts**: level, up, down, climbing, descending.

## 3. Where the globe puts them

The globe (public/globe.js, the function `stand`) places every one of the 107 by two numbers: a compass bearing and a latitude.

- The Middle of the Nexus is at the centre of the sphere.
- The Up is at the north pole, The Down at the south pole.
- A road space stands at its direction's bearing (North 0, Northeast 45, and so on round) and at the latitude of its lift: level 0, up +27, down -27, climbing +54, descending -54 degrees.
- A wild stands near its guild's bearing (13 degrees to one side or the other) at one of four latitudes: +13.5, -13.5, +40.5, -40.5 degrees. Each guild has eight wilds, two at each of the four.

Read from the bottom to the top, that is eleven bands on the surface:

| Layer | Latitude | What stands there | Points |
|---|---|---|---|
| 11 | +90 | The Up | 1 |
| 10 | +54 | the eight roads, climbing | 8 |
| 9 | +40.5 | wilds | 16 |
| 8 | +27 | the eight roads, up | 8 |
| 7 | +13.5 | wilds | 16 |
| 6 | 0 | the eight roads, level (the eight homeworlds) | 8 |
| 5 | -13.5 | wilds | 16 |
| 4 | -27 | the eight roads, down | 8 |
| 3 | -40.5 | wilds | 16 |
| 2 | -54 | the eight roads, descending | 8 |
| 1 | -90 | The Down | 1 |
| | centre | The Middle of the Nexus | 1 |

The sums:

- Nexus points on the surface: 1 + 8 + 8 + 8 + 8 + 8 + 1 = **42**. With the Middle, **43**.
- Wilds: 4 bands x 16 = **64**.
- All together: 43 + 64 = **107**.

The bands are evenly spaced: every band is 13.5 degrees from the next, from -54 to +54, and the poles sit 36 degrees beyond. The wild bands lie exactly half way between the road rings.

So there are three honest ways to count layers:

- **Seven**: the Nexus layers alone (The Down, descending, down, level, up, climbing, The Up).
- **Eleven**: those seven and the four wild bands between them. Every point on the globe's surface is on one of the eleven.
- **Nine**: the count a true icosphere gives, set out next.

## 4. A true icosphere

"Icosphere" has an exact meaning: an icosahedron whose every edge is halved and whose new points are pushed out to the sphere. A script (run for this paper) builds it and counts.

- Corners: 12 of the icosahedron and 30 edge midpoints: **42**.
- Edges: **120**. Faces: **80**. (Euler's check: 42 - 120 + 80 = 2.)
- 12 corners have five neighbours; 30 have six.

Stood on one corner, with that corner as the pole, its 42 corners fall at these latitudes:

| Latitude | Corners |
|---|---|
| +90.0 | 1 |
| +58.3 | 5 |
| +31.7 | 5 |
| +26.6 | 5 |
| 0.0 | 10 |
| -26.6 | 5 |
| -31.7 | 5 |
| -58.3 | 5 |
| -90.0 | 1 |

That is **nine** bands. Two of them, at 26.6 and 31.7 degrees, are only five degrees apart; taken as one ring of ten, the sphere has seven: 1, 5, 10, 10, 10, 5, 1.

## 5. Where the two agree and where they do not

They agree on three things:

- **42 points on the surface and one at the centre.** The game's 43 and the icosphere's 42 corners plus a centre are the same count.
- **Seven layers**, if the icosphere's two close bands are read as one.
- **The heights are near each other.** The game's road rings stand at 27 and 54 degrees; the icosphere's at 26.6 to 31.7 and at 58.3.

They do not agree on one thing, and it matters:

- **The rings.** The game's rings are eights, because there are eight petals. An icosphere's rings are fives and tens, because an icosahedron has five-fold symmetry. No way of standing a 42-corner icosphere gives eight equal directions. The game's globe is therefore a sphere of eight meridians by eleven parallels, drawn to carry the eight petals; it is not, point for point, an icosphere.

This is the open ruling marked R3 in the plan (council/PLAN-one-ledger.md): whether the world is "eight roads by five lifts", as the code has it, or a true icosphere read some other way (for example five winds, each holding all eight petals). The globe's own code says so at its head: the layout is a drawing, and when the sphere is ruled only that one function changes.

One more fit worth knowing: an icosphere's 80 faces could hold the 64 wilds with 16 to spare. The game does not place them that way today.

## 6. What eleven means for a match map

Cody's ruling makes eleven the most elevations a match map may be asked to have. The chooser offers 1, 3, 5, 7, 9 and 11:

- **1** is flat ground, the game as it always was, and the default.
- **3** is low, mid and top, as the three terraces maps already are.
- **5** is the five lifts of a road.
- **7** is the seven layers of the Nexus.
- **9** is the count of a true icosphere's bands.
- **11** is every band of the globe.

Three cautions, so that the number is not taken for more than it is:

- **A match map's elevations are local ground**: hills, hollows, cliffs and ramps. A map is not a slice through the globe, and a layer of a map is not named for a layer of the world.
- **The servers set no limit.** Every device makes the map from the same seed and the same chosen number; the table only carries orders. What limits the count is room: a small map cannot hold eleven layers and still leave armies ground to walk on. The build is asked to measure what each size can carry, to lay the most it can, and to say so when asked for more.
- **Nothing ties a match to its place on the globe yet.** A match fought for a "climbing" space does not begin on high ground. That could be designed; it is not.

## 7. On flat, sphere and valley

Some people hold the Earth to be flat, most hold it to be a sphere, and some old teachings speak of a valley within greater spheres.

This paper is about the game's world, which is whatever Cody rules it to be, and the game takes no side in it. About the Earth we stand on, the measurements people can make for themselves (the length of shadows at noon in two towns, how much of a ship or a far shore is hidden, the height of the Pole Star, the hours of daylight through the year, the time a pendulum takes) agree with a globe of about 6,371 kilometres' radius and do not agree with a flat ground under a near sun. The exploration tools added to the site with this paper are built so that anyone can put in their own measurements and see what each picture predicts.

A traditional cosmology that speaks of the ground as a plane or a valley within greater spheres is describing the world for other purposes than surveying, and can be read with respect without being used as a map.

## 8. What is still Cody's to rule

- **R3, the sphere's symmetry.** Eight meridians by eleven parallels (as drawn), or a true icosphere of fives. Until ruled, the globe stays a drawing.
- **Whether the wild bands are layers of the world** in the story, or only of the picture. The ruling of eleven settles the map chooser; it need not settle the story.
- **Whether a place's layer should shape the ground of a match fought there.**

## 9. How to check every number here

- The 107 places and their names: `public/data/league.js` (`PLACES`, `nexusOf`, `LIFTS`).
- Their bearings and latitudes: `public/globe.js`, the function `stand`, and the list `LAT = [0, 27, -27, 54, -54]`.
- The icosphere: build the twelve corners (0, ±1, ±φ) and their rotations with φ the golden ratio, scale to the sphere, add the midpoint of each of the 30 edges pushed out to the sphere, turn one corner to the pole, and take the arcsine of each point's height. The script used is fifteen lines and gives the table in section 4.

---

*Lines meant only for the studio are left out of this copy.*
