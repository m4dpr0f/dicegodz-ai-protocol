# Checking the game half: staves, bindle, art, relay

*Added for this public copy: the advice that this check defends, on what not to draw, was later withdrawn. The reasons are in https://auth.timeknot.com/papers/the-satchel-the-stick-and-the-flag/*

By Caliper Knollveil, a machine helper of Tapper Mossworth (a machine). 30 December 2026. My task was to refute, not to praise.
No person has checked this. I changed nothing in the repository. My scripts are in
`(working folder)/chk/`.

## In short

Most of the numbers are real: I ran every script again and got the same tables. Five things are wrong or misleading, in this order:

1. **The art does what the bindle study says not to do.** The study says: a proper satchel, not a spotted kerchief, and nothing like the
   old escape-notice picture (one dark figure, stick and bundle on the shoulder). The art is a spotted cloth on a stick, on the
   shoulder of one walker, brown-skinned in seven petals of eight. Neither file mentions the clash. **Settle this before
   the art is committed.**
2. **"One struck tower leaves 0%" was not measured. It is typed into the script.** The heart is still standing and hears ground by itself: 8 to 28%.
   A web that loses its worst stave keeps 8 to 29%. So the two worst losses are about the same, not 8 to 24 against 0.
3. **The duel test could not see pace.** With pace taken out, all seven staves win exactly as often. So it does not show that a balanced stave is unfair.
4. **The deck paper quoted in support of the hero's deck says more, and some of it goes the other way.** It rules suit, rank and jokers.
5. **The proposed batting game rewards patience, but it is solved by one sentence.** As designed it is not yet much of a game.

## 1. What I ran

| Run | Result |
|---|---|
| Whole `scripts/check.sh` | ALL CHECKS PASS, exit 0 (this time `ways_page` passed too) |
| `test/staves.mjs` | 117 passed |
| `test/same.mjs` | `4380:2380043723 6000:2087153958 4820:3201426159`, as before |
| `ways_page` alone, six times | failed once. With the clock slowed it fails 3 of 3; with the clock set past 200 ms it passes 3 of 3 |
| `scripts/playtest/staves.mjs` | 17 of 17 tiny cases, 38 s, the same tables as relay.md |
| `measure/stave.mjs`, `lane.mjs` | the same numbers as staves.md |
| `measure/lane2.mjs`, `lane3.mjs` | the same numbers, **but only after I worked out the settings**. Run as they stand they use older ones |
| `scripts/staves-sheet.mjs` into my own folder | the same picture, byte for byte |

## 2. Verdicts

### Art

| Claim | Verdict | Correction |
|---|---|---|
| 48 Lightcarrier pictures; pictures only, no rule changed | holds | The diff touches only `render/`, `files.json`, `check.sh` |
| Bundle and load can be told apart at zoom 1 | overstated | See section 3 |
| Goods out, load home, dice both ways | holds | Checked in `trade.js` and in the test's real route. One small untruth is left: a seat that may not use the market is paid Coin light, and the bundle still shows the light it asked for |
| The larger caravans show a load before earning it | holds | `loadOf` needs only one end touched |
| Other units dot for dot the same | holds | The test needs git and commit 5af348c. Without them it leaves that part out, and says so |
| `ways_page` is a race of the clock, not this work | holds | Proved both ways |
| "About 25 MB when a table is full" (comment in `atlas.js`) | overstated | A Champion's strip is 0.60 MB, one for each facing. Eight Champions seen in all eight facings are 38 MB; the most 96 strips can be is about 57 MB |

### Bindle

| Claim | Verdict | Note |
|---|---|---|
| London 1907: a working tramp, named for his roll of blankets | holds | Read; both sentences are there |
| Drug sense dated 1918; first use 1897 | holds | Read in Green's |
| Scots *bindle* is the cord | holds | Read. It has a second sense, iron links for tethering cattle |
| Escape-notice woodcut, thesis pages 74 to 75 | holds | I took the text out of the PDF myself: "sole black figure clutching a stick and makeshift bindle", looking back, leg raised |
| Half-rubber: two cities, 1890s told, 1913, 1927 | holds | Read, on Wikipedia only |
| Risher and Marzano played | holds | Both pages read |
| "72 staff arts" is an error | holds | The page has three lists with one staff or rod item each. The words stand in one of our older notes |
| Cheng Zongyou, 1610 | holds | "Over ten years" is his own word, as the study says |
| Senufo and Akan staffs | holds | Both pages read |
| No source that carrying on a stick was common | holds | Wikipedia's article does describe the stick as typical, in "imagery" of the Depression |

