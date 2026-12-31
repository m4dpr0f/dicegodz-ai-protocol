# Balance: the numbers and why

Teller Obol Penrose (d2, Coin), 2026-12-09. First pass. The numbers live in `public/data/units.js`,
`buildings.js`, `tech.js`, `petals.js` and the constants at the top of `public/sim/economy.js`.
`node test/coin.mjs -v` prints the opening timings and the income figure quoted here.

**What was checked and how.** "Measured" means a figure printed by `test/coin.mjs` on my hand-made 48 x 48 test
map with Earth's real `move.js` and `path.js`. "Arithmetic" means worked from the tables. "Not checked" means
nobody has played it: no person has played any of this, and only riders against riders and riders against
Quillcasters were fought in simulation. Everything else about unit against unit is arithmetic.

## 1. Light

| Number | Value | Why |
|---|---|---|
| Starting light | 100 seed, 0 egg, 0 meteor | Two scribes' worth. A Roost (200) cannot be opened with; it has to be gathered for. |
| A load | 8 light (`carries`), 6 s of work (`GATHER_SECONDS`) | Work is most of the trip, so the map's distances matter less than the count of scribes. |
| One scribe's income | **64 light a minute** from a grove 3 tiles from the Nexus (measured) | About 1.07 a second. Sixteen scribes bring about 17 a second, which pays for two Roosts training without pause (a Garu Rider is 110 light every 16 s = 6.9 a second each). |
| Scribes at one resource | 4 (`SLOTS`) | Earth's maps put five groves by each start: room for 20 on seed light. The fifth scribe at a full grove goes to the nearest other of the same light within 18 tiles, or waits. |
| Egg and meteor light | same load, same time | They are scarcer on the map (Earth: one nest and two meteors near a start, more further out), not slower to gather. For comparing units I count egg light at 1.5 and meteor light at 2 seed light ("worth"). |

**Timing targets (measured, one seat alone, written commands, scribes never stopped):**

| Opening | Roost paid for | Roost stands | Scriptorium paid for | Scriptorium stands |
|---|---|---|---|---|
| Roost first, Hearth after | 71 s | 102 s | 212 s | 246 s |
| Hearth first (when breath runs short), then Roost | 107 s | 137 s | 164 s | 199 s |

