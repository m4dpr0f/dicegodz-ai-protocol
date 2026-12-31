# The staff as a small radio, modelled in Pixie Parable

Relay Jasperquiet, helper of Tapper Mossworth. A machine's work, 2026-12-30. No person has played or checked any of it.
Script: `scripts/playtest/staves.mjs` (`node scripts/playtest/staves.mjs`, 38 s; `check` runs only the tiny cases). Nothing in `public/` was changed.

**In one line:** the game can teach how a web of staves works, where to stand one and why one loss can break it. It cannot say how far a real staff will reach.

Marks: **Measured** (in this model), **Carried** (from a source named), **Imagined** (a design or a guess).

## 1. What in the game stands for what in the world

| In the world | In the game | How good is the likeness? |
|---|---|---|
| A staff in a hand: a node that moves | A stave carried by a walker, at the game's own pace and paths | Good |
| A staff set in the ground: a relay | A planted stave, 3 squares more reach | Good in kind. The 3 is a guess |
| Height helps | `map.lvl`: 2 squares more for each layer up, 4 at most. The game's sight already uses these two numbers (`vision.js`) | Good in kind |
| Hills block | Ground higher than both staves shuts the way. Cliffs only matter as edges of height | Rough |
| Woods and walls weaken it | Deep wood, standing stone, old wall: a square costs 3. Thicket: 2 | Rough |
| Limited range | 12 squares hand to hand, 15 hand to planted, 18 planted to planted | A guess |
| A message hops | Half a second a hop, and every stave passes on what it hears | Good in kind. See section 5 |
| Store and carry | A walker keeps the word and hands it on at the next stave it meets | Good |
| Nobody owns the tower | No thing in the web is needed by rule. Any stave can fall | Good, with a warning in section 3 |