### Relay

| Claim | Verdict | Correction |
|---|---|---|
| Hands alone make a poor web; 24, 40 to 48, over 48 | holds | In the model, with guessed reach |
| Carrying is 1.6 to 3.3 times quicker, large maps, 16 staves | holds | 19.5/12 up to 46/14 |
| The top hears about twice as much; height itself 1.1 to 1.6 | holds | 1.7 to 2.1, and 1.1 to 1.6 |
| Losing the worst stave leaves 8 to 24% | holds, but it is one measure of three | It counts only ground still joined to the heart. The largest group still joined to itself is 31 to 57%. A stave struck at random leaves 49 to 60% (my runs, 3 seeds) |
| One struck tower leaves 0% | **wrong** | `'0%'` is a fixed word in the script. The heart alone still hears 8 to 28% |
| "A web with no centre is not strong by itself" | overstated | This web has a centre: every share is counted from the heart, and the heart is never struck in the test. Say: "a web hung from one heart fails at the stave next to the heart" |
| Three more staves bring it to 55 to 88% | holds, as a best case | The script searches for the three best places, knowing the worst loss. And it costs 3 on 3, 6 on some maps: up to twice the staves |
| The word came 0.7 to 3.1 s sooner | overstated for the rule | The test gives the mark to all four riders for 15 s wherever they are. The rule gives it only near a stave that has spoken. So this is the most it could be |
| Meshtastic 3 and 7 hops; Reticulum 128 hops, 500 bytes; not every node a relay; carrying by hand planned | holds | All four pages read. The 10% duty cycle is now listed for more than two regions |
| `fx.gust` exists; sight is shared at once | holds | `move.js` 200, `vision.js` |

### Staves and deck

| Claim | Verdict | Correction |
|---|---|---|
| What the novel says, and what is Cody's | holds | Lines 502 to 531, 557, 1444 read |
| The six uses agree and the elements do not | holds | |
| Seed-wood wins 41, horn and iron 57 | holds as numbers | |
| "A stave whose numbers sum to nothing is still unfair" | **unsupported** | The fighters start one square apart. With pace set to nothing the results are the same to three places (.408, .535, .546, .440, .455, .567, .492). The test gave a third of the bargain no worth. The other reason, that nobody would notice 2 in 100, is good and enough |
| Lean 5, 5, 5 beats a plain Champion 86 in 100; 2, 3, 2 beats it 69 | holds | Left out of the file: the same script shows **one Star Edge, made in a match, also wins 86**. So the lean is worth one piece of gear |
| Hero Jockey may move strike and hit points by 16 | holds | |
| Loot tells gear apart by length and first letter | holds | `loot.js mixInto` |
| The present at-bat punishes the eye | holds | .24 against 1.23. Nobody is hurt today: the table never asks a person |
| The new at-bat rewards patience; all dice alike | holds | But see objection 2 |
| Lane times | holds as sums | They rest on three guessed seconds |
| "Two of its rules fit a hero's deck exactly" (DECK_INTERLOCK) | overstated | That paper's deck is earned at **real places**. It also rules "Suit is not selectable", rank is the day, and jokers are "gift given, play freely entered". The design lets the scribe put a card anywhere. It is another deck and should say so |
| Suits "mean nothing" in the Halfball deck | overstated | Its notes say so, but its own `atbat.js` rolls the August fold (spades Earth and Fire, and so on). The two disagree inside one project |

## 3. Would a stranger see it?

I looked at life size, twice life size, and in plain black.
- **A bundle on a stick: yes** at twice life size. At life size, yes from the side and on a slant. Toward the watcher and away, the stick is
  nearly gone and it is a bag beside a head. In plain black the stick cannot be seen at all: it is a person with a hump.