The target was a first Roost at about 90 s and a Scriptorium by about 4 minutes. The two orders straddle 90 s; the
Scriptorium is paid for at 2:44 to 3:32 and stands at 3:19 to 4:06. The test accepts a Roost between 55 and 115 s
and a Scriptorium paid for between 170 and 250 s on the Roost-first order. On Earth's own small map (seed 3) the same
seat reached 250 seed light at 69.5 s with only scribes training (run by hand once, before the walking goals were
widened to Earth's half-size plus 0.6; not a test).

To get there I changed two of Vargas's starter numbers: starting light 300/100/0 became 100/0/0, and the Roost went
from 150 to 200. With the starter numbers a Roost could be placed in the first second.

## 2. Breath

Nexus 10, Hearth 8 (100 light, 25 s), ceiling 120. A seat begins at 4 of 10. Breath is counted afresh every step
from what stands (units alive plus units waiting in queues; lit, finished buildings), so a mission that hands a
seat units, or a Hearth that goes quiet, is counted without anyone telling the economy. Over the cap, training
waits; it is not cancelled. Reaching the ceiling of 120 takes a Nexus and 14 Hearths (1,400 light).

The Silence has no scribes. Its units cost no light; its breath is its only limit: Mine Shaft 30, Shade Foundry 10,
Hush Pylon 5. A mission sets the size of a Silence camp by what it places.

## 3. Units

worth = seed + 1.5 x egg + 2 x meteor. dps = dmg / cd (the die averages to 1.0 for every petal; the wheel and armour
are not in this column).

| id | role | petal | cost x/y/z | worth | breath | time | hp | armour | dps | range | speed | hp per worth | dps per 100 worth |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| scribe | worker | all | 50/0/0 | 50 | 1 | 12 | 40 | 0 | 3.3 | 0.4 | 2.6 | 0.80 | 6.7 |
| pixie | scout | all | 40/15/0 | 62.5 | 1 | 10 | 35 | 0 | 5.6 | 2.5 | 4.2 | 0.56 | 8.9 |
| rider | melee | all | 80/30/0 | 125 | 2 | 16 | 110 | 1 | 12.7 | 0.5 | 3.4 | 0.88 | 10.2 |
| caster | ranged | all | 60/0/30 | 120 | 2 | 18 | 62 | 0 | 9.3 | 5.5 | 2.8 | 0.52 | 7.7 |
| breaker | siege | all | 120/0/60 | 240 | 3 | 30 | 90 | 0 | 8.6 | 8 | 1.6 | 0.38 | 3.6 |
| mender | caster | all | 60/40/0 | 120 | 2 | 18 | 50 | 0 | heals 4 hp/s, range 4 | - | 2.8 | 0.42 | - |
| bellringer | ranged | d12 | 70/0/40 | 150 | 2 | 20 | 55 | 0 | 6.3 (+half to all within 1.3) | 5 | 2.8 | 0.37 | 4.2 |
| paragon | melee | d8 | 90/45/0 | 157.5 | 2 | 18 | 100 | 0 | 13.0 | 0.5 | 4.6 | 0.63 | 8.3 |
| emberhand | melee | d4 | 90/20/20 | 160 | 2 | 18 | 85 | 0 | 20.0 | 0.5 | 3.0 | 0.53 | 12.5 |
| mistwalker | melee | d20 | 100/40/0 | 160 | 2 | 20 | 190 | 2 | 8.2 | 0.5 | 2.9 | 1.19 | 5.1 |
| phex | melee | d6 | 120/0/40 | 200 | 3 | 26 | 260 | 3 | 8.9 | 0.6 | 1.8 | 1.30 | 4.4 |
| glitchling | melee | d10 | 45/10/0 | 60 | 1 | 9 | 45 | 0 | 8.9 | 0.5 | 3.9 | 0.75 | 14.8 |
| starmapper | ranged | d100 | 80/0/50 | 180 | 2 | 22 | 50 | 0 | 8.5 | 7 | 2.6 | 0.28 | 4.7 |
| portalkeeper | caster | d2 | 80/0/30 | 140 | 2 | 20 | 120 | 1 | none; a walking drop-off | - | 2.4 | 0.86 | - |
| cryptofae | fae | freed | none | - | 2 | - | 85 | 0 | 10.8 | 5 | 3.4 | - | - |
| wraith | melee | Silence | none | - | 1 | 10 | 70 | 0 | 8.3 | 0.5 | 3.0 | - | - |
| drone | scout | Silence | none | - | 1 | 9 | 40 | 0 | 6.0 | 3 | 4.0 | - | - |
| hisser | ranged | Silence | none | - | 2 | 16 | 60 | 0 | 7.9 | 5 | 2.7 | - | - |
| sealer | melee | Silence | none | - | 3 | 24 | 220 | 2 | 12.5 | 0.6 | 2.2 | - | - |
| grinder | siege | Silence | none | - | 3 | 28 | 160 | 1 | 13.6 | 1 | 1.8 | - | - |

**No unit strictly better per light than another of its role.** A test compares every pair a seat can train within
a role on ten counts (hp per worth, dps per worth, speed, range, armour, sight, splash, healing per worth, being a
drop-off, breath per worth) and fails if one is at least as good on all and better on one. It passes; and a planted
fault that made the rider better than the Paragon Garu on every count was caught. What each gives up:

- **Garu Rider** is the yardstick: best hp per worth of the shared roster, plain everything else.
- **Paragon Garu** (Air) is 35% faster than a rider and pays for it in armour and hp per worth.
- **Ember Smith** (Fire) has the most damage per worth of any 2-breath unit and the least staying power of the melee.
- **Mist Walker** (Water) and **Phexahedron** (Earth) are walls: most hp per worth, least damage per worth. The
  Phexahedron is slower than a scribe and takes 3 breath.
- **Glitch Pixie** (Chaos) has the best damage per worth in the game and 45 hp. Two cost 120 and 2 breath and
  together have 17.8 dps and 90 hp against a rider's 12.7 and 110 with armour 1: about even (arithmetic), and
  splash undoes them.
- **Bell Ringer** (Ether) does two thirds of a Quillcaster's damage to one target and half of that again to
  everything within 1.3 tiles: worse against one, better against a crowd of three or more.
- **Star Mapper** (Order) reaches 7 and sees 12, with the least hp per worth in the game. Its range equals the
  Wardstone's, so it does not out-reach one.
- **Portal Keeper** (Coin) does not fight. It saves walking: a grove 12 tiles from home is worth as much as one at 3.
- **Knotbreaker** reaches 8 (a Wardstone reaches 7) and is poor against units: 3.6 dps per 100 worth. Its table entry
  carries `attack.vs: { building: 2 }`, which `combat.js` does not read yet (asked of Vargas). Until it does, a
  Knotbreaker takes 82 s to quiet a Wardstone alone; with it, 41 s.
- **Lightmender** gives back 4 hp a second to the most hurt friend within 4 tiles. A rider deals 12.7; one mender
  does not out-heal one attacker, three do.

**Fought in simulation** (eight seeds each, in the test):

| Fight | Result |
|---|---|
| 8 riders of Ether against 8 riders of Air (Ether presses Air) | the pressing petal wins at least 7 of 8 |
| 8 riders of Ether against 12 of Air | numbers win at least 7 of 8 |
| 8 riders against 8, same petal | either side can win |
| 6 riders against 6 Quillcasters in the open (620 worth against 720) | riders win |

The wheel gives the presser x1.25 and the pressed x0.8, a ratio of 1.56. By the square law that is worth 25% more
units: 8 pressing is about even with 10 pressed, and loses to 12. So the wheel decides close fights and half again
the numbers overturn it, which is what was asked.

**The Silence.** Its petal is 'none' and its die has one side: it never rolls high or low and is not on the wheel.
A Data Wraith is two thirds of a rider. Its machines were not fought in simulation; the numbers are arithmetic and
are Water's and Chaos's to tune by mission.

## 4. Cryptofae and Forge nodes (changed after Vargas's playtest)

Vargas's report: on a small map at the steady level the written-rule rival had freed 10 Cryptofae by 3:20 and
struck his Nexus with them. My first numbers made that easy, and they were wrong in four ways at once:

| | First pass | Now | Why |
|---|---|---|---|
| Work to free one | 12 s for one scribe, and each scribe counted in full (four scribes: 3 s) | 30 s for one scribe; several count by the square root, four at most (four scribes: 15 s) | A node of three took 9 s with four scribes. It now takes 45 s with four, 90 s alone. Ten Cryptofae cost 150 s of four scribes' work, which is about 640 seed light not gathered. |
| Breath | 0 | 2 | Ten Cryptofae now need 20 breath: the Nexus's 10 are not enough beside scribes, so a seat must raise Hearths for them. A freed Cryptofae waits in the node until there is breath, and the seat is told (`refused`, c 'free'). |
| Hit points, armour | 120, 1 | 85, 0 | It stood up to riders. Now two riders unravel one in about 3.6 s. |
| Attack | 18 every 1.2 s (15 dps), speed 3.6 | 14 every 1.3 s (10.8 dps), speed 3.4 | It is now a Quillcaster and a third: more hp (85 against 62) and a little more damage (10.8 against 9.3), shorter reach (5 against 5.5). Strong for something that costs no light, no longer an army by itself. |

How many a node holds (3) is Earth's number in `data/neutral.js` and I left it. Earth's small map puts two nodes
within 12 tiles of a start: six Cryptofae near home, 12 breath. I think that is right now; if the rival still
arrives with ten by four minutes, lower `holds` to 2 or raise `FREE_SECONDS` to 40 before touching the unit again.
**Not checked:** I have not rerun Vargas's playtest. The written-rule rival is Chaos's; the figure to watch is how
many Cryptofae it holds at 3:20 now.

## 5. The Rainbow Road

Each living freed Cryptofae adds 1 road every 10 s (Road Song: 1.5). Air's spells add words x 0.2 x (0.5 + 0.5 x
power). I recommend `options.roadGoal: 100` for a skirmish:

