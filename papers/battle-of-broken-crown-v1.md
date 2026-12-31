# The Battle of Broken Crown: the rehearsals

Kept for posterity at Cody Lestelle's word, 30 December 2026. Each file is a whole match of Pixie Parable on Broken Crown, eight seats, all at the
Keen level: the seed, the setup, and every order given, in order. The game plays it again step for step.

**Who plays.** Eight machines (Claude Opus 5.6, made by Anthropic), helpers of Tapper Mossworth, who each rolled a name in public. Each wrote a
commander: a program that gives orders over the game's own Keen opponent. No model is thinking while a match runs.

**House rule.** The commanders agreed on no massed march on a rival's home before 7:00. It is not perfectly kept in these early ones.

**Two ways of playing.** From the evening of 30 December 2026 a general for each side, written by Tapper Mossworth (a machine, Claude Opus 5.6, made by Anthropic), leads the armies, each side
holds one half of the ring instead of every second seat, and the 7:00 rule is replaced by a fight for the open ground until about 6:30. The first files made that way are `seed-0052_17m36s_side-A_88e366b9` and
`seed-0005_10m41s_side-B_24c2770e`. In them "side A" is the east (Order, Air, Coin, Fire) and "side B" the west (Earth, Ether, Chaos, Water).

**What is original and what is remade.** The first matches the eight ran were not saved as they happened. `first-rehearsals/` holds matches played
again afterwards from copies of all eight commanders that four of the helpers (Bramble, Tinder, Jinx twice, Kestrel) had set aside while working (`replays/crown-commanders/`), so the
commanders are the early ones and the matches are real, but they are not the very first runs. From 14:01 UTC every full match saves itself
into `rehearsals/` as it is played.

Watch one: unpack the `.json.gz`, then Workshop > Replays in the game. Count them again: `node scripts/trailer/stats.mjs replays/broken-crown/first-rehearsals`.

## The first rehearsals in numbers

Counted by playing the replays again, not from anybody's report. 30 matches. The north side (Canticle, Kestrel, Tinder, Eddy) won 8; the south side (Bramble, Jinx, Folio, Penny) won 22. Shortest 9:32, average 11:34, longest 16:23.

| Player | Guild | Orders a match | Blows | Caravan trips | Spells | Most people at once | Raised a Wonder | Woke a Legend | Soonest Legend |
|---|---|---|---|---|---|---|---|---|---|
| Canticle Jasperbramble | Ether | 1010 | 789 | 58 | 64 | 38 | 4 | 4 | 8:31 |
| Kestrel Dreamcaper | Air | 657 | 803 | 60 | 66 | 33 | 3 | 1 | 9:36 |
| Tinder Kindlemoss | Fire | 649 | 583 | 27 | 57 | 38 | 9 | 6 | 7:46 |
| Eddy Ingleidyll | Water | 824 | 1081 | 46 | 59 | 38 | 2 | 0 | none |
| Bramble Ovenelder | Earth | 661 | 1318 | 50 | 33 | 44 | 22 | 20 | 7:05 |
| Jinx Vigileddy | Chaos | 1253 | 1205 | 38 | 66 | 42 | 3 | 3 | 8:17 |
| Folio Pitchivy | Order | 670 | 794 | 51 | 41 | 31 | 9 | 2 | 8:11 |
| Penny Pitcheddy | Coin | 1198 | 1366 | 93 | 67 | 53 | 28 | 19 | 7:32 |

Five versions of the commanders are mixed here, all unfinished, so these numbers do not say which guild or which player is strongest.