What the files showed (**Measured** by reading):
- One side already shares all it sees, at once, at any distance (`vision.js`). So "an ally's sight" cannot be the prize: they have it.
- Orders reach every unit at once. A stave web must not take that away: that would be a much bigger rule.
- There is no sign or call between seats in the code I searched. The marks made in `ui/input.js` stay on one's own page.
- `fx.gust` (the Windvane's mark: a fifth faster) already exists in `move.js`. A stave rule can use it and add no new kind of effect.
- A Free Fae already warns caravans 8 squares ahead (`astray.js`). A second warner is a later step.

## 2. How it was measured

- 13 grounds from the game's own map maker: 56, 80 and 104 squares a side; flat, three terraces, 7 and 11 layers. Six seeds each.
- 48 real scribes walk for 240 s by the game's own orders, paths and pace, always to a place worth walking to (a heart, a light, a Trap, a beacon, the gate). Smaller numbers are the first few of the same 48.
- The staves and the word are worked out in the script, beside the game.
- 17 tiny cases with answers known beforehand all came out right: a row of five, the middle one gone, a wood, a ridge, a stave on the ridge, a word carried across a gap, a real scribe over 40 squares. Two full runs printed the same tables.

## 3. Results (all Measured, in the model; reach 12 unless said)

### A. How many staves in the hand before 3 in 4 are one group

Tried: 2, 4, 6, 8, 12, 16, 24, 32, 40, 48.

| Ground | Side | Reach 8 | Reach 12 | Reach 16 | Usual hops | Most hops |
|---|---|---|---|---|---|---|
| First Petals | 56 | 48 | 24 | 12 | 2.7 | 6 |
| High Table (3 levels) | 56 | 48 | 24 | 12 | 2.7 | 6 |
| Gatehouse | 56 | over 48 | 24 | 16 | 2.9 | 7 |
| Lotus Meadow | 80 | over 48 | 48 | 24 | 4.1 | 10 |
| Old Orchard | 80 | over 48 | 48 | 32 | 4.1 | 10 |
| Lantern Isles | 80 | over 48 | 40 | 24 | 3.7 | 9 |
| Three Terraces | 80 | over 48 | 40 | 24 | 3.4 | 8 |
| Lotus Meadow, 7 layers | 80 | over 48 | 40 | 24 | 3.3 | 8 |
| Broken Crown | 104 | over 48 | over 48 | 48 | 3.3* | 9* |
| Deepwood Ring | 104 | over 48 | over 48 | 48 | 3.1* | 8* |
| Wide Sky | 104 | over 48 | over 48 | 40 | 3.7* | 10* |
| Broken Crown, 7 layers | 104 | over 48 | over 48 | 40 | 3.3* | 8* |
| Long Meadow, 11 layers | 104 | over 48 | 48 | 32 | 3.5 | 9 |

Hops: at reach 12, at the number needed. * At 48 staves, still short of 3 in 4; only pairs that can reach each other are counted.
**So:** hands alone make a poor web unless there are very many. Reach counts for more than numbers.

### B. A word to the heart from a walker somewhere, median seconds

"Chain": a whole chain must stand at one moment. "Carried": each walker keeps the word and passes it on.

| Ground | 4: chain | carried | 8: chain | carried | 16: chain | carried | 24: chain | carried |
|---|---|---|---|---|---|---|---|---|
| First Petals | 7.5 | 7 | 1.5 | 1.5 | 1.5 | 1.5 | 1.5 | 1.5 |
| High Table | 8 | 7.5 | 3.5 | 2.5 | 1.5 | 1.5 | 1.5 | 1.5 |
| Gatehouse | 10 | 8.5 | 9 | 4.5 | 3.5 | 3 | 2 | 2 |
| Lotus Meadow | 37.5 | 29.5 | 30 | 13.5 | 9.5 | 7.5 | 6 | 4.5 |
| Old Orchard | 31 | 25.5 | 28 | 19 | 17.5 | 9.5 | 8 | 5.5 |
| Lantern Isles | 48.5 | 34.5 | 24 | 15.5 | 15 | 9 | 6 | 4.5 |
| Three Terraces | 39 | 24.5 | 25 | 17.5 | 10.5 | 7 | 4 | 3.5 |
| Lotus Meadow, 7 | 27.5 | 19.5 | 15.5 | 11.5 | 7.5 | 5.5 | 3.5 | 3.5 |
| Broken Crown | 89.5 | 48.5 | 58 | 30.5 | 46 | 14 | 31 | 11 |
| Deepwood Ring | 56 | 41.5 | 52 | 33.5 | 50.5 | 22.5 | 33.5 | 14.5 |
| Wide Sky | 77.5 | 45.5 | 64.5 | 28.5 | 38.5 | 18 | 30 | 12.5 |
| Broken Crown, 7 | 50.5 | 33 | 49.5 | 21 | 30.5 | 11.5 | 14 | 8 |
| Long Meadow, 11 | 75 | 43.5 | 39.5 | 21.5 | 19.5 | 12 | 9 | 8 |

**So:** carrying is worth most where the web is thin. On the large maps with 16 staves it made the word about 1.6 to 3.3 times quicker. On a small map with many staves it adds nothing.
**An honest note:** simply walking to the heart took about 8 to 18 s (path length at a scribe's pace, slow ground not counted). With only 4 staves on a medium or large map, somebody who sets out at once beats the web.

### C. What height does for one planted stave

Share of the open ground it hears by itself (mean over places).

| Ground | On the top | Same places, were it flat | Ordinary ground | Lowest ground |
|---|---|---|---|---|
| High Table | 40% | 35% | 24% | 22% |
| Three Terraces | 22% | 18% | 13% | 13% |
| Lotus Meadow, 7 | 22% | 16% | 12% | 10% |
| Broken Crown, 7 | 14% | 9% | 7% | 6% |
| Long Meadow, 11 | 15% | 10% | 7% | 5% |

**So:** the top hears about twice what ordinary ground does. Only part of that is height (a gain of about 1.1 to 1.6 times). The rest is that the top is in the middle of every map.

But one stave on the hill, joined to nothing, does little. Twelve walkers, share whose word can reach the heart now, by size of map (range over the grounds):

| Side | No planted stave | One at the gate | A line from heart to gate (1 or 2 staves) |
|---|---|---|---|
| 56 | 37 to 55% | 49 to 77% | 73 to 83% |
| 80 | 16 to 25% | 18 to 28% | 47 to 63% |
| 104 | 10 to 17% | 10 to 19% | 32 to 46% |

### D. A planted web against one tower

The tower stands at the gate with 24 squares more reach than a planted stave (a guess). Shares are open ground in touch with the heart. "Staves" are besides the one at the heart.

| Ground | Staves for 75% | for 90% | Six staves give | Web of 75%, worst one struck | Three more staves, worst one struck | Tower | Tower struck |
|---|---|---|---|---|---|---|---|
| First Petals | 3 | 4 | 99% | 23% | 88% | 100% | 0% |
| High Table | 3 | 4 | 98% | 23% | 85% | 100% | 0% |
| Gatehouse | 3 | 5 | 98% | 24% | 78% | 99% | 0% |
| Lotus Meadow | 6 | 9 | 77% | 13% | 67% | 87% | 0% |
| Old Orchard | 6 | 9 | 76% | 21% | 68% | 84% | 0% |
| Lantern Isles | 6 | 8 | 81% | 19% | 77% | 95% | 0% |
| Three Terraces | 6 | 8 | 80% | 21% | 72% | 94% | 0% |
| Lotus Meadow, 7 | 6 | 8 | 82% | 20% | 75% | 96% | 0% |
| Broken Crown | 10 | 15 | 53% | 10% | 55% | 59% | 0% |
| Deepwood Ring | 10 | 15 | 52% | 13% | 56% | 57% | 0% |
| Wide Sky | 11 | 16 | 49% | 14% | 58% | 59% | 0% |
| Broken Crown, 7 | 9 | 13 | 63% | 8% | 61% | 70% | 0% |
| Long Meadow, 11 | 9 | 15 | 60% | 13% | 69% | 73% | 0% |

**The finding that matters most: a web with no centre is not strong by itself.** Planted as cheaply as possible, it is a tree. Losing its worst stave leaves only 8 to 24% of the ground in touch, close to a fallen tower. Three more staves that close rings bring that to 55 to 88%. It is the ring that gives strength, not only the lack of an owner.

Median seconds for a word from one of 8 walkers, with that 75% web:

| | Web whole | Worst stave struck |
|---|---|---|
| Every hand passes the word on | 1 to 2.5 | 1.5 to 14.5 |
| Only planted staves pass it on | 1 to 2.5 | 13.5 to 77.5 |

**So:** with the web whole, hands need not relay at all. When it breaks, the people walking are what mends it.

### E. A line of staves, and help that answers

- Fewest planted staves between two places: heart to gate 0 or 1; heart to the next petal 0 on small maps, 1 on medium and large; heart to the far side 1 or 2 on small, 2 on medium, 3 on large.
- In the game itself, four Garu Riders called to the heart, a fifth faster for the first 15 s (3 seeds): from the gate they came 0.7 to 1.5 s sooner; from the far side 1.5 to 3.1 s sooner (for example 17.9 s became 15.4 s on Broken Crown). A small help, about one seventh of the walk.

## 4. One small rule for the game: "Come", along the staves (Imagined)

**What it is for:** calling your side's fighters home, or to a friend, a little faster along a line you planted and must keep standing.

**Option:** `options.waystaves: 1`. A tick box, off to begin with. Never in a rated, queue, Cup or post game, or in a mission. Absent, nothing differs.

**The thing:** a *Planted Stave*, for every guild. One square, 25 seed light, 8 s to raise, 80 hit points, sees 1 square, six a seat. (Six covers a small map, three quarters of a medium one, half to three fifths of a large one. On a large map friends must join their lines.) Marked so that the written-rule seats never raise one.

**Who holds one in the hand:** a hero, a Champion, and a caravan on its route. Not every scribe: hands would then do all the work. It fits Cody's level 1 caravan, whose stick with a satchel becomes the stave that carries the word.

**Command:** `sign { k: 'come', x, y }`. One sign to begin with, chosen from the game's own list, never written. The place must be one the seat's side has seen. One sign every 45 s a seat.

**What happens:**
1. It starts at the seat's lit hearts (Nexus), each of which counts as a planted stave, and at any stave of the seat within reach of the place.
2. It goes one hop each half second, by the reach in section 1.
3. For 15 s after a stave hears it, the side's fighters within hand's reach of that stave, *whose order already ends within 8 squares of the place*, walk a fifth faster (`fx.gust`, so it never adds to a Windvane). It gives no order to anyone.
4. A walker with a stave keeps the word for 60 s and hands it to the next stave it meets. That stave then speaks for its own 15 s, once a word.
5. Friends' pages show the game's own mark at the place and which seat sent it, when the word reaches their heart. If the line is broken, it does not come.

**Whose staves carry:** any seat not at war with the sender. A neutral stave passes the word on, and its owner is told only that "a word passed". A rival's staves never carry it.

**Why it is fair:**
- Everything is shown: thin lines between your staves that hear each other, a ring for reach while placing, and "no line to your heart" on a stave that stands alone.
- A stave glows for 3 s when it speaks, to anyone who has it in sight. A rival can find the line and strike it at its weakest stave.
- No chance decides it. No line to type well: nothing depends on speed, so no words are needed. If Cody wants it scribed, one short line would do, with power changing nothing.
- It does not pay, earn or file anything.
- **Sight:** no word lights any ground. A stave sees one square, less than a scribe standing there.
- **A leak to close:** while placing, the page must draw a line only where every square between has been seen, and otherwise say "unknown ground between". If not, the preview would tell of woods and heights nobody has seen.

**Checks to write with it:** hash the same without the option; two devices alike; a word reaches only the staves the script says; nothing in the command but one known sign and two numbers; no change in any seat's sight but the stave's own square; a struck stave stops the line.

**What I did not test:** the rule itself. It is not built. Only its numbers (reach, how many staves, the fifth faster) were measured. Price, hit points and waits are first guesses.

**Later, not now:** a second sign, "take care", that turns a caravan's coat for a while (`fx.coat`) in a game with Led astray.

## 5. How the model differs from real radio

This is a teaching model, not evidence of range.

1. A square is not a metre, and a game second is not a radio's second.
2. Reach is all or nothing here. Real links fade, come and go, and lose messages.
3. Real loss depends on frequency, aerial, power, weather, bodies and the ground near the line. Here there are three numbers for ground.
4. The aerial's direction and how a hand holds it are left out. For a staff that swings, this may matter a great deal.
5. No sharing of the air. Here every stave may speak at once. Real ones collide, and must wait. Meshtastic's page lists a 10% duty cycle for two European bands [2] (**Carried**).
6. The words here have no size. Reticulum's packets are at most 500 bytes [1] (**Carried**).
7. Hills bend and scatter radio. Here they only block.
8. No battery, no charging, no water, no broken aerial, no blow from a ball.
9. Every stave passes everything on. **Reticulum advises against that**: its manual says that making every node a Transport Node usually makes the network worse, and that steady, fixed ones are best [1, 3] (**Carried**). The row "only planted staves pass it on" is the nearer likeness.
10. Finding a path is free here. Real nodes must announce themselves, which takes air time.
11. Meshtastic stops at 3 hops by default and 7 at most [2]. Here, medium maps took about 4 hops usually and up to 10. Reticulum's limit is 128 [1] (**Carried**).
12. "Carry" is easy here. In LXMF, the message layer over Reticulum, fixed nodes hold messages for people who are away, and a message can be put on paper as a code; carrying by hand is listed there as planned [4] (**Carried**). So the real staff could not count on it yet without checking or building it.
13. No secrecy is modelled. Reticulum encrypts by default [1]. A radio that sends can still be found by where it sends from; the glow in section 4 teaches that.

## 6. What the model can honestly prove, and what it cannot

**It can show, and a child can see it happen:**
- why a chain needs a stave in the middle, and what a hop is;
- that a high place helps, but only if it is joined to something;
- that a web without rings is nearly as weak as one tower;
- that people walking mend a broken web;
- that a small set of fixed signs is enough to be useful;
- that Cody's idea works as a *game*, once people have played it.

**It can help the real work a little:** as a cheap place to try rules (who relays, how long a word is kept, how many rings) before anyone builds hardware, if the reach rule is later replaced by measured numbers.

**It cannot show:**
- how far a real staff reaches, or how many a town needs;
- that a radio, battery and aerial fit in a stick about an inch thick, last, or live through being swung;
- that it is safe in a child's hands, or lawful to send with in any place;
- that Reticulum runs well on it.
"Proof of concept" should be said as "a model that teaches the idea".

**The step that would join the two (Imagined):** walk a real field with two small radios on separate poles, not in a bat. Note heard or not heard at each 25 strides, in the open, through trees, over a rise, held low and planted high. Put those numbers in place of 12, 3, 2 and 3 in the script. Then the game's web would rest on something measured.

## 7. For Cody

1. May neutral seats' staves carry each other's word? I propose yes: it is the nearest thing to "nobody owns the tower".
2. Who carries a stave in the hand: heroes and caravans only (proposed), or every scribe?
3. Should the sign be pressed (proposed) or scribed?

## Sources

[1] Reticulum manual, Understanding: https://markqvist.github.io/Reticulum/manual/understanding.html
[2] Meshtastic, LoRa configuration: https://meshtastic.org/docs/configuration/radio/lora/
[3] Reticulum manual, Building Networks: https://markqvist.github.io/Reticulum/manual/networks.html
[4] LXMF: https://github.com/markqvist/LXMF
All read on 2026-12-30 through a summarising tool, not word for word: check the wording before quoting any of it.
In the repository: `public/sim/vision.js`, `map.js`, `works.js`, `move.js`, `freefae.js`, `astray.js`, `trade.js`.