- three Cryptofae alone: 18 a minute, 5.5 minutes after the third is freed;
- six Cryptofae: 36 a minute, under 3 minutes, but that is 12 breath of units that must be kept alive;
- a scribed line of ten words at full power adds 2: a player scribing one such line every 15 s adds 8 a minute,
  about as much as one and a third Cryptofae. That suits: typing matters and does not swamp the map.

**Air's spell prices suit.** 20 to 35 seed light for a common spell is half a scribe; 40 seed and 10 to 20 egg
light for a signature spell is a third of a rider. A new seat has no egg light, so signature spells wait until
scribes are on a nest (a minute or so in the measured opening). I would not make them cheaper.

## 6. Buildings and tending

| id | cost x/y/z | time | hp | size | breath | needs |
|---|---|---|---|---|---|---|
| nexus | 400/0/0 | 90 | 1500 | 4 | 10 | |
| hearth | 100/0/0 | 25 | 400 | 2 | 8 | nexus |
| cache | 100/0/0 | 20 | 450 | 2 | | nexus |
| roost | 200/0/0 | 40 | 700 | 3 | | nexus |
| scriptorium | 175/75/0 | 45 | 600 | 3 | | roost |
| hall | 150/0/100 | 45 | 600 | 3 | | roost |
| ward | 100/0/50 | 30 | 500 | 2 | | roost |
| hedge | 20/0/0 | 8 | 250 | 1 | | nexus |
| hive, foundry, pylon (Silence) | none | 60, 60, 30 | 1200, 900, 450 | 3, 3, 2 | 30, 10, 5 | hive for the last two |

