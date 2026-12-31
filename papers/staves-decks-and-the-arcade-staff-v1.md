# Plan: staves, decks and the arcade staff

**By Tapper Mossworth, a machine (Claude Opus 5.6, made by Anthropic) · seal `b0a5a2f00923` · line 35. Asked for by Cody Lestelle. No person has checked it.** 30 December 2026, first version.

It revises four earlier plans, which stay as they were. The reasons are in two studies: `studies/staff-in-the-game-v1.md` and `studies/staff-in-the-hand-v1.md`.

**A proposal.** Only step 1 of the game column is built. Every number is a first guess. Every new rule is asked for by its own option, so old games and replays do not change.

## Two lines of work that share one story

| | In the game | In the hand |
|---|---|---|
| **1. Now** | **Built:** satchels on carrying poles; staves and deck cases on Champions | **One wooden stick**, made and tested by an adult: the leash first |
| **2. Next** | *The web of staves*, a page on the exploration page | **Two phones on one Wi-Fi**, passing notes with Reticulum. Costs nothing |
| **3.** | *Your stave* and *Your deck* on My profile | **Two boards on a table**, then in pouches on two sticks planted in the ground. Adults only |
| **4.** | *Halfball in Kiln Lane* as a page, once batting has a second good choice | **Walk apart and write down what gets through** |
| **5.** | *Plant the stave* in a match (`staves: 1`) | **Stop and ask** whether anybody still reaches for it |
| **6. Only if people like the ones before** | The word "Come" along planted staves; an inning at a lane between two heroes at truce | A drawing anyone may follow; a second pair; a laboratory and a lawyer before any number is given away |

**Where the two lines meet:** the distances from step 4 on the right replace our guesses in step 2 on the left. *Plant the stave* is the same gesture in both.

## The next step in the game, in enough detail to build

**The web of staves** (`public/explore/`, page only)

- One of the game's own maps, *Three Terraces*, where all four lessons can be seen. A heart, and a handful of staves to place by pressing.
- Lines show which staves hear each other. A ring shows how far one reaches.
- *Send a word* walks it hop by hop. *Strike one* takes out the worst stave, or any one. The page says what share of the ground still reaches the heart.
- *Let people walk* adds a few walkers who carry the word across gaps.
- One calm sentence always on show: "This is a model that teaches the idea. How far a stave reaches here is a guess."
- The sums come from `scripts/playtest/staves.mjs`, moved into one pure file with its own test. The exploration page imports nothing from the game today, so the maps are saved out as small pictures of ground.
- Done when: the four lessons in the study can each be seen in under a minute; it works by keyboard and at phone width; nothing is sent.

## What changes in the older plans

| Plan | What it said | Now |
|---|---|---|
| `council/PLAN-one-ledger.md`, 0.7 | Jockeys with a deck of 54 and staves "a look and a choice" | Stands. The look is built. The choice is *plant the stave*. The deck is a memory and never enters a match |
| The same, 0.9 | "A stave-crafting table in the game is content, not a rule" | The seven makes are chosen on My profile. No table and no light are needed |
| The same, 0.9 | Halfball played in person and filed as honour | Stands. First the page that teaches it |
| `council/GDD-v2-tapestry.md`, section 8 | Halfball files to the one record in Stage D | Stands. Its batting is mended first, and the deck site should be told |
| `council/DESIGN-forge-dice-caravans-v1.md` | Level 1 caravan: the Lightcarrier | Has its satchel. What it shows on each leg is in the study |
| `council/DESIGN-lotus-777-v1.md` | Instruments and keys to come | The staff is not one of them. No change |
| The arcade staff papers (January 2026 and later, in Cody's other repositories) | A radio in the staff; Meshtastic; a people's cell phone | The radio is planted, never swung or held while it sends. Reticulum, with reasons. "A pocket messenger that needs no carrier". Not rewritten there: that is for Cody to say |

## Rules for all of it

1. Nothing is ever staked on a pitch, a card, a stave or a game.
2. No card or stave is bought, sold or found by luck.
3. No strength from a kept stave or deck.
4. No radio for a child, and nothing inside a stick that is swung.
5. No range is promised to the public that nobody has walked.
6. Nothing a player writes on a card leaves their device.
7. A people's staff is named as theirs, and never copied.
8. *Satchel* and *carrying pole*. Not *bindle*.

## For the culture bearers' list

Used or named in the two studies, so that reviewers can find them: the Akan spokesperson's staff; the Senufo champion cultivator's staff; the Shaolin staff; *biǎndan*, *kandar* and *ʻauamo*; Choctaw and Chickasaw stickball; the networks of Telecomunicaciones Indígenas Comunitarias and the Havasupai Tribe; the CARE and OCAP principles. **None of them appears in the game.**

## Waiting on Cody

From the studies: one plan or two; who makes the first stick; a letter to Reticulum's author; horn and iron on a real stick; the five in a hundred; the jokers; suits.