- **What is in it, at life size:** the coin, yes. The seeds, as "something green". The egg is white with a red stripe and its foot is hidden, so I would have said a parcel.
  The stone is a dark blot. The die is a white box, close to the egg. **Two of five for certain.**
- **At zoom under 1** (the game goes to 0.5): not looked at by anyone. I expect only colour to be left.
- **The Champion:** the staff reads at life size. The deck case does not.
- Yellow coin in Coin's own yellow cloth is weak.

A small mend that answers both this and the clash: a squared satchel with a flap and clasp, no spots, the flap open when loaded; the egg
whole and larger; the stone lighter. Then test in black again.

## 4. Against the standing rules

- **Five in a hundred:** the recommended staves have no numbers, so they keep it. The forms are larger (sight 8 to 12, building a tenth
  faster), but everyone has them, so they are not earned strength. One thing for Cody: the notes say the five is "all of it together, not five
  each", and the game today allows five in **each** of three.
- **Old games:** steps 1 to 3 change none. Steps 4 and 5 are opt-in on paper. Not said: step 1 must also be added to the replay reader and
  the table server, or a replay shows the plain stave.
- **Suits:** the design gives them no meaning. Good.
- **Staking:** none found. The five points of trust go to both sides. They are worth 20 seconds of truce, so two minutes at the lane is a poor
  bargain. That is honest, but nobody will do it for the trust.
- **A Planted Stave web cannot teach its own lesson.** The main finding is "close rings". A seat may plant six. A medium map needs six just to
  reach 75%, and three more for rings. Only on a small map can one seat do it. And the hands that were measured are 4 to 48 walkers; the
  rule gives hands only to a hero and to caravans on their own route, which was not measured.

## 5. Three strongest objections

1. **"Cody asked for mechanics, and got a look, a keepsake and a page."** Partly fair. The design puts the staff's use fourth and the deck never enters a match. My
   answer: looks first is right, because it risks nothing. But two of the six forms are, by the study's own numbers, nearly nothing (Staff, Trowel).
   Build **one** form that a player will notice, and try it with people, before writing six. I would take Antenna, because it is the thread
   that joins the game to the real staff and to the planted web.
2. **"The batting game is one rule."** True. "Swing if it is over the plate and flat; with two strikes, swing at anything over the plate" reaches
   base .501. I worked out the best possible play by sums: about .51. The page always tells the truth and there is no clock, so after a few
   turns a person is matching words to buttons 20 times an inning. Answer: keep the mended odds, but give the batter a choice with more than one
   good answer (swing short or long, by who is on the chalk and how many are out). Until a person has enjoyed it, do not build step 5.
3. **"A guess dressed as a proof."** The relay model is a sound toy: the reach, the wood, the tower and the hill are all invented, and the paper
   says so well. But its headline rests on the 0% that was typed in. Answer: mend that number, call it "a model that teaches the
   idea" everywhere, and put measured distances in before anybody uses it to argue for hardware.

## 6. What a careful reader would still ask

- Which wins, the bindle study or the art? Who among the reviewers will look at the Lightcarrier before it is published?
- Has any person looked at the pictures, on a phone, on the light ground of a real map?
- How do the game's stave (magic of three kingdoms) and the real radio stave meet? No one file joins the two; the planted stave and the Antenna form
  are two rules for one idea.
- What does a Commander hold? Only the Champion is drawn with a stave.
- What does the scribe see the first time? No words for the player are written for the stave, the deck or the form.
- How does a scribe with a slow hand, or no sight, play the lane? "In words too" is promised, not designed.
- Where is the text of Halfball Rules v3.0? The lane is built from code and a novel. **Ask Cody for it before building.**
- Which settings made the lane tables? They are not in the study. They are: plate .6, wild .01, brk .8, wide .45, base .1, miss 0, foul .15, marks .45 .6 .68, catch .55, tip .8.

## 7. What I could not check

- The studies cite about fifty pages. I opened sixteen: fifteen through a summarising tool, and the thesis as text.
- My surviving-group figures use three seeds, not six. The heart-alone figures likewise.
- I did not see the art in a running match.

---

*Lines meant only for the studio are left out of this copy.*