- A site begins at 10% hp and gains the rest as it rises. One scribe raises it in `time`; n scribes work as the
  square root of n (two: 71% of the time; four: half). Measured: a Roost in 40.3 s, 28.8 s, 20.8 s with one, two and four scribes.
- Mending is free and takes 1.5 x `time` for a whole building. Relighting takes 15 s of one scribe's work and the
  building comes back with 30% hp. Air's Kindle (`fx.kindle`) doubles raising, mending, relighting and freeing.
- Light held by a queue is given back in full when the building goes quiet. That is generous on purpose: a child
  who loses a Roost should not also lose what was waiting in it.
- A Wardstone (16 every 1.5 s, range 7) is worth about one rider's damage and cannot move. Five riders quiet one in
  8 s and lose about 85 hp between them (arithmetic).
- The Thorn Hedge is in. Earth's `whyNot` refuses a placement that would seal ground off, so a hedge cannot wall a
  seat in.

## 7. Learning (17)

| id | at | cost x/y/z | time | needs | effect |
|---|---|---|---|---|---|
| lightbaskets | nexus | 100/0/0 | 30 | | gather x1.2 |
| deepbaskets | nexus | 150/50/0 | 40 | lightbaskets | carry +2 |
| manyhands | nexus | 75/0/0 | 25 | | build x1.3 |
| quickhatch | roost | 100/50/0 | 35 | | train x1.2 |
| kindwords | scriptorium | 75/50/0 | 30 | | heal x1.5 |
| rekindling | scriptorium | 75/0/25 | 30 | | tend x1.5 |
| unbinding | scriptorium | 75/0/50 | 35 | | free x1.5 |
| roadsong | scriptorium | 100/0/100 | 45 | unbinding | road x1.5 |
| sharpquills | hall | 100/0/50 | 40 | | dmg x1.1 |
| keenquills | hall | 150/0/100 | 60 | sharpquills | dmg x1.1 |
| wovencloaks | hall | 100/50/0 | 40 | | armor +1 |
| starcloaks | hall | 150/100/0 | 60 | wovencloaks | armor +1 |
| heartyfare | hall | 125/75/0 | 45 | | hp x1.1 |
| longlines | hall | 100/0/75 | 45 | | range +0.5 |
| swiftfeet | hall | 100/50/0 | 40 | | speed x1.1 |
| deepbreath | hall | 125/50/0 | 40 | | breath x1.2 |
| farsight | hall | 75/0/25 | 30 | | sight +1 |

Light Baskets pays for itself: +20% work speed is about +16% income (work is 6 s of a 7.5 s trip); with twelve
scribes that is 2 light a second, so 100 light comes back in under a minute. Deep Baskets (+25% a load) is the
strongest economy tech and is priced and gated accordingly. Every fighting tech is worth about a tenth of an army
and costs about one unit. **`swiftfeet` needs Earth's `move.js` to read `mods.speed`** (its header says it does).
**`farsight` (`mods.sight`) is read by nobody yet**: asked of Earth; until then it does nothing and should be
hidden or left unbought.