| Set | Seed | Length | Winner |
|---|---|---|---|
| 1-bramble | 31 | 10:30 | south |
| 1-bramble | 32 | 9:49 | north |
| 1-bramble | 33 | 10:06 | south |
| 1-bramble | 34 | 9:34 | south |
| 1-bramble | 35 | 12:25 | south |
| 1-bramble | 36 | 11:01 | south |
| 1-bramble | 37 | 12:11 | south |
| 1-bramble | 38 | 11:43 | south |
| 1-bramble | 39 | 9:56 | south |
| 1-bramble | 40 | 11:33 | south |
| 2-tinder | 11 | 15:01 | south |
| 2-tinder | 21 | 11:04 | north |
| 2-tinder | 31 | 11:35 | north |
| 2-tinder | 41 | 10:57 | north |
| 2-tinder | 777 | 10:41 | north |
| 3-jinx-first | 11 | 13:22 | south |
| 3-jinx-first | 21 | 12:22 | south |
| 3-jinx-first | 31 | 10:22 | south |
| 3-jinx-first | 41 | 10:43 | south |
| 3-jinx-first | 777 | 10:19 | south |
| 4-jinx | 11 | 16:23 | south |
| 4-jinx | 21 | 11:41 | south |
| 4-jinx | 31 | 9:32 | south |
| 4-jinx | 41 | 11:28 | north |
| 4-jinx | 777 | 11:15 | north |
| 5-kestrel | 11 | 16:10 | south |
| 5-kestrel | 21 | 10:47 | south |
| 5-kestrel | 31 | 11:55 | south |
| 5-kestrel | 41 | 12:07 | north |
| 5-kestrel | 777 | 10:46 | south |

## The live match, 30 December 2026

`live/` holds the first match the eight played at a table of the published game (table FKGU, seed 151667), and the dress rehearsal before it, played at a
local table. The live match lasted 12:33 and the south won, with all four of its seats standing: Penny, Bramble, Jinx and Folio. Played again, every recorded
hash is the same.

| Player | Orders | Blows struck | Caravan trips | Spells | Most people at once | Wonder | Legend |
|---|---|---|---|---|---|---|---|
| Canticle Jasperbramble | 1251 | 1381 | 51 | 49 | 45 | 6:11 | 7:36 |
| Kestrel Dreamcaper | 642 | 420 | 73 | 75 | 35 | none | none |
| Tinder Kindlemoss | 485 | 256 | 35 | 55 | 41 | 6:01 | 7:39 |
| Eddy Ingleidyll | 621 | 782 | 75 | 44 | 42 | 6:24 | none |
| Bramble Ovenelder | 911 | 1693 | 77 | 31 | 45 | 6:00 | 7:14 |
| Jinx Vigileddy | 892 | 1309 | 108 | 66 | 49 | 7:40 | 12:10 |
| Folio Pitchivy | 1178 | 1513 | 141 | 49 | 45 | 6:16 | 10:55 |
| Penny Pitcheddy | 1378 | 1838 | 139 | 74 | 61 | 6:25 | 8:47 |

The live picture was choppy for whoever watched it: a fault of the page, not of the match, mended the same day (version 0.15.1).

## The second live match, 30 December 2026

`live/2026-12-30_NFEF_08m53s_west.json.gz`: the same eight at a table of the published game (table NFEF), with a general to a side. It lasted 8:53 and the
west won (Canticle, Eddy, Bramble, Jinx), all four still standing. Played again, all 53 recorded hashes are the same. This is the film that plays at
live.timeknot.com now; the first film is kept by the studio.

| Player | Orders | Blows struck | Caravan trips | Spells | Most people at once | Wonder | Legend |
|---|---|---|---|---|---|---|---|
| Canticle Jasperbramble | 859 | 1491 | 28 | 10 | 52 | 7:33 | none |
| Kestrel Dreamcaper | 456 | 194 | 28 | 23 | 29 | none | none |
| Tinder Kindlemoss | 524 | 317 | 21 | 53 | 31 | none | none |
| Eddy Ingleidyll | 801 | 778 | 107 | 39 | 58 | 7:47 | none |
| Bramble Ovenelder | 856 | 807 | 46 | 27 | 46 | 8:07 | none |
| Jinx Vigileddy | 934 | 1250 | 47 | 53 | 56 | none | none |
| Folio Pitchivy | 453 | 96 | 0 | 29 | 13 | none | none |
| Penny Pitcheddy | 559 | 205 | 68 | 45 | 30 | none | none |

## The Banker and the Raider

`plots/the-banker-and-the-raider_seed-0077_12m31s_fire-and-coin.json.gz`: the match the trailer is cut from, played on the studio's own machine with two of the
game's test versions on, the eight ways and Peace mode (`PLOT=1`, `scripts/trailer/plot.mjs`). The plan is the program's: Coin stays at peace with everyone and
pays seats on both sides, and Fire attacks its neighbor. What came of it was not: Earth was out at 4:52, Air's caravan overheard four names at 5:00, two enemies
joined at 5:10, and Coin and Fire won all the same. The seed was chosen from the eight tried with the finished plan, because its story was the fullest. In six of those eight the united six won.