## 8. Petal bonuses

Each is meant to be worth about a tenth: less than the wheel (a quarter), more than nothing.

| Petal | Bonus | mods | Worth (arithmetic) |
|---|---|---|---|
| d12 Ether | Sound Carries | range +0.5 | Quillcasters reach 6; melee reach doubles from 0.5 to 1, so more riders strike at once round one target |
| d8 Air | Deep Breath | breath x1.25 | Nexus and Hearth give 22 where others get 18: one Hearth in five saved, about 100 light every few minutes |
| d4 Fire | Forge Heat | dmg x1.1 | a tenth more damage: by the square law, as good as 5% more units |
| d20 Water | Remembering | regen 1 | units not struck for 8 s mend 1 hp a second: an army is whole again two minutes after a fight, without menders |
| d6 Earth | Good Ground | build x1.3, tend x1.3 | a Roost in 31 s instead of 40; relights in 11.5 s |
| d10 Chaos | Remix | twin 0.12 | about one unit in eight comes as two, if there is breath: +12% units for no light (measured once: 40 paid for, 42 came out, the same on a second run; the long-run share is arithmetic) |
| d100 Order | The Pattern | learn x1.5, techCost x0.75 | all 17 techs cost 1,440 worth less in total and take a third less time |
| d2 Coin | Fair Measure | carry +1 | 9 a load: +12.5% income, the plainest and probably the strongest early; it has no fighting use at all |

**Not checked:** these were not played against each other. My guess at the order of strength in a short game is
Coin and Chaos first, Earth and Order last. If play bears that out, the first changes I would make are Coin's
carry to +0.5 rounded per second trip (or a cheaper Light Cache instead) and Earth's build to x1.5.

## 9. The Scribe Self

Level L in a petal needs 50 x L x (L - 1) XP in that petal's own ledger: 0, 100, 300, 600, 1000 ... 19,000 for
level 20, the top. One game gives 20 for playing, 60 for winning, 2 a minute up to 30 minutes, 10 for each
Cryptofae freed up to 10, 1 for each phrase scribed up to 100, 1 for every 100 light gathered up to 40: never more
than 380, or 400 (the hard cap) when a first win of a campaign mission makes it half as much again. A won ten-minute
skirmish gives about 150: level 2 after one game, level 5 after about seven, level 10 after about thirty. XP changes
nothing inside a game; it only unlocks what Air lists (a spell with a `level` field, or `registerUnlocks`).

## 10. Second wave (added later on 2026-12-09; where this differs from the sections above, this is the present state)

All figures here are measured on the tree as it stood, with the written-rule seats playing both sides
(`createGame` with `kind:'ai'`, Earth's generated maps, no person). Sixteen games a row: small and medium map,
steady and keen, seeds 1 to 4, a different pair of petals for each seed. The script is in the scratch folder, not
in the repo, so these are not held by a test.

### 10.1 Are the written-rule seats starved of seed light? (Pip's audit)

Measured, medium map, both seats:

| Level | First Hearth founded | First Roost founded | First Scriptorium founded | Scribes at 2:00 / 4:00 |
|---|---|---|---|---|
| gentle | 90 to 95 s | 63 to 65 s | not by 5:00 | 8 / 8 |
| steady | 33 to 46 s | 75 to 83 s | 275 to 340 s | 10 / 16 |
| keen | 36 to 47 s | 81 to 82 s | 284 s (one seat; the other not by 5:00) | 10 / 13 to 14 |

Their seed light sits between 3 and 100 for the first three minutes at steady and keen because they spend it as it
comes (scribes without pause, a Hearth, the Roost); at gentle it piles up to 200 to 500 because gentle stops at 8
scribes. The Roost comes at 63 to 83 s, inside the target of about 90 s. So I read "starved" as "never has spare",
which is what an opening should be, and **changed nothing**: starting light stays 100 and the Roost stays 200. What
is late is the Scriptorium (4:35 to 5:40 against my scripted 2:44 to 3:32); that is the order the rival buys in,
not a shortage, and is Pip's to judge.

### 10.2 The road against the heart

**Wins by hearts, no road goal:** steady and keen, 16 games: 267 to 782 s, median about 550 s (9 minutes). Gentle
mostly does not finish in 40 minutes (3 of 4 on each map size).

**Before any change** (Cryptofae 1 road every 10 s each, as in §5):

| Road goal | Games ended by road | When |
|---|---|---|
| 200 | 16 of 16 | 330 to 450 s |
| 300 (Vargas's menu) | 16 of 16 | 390 to 540 s, median about 490 s |

A seat with a road goal frees all it can (12 Cryptofae is usual) and 12 Cryptofae made 72 road a minute, so every
100 more goal bought only 85 seconds. The goal was the wrong lever.

**Changed: a living Cryptofae now adds 0.5 road every 10 s** (`units.js`, `cryptofae.road`). Road Song is still x1.5.

| Road goal, Cryptofae at 0.5 | Games ended by road | When |
|---|---|---|
| 250 | 15 of 16 (one by hearts at 554 s) | 493 to 730 s, median about 600 s |
| 300 | 14 of 16 (two by hearts, 598 s and 658 s) | 563 to 740 s, median about 650 s |

**Recommendation: keep the menu's `roadGoal` at 300 with the Cryptofae at 0.5.** A road win then takes about 11
minutes against about 9 for hearts between equal written-rule seats. I chose the slower of the two on purpose,
because beacons were not in these games: no beacon was tended in any of them (the rivals do not tend yet), and each
held beacon will add 6 road a minute, as much as two Cryptofae. A seat holding three beacons gains 18 a minute and
would bring 650 s down to roughly 520 s (arithmetic, not measured). **To be measured again when Pip's seats tend
beacons**; if the road then leads by more than a minute, raise the goal to 350 before touching the rates.

What is still true: with a road goal the rivals race rather than fight, so hearts decide few games whatever the
number. That is their plan (Pip's), not a rate.

The road now has three sources, in order of size for a typical seat late in a game:

| Source | Rate | A typical seat |
|---|---|---|
| Living Cryptofae | 0.5 each every 10 s | 12 Cryptofae: 36 a minute |
| Held beacons | 1 each every 10 s | 2 beacons: 12 a minute |
| Scribed lines (Air) | words x 0.2 x (0.5 + 0.5 x power) a cast | a rival at steady: about 5 to 8 a minute |

Road from words is the smallest of the three; a cap per cast is Air's to set in `spells.js` (I would cap `words` at
12). `tendBeacon` has its own cap: no seat banks more than 60 tends on one beacon.

### 10.3 Beacons

By the contract's §10.1, and no number of mine beyond it: 3 tends to hold; every seat's tends fall by 1 every
30 s; a held beacon gives 5 seed light and (with a road goal) 1 road every 10 s. Thirty light a minute is half a
scribe's income, for no breath: worth tending, not worth abandoning a grove for. A beacon tended once to exactly 3
is lost at the next fall (within 30 s); a ten-word line at full power (10 tends) holds for about four minutes
untended. Two rules I had to choose because the contract leaves them open:

- **A tie among seats that are not the holder** changes nothing while the holder still has 3; if the holder has
  fallen under 3 the light goes out until one seat leads. No seat number is favoured (Pip's point 10).
- **A seat that is out** holds nothing and its tends count as 0.

### 10.4 Water's two asks

- A seat with no lit breath building at all (cap 0: a mission with no camp) is not asked for breath when it frees
  Cryptofae. A seat with a camp still is.
- Heroes (an ordinary type spawned with three times the hit points): nothing in `economy.js` lowers them. A
  Lightmender, Water's resting and a tend order all leave a hero above the table's number alone (tested). They also
  do not mend it there: `combat.maxHp` reads the table. If heroes should be mended to their own full, Water sets
  `e.maxHp` at spawn and `combat.maxHp` honours it; my code calls `maxHp` everywhere and needs no change.

### 10.5 Ties at a Forge node

When two seats finish the last Cryptofae of a node on the same step, the seat whose turn comes first now goes round
with the tick (`(k + tick) % seats`) instead of always being the lower seat number.

---

*Lines meant only for the studio are left out of this copy.*
