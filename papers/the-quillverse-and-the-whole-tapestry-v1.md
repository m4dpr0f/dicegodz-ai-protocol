# The Quillverse: game design document, version 2, and the plan for the whole tapestry

27 December 2026. For Cody Lestelle. Written by Claude, a machine, from what is on this laptop and what the public sites show. **A proposal. Nothing in it is decided until Cody says so, and nothing is built unless a line says "built".** No person has read it.

It replaces `GAME_DESIGN_DOCUMENT_v1.md` (the "Rainbow Roads MMORPG" document) as the description of what the games are. It extends `council/PLAN-one-ledger.md`, which stays the plan for the strategy game's own versions.

## 1. What this document is for

Version 1 described one game that did not exist. Since then a dozen things have been built, in four code bases, on at least five hosts, each with its own notes. They agree with each other far more than they agree with version 1. This document says what the Quillverse is now, lists every door into it and how far each is built, names where they disagree, and proposes the order of work that makes them one thing.

## 2. The one idea

Every piece Cody has made says the same thing in a different form: conflict can be played out without anybody being destroyed, and a count can be kept without anybody owing. Halfball's runners are cards on chalk. Spawn of Worlds rewards spending. The strategy game's best ending is the Accord, where every seat still at the table has won. The Roost warms an egg by returning. The Warm Ledger is that idea told as a story.

The design rule that follows, for every door: **count what people do, show the count to the people it is about, and let nothing be owed, bought, staked or taken.**

## 3. What carries over from version 1, and what does not

| Version 1 | Now |
|---|---|
| The eight dice and elements (TEK8), eight petals, the compass | Kept. Cody's fixed facts, in the strategy game's `data/petals.js`, never changed. |
| Forty roads (eight dice by five directions) | Kept, as 43 spaces of the Nexus (the Middle, The Up, The Down, and eight roads of five) beside 64 wilds. The same count runs in the League, the Roblox board and the Atlas. |
| Cryptofae are freed, never made | Kept, and central: a freed Forge node is counted as highly as almost anything. |
| The eight Garu egg questions | Kept, in Book I's exact words. Version 1's appendix words them differently; Book I is right. |
| Three lights (QLX, QLY, QLZ) | Kept as Seed, Egg and Meteor light, **earned in play only and never carried between matches.** |
| Three realms of play: table, screen, field | Kept. They are the doors of section 4. |
| The Forges; Capture the Forges | Kept as Forge nodes in the strategy game and as the Roblox board. |
| Appendix A's advantage cycle (Fire, Earth, Water, Air) | **Replaced** by the wheel of eight (Ether, Air, Fire, Water, Earth, Chaos, Order, Coin; each presses the next). The two disagree; the wheel is what every built game uses. |
| Memecoins as units; market prices as dice modifiers; staking; "battle: stake tokens, winner takes"; road deeds as tokens; a treasury | **Not in any game, and by the house rules never to be.** No crypto mechanics, no wagering, nothing bought or sold. The Roblox design of 17 December already says "nothing about tokens, wallets or markets is carried over". This document makes that the rule for every door. |
| The opposing sides of version 1 | **Not carried.** The built games' adversary is the Silence, and in the book it is enclosure, with no people cast as a side. No people's law, ceremony or game is named or imitated until a written leave says otherwise (Hawaiian names, if leave is given, belong to a later expansion, the Age of Alii). |
| Sixteen-week roadmap beginning with on-chain swaps | Replaced by section 8. |

The wall this document proposes is plain: **no game reads a wallet, a token balance or a price, and no game links a reward to buying or selling.** The strategy game's wallet signs words to recover a handle and does nothing else.

## 4. The doors, as they stand

"Checked" means what was verified in this pass or is recorded in the project notes. Where I could not see inside, it says so.

| Door | What it is | Where | State | Not known or not done |
|---|---|---|---|---|
| **Chicken Jockey Scribe Racer** (Quilltangle: Pixie Parable) | The original typing race; the first spawn | quillverse.org, hosted on Replit | Released and free, by the studio page. | **Its code is not on this laptop and the page could not be read from outside** (it is drawn by script). Its accounts, data and host costs are unknown to me. Some of its art is held back in the strategy game until Cody rules on it. |
| **Pixie Parable: Rise of the Cryptofae** | Real-time strategy where typing is spellcasting; campaign, skirmish, shared tables, queue, the Cup, the Roost, the League, the Workshop | rts.timeknot.com, pp.timeknot.com (Cloudflare Pages, D1, one Worker) | Version 0.4.1 live; about 5,000 automated checks pass | **No person has played 0.3 or 0.4.** |
| **Realms of the Lotus** | Turn-based game in the same world | rts.timeknot.com/realms/ | First build, live | No person has played it; pays nothing into anything. |
| **Dice Godz** | Tabletop character and world builder (the 360° Creator Sphere), quests, rules, printable sheet | ttrpg.timeknot.com | Live, first build; nothing leaves the device | Some rules marked draft for Cody's ruling. Its code is not on this laptop. |
| **MCTopia** | Roblox experience: the Nexus, Rainbow Roads grown by scribing, races, land and charters, a port of the strategy game as a sand table | Roblox; `mctopia-roblox` | Build 0.9.6 "One Board" designed | The port's data is stale against the strategy game since 22 December. It carries none of 0.3 or 0.4. |
| **The Quillverse Vault** | The wiki: worlds, entries that say how they were made, no machine writer | wiki.quillverse.org (Pages, D1) | Live | The Atlas (a globe of the places) is on a preview address only. The newer lore is not in it; the wiki's rule is that Claude seeds none. |
| **Quillverse Live** | Open tables, last matches, guild totals, cheers; watching a table three minutes behind | live.timeknot.com | Live | Empty unless matches are filed. |
| **Halfball** | The street sport, with rulebook 3.0 | whbl.org | Site live | The games list fails to load; the banner still says "Launching Today, December 24, 2025". |
| **SAGA** | Sports and accessible games alliance; the globe that inspired the Atlas | saga.7abcs.com | Live | "Now" marks a season that has passed. Not mine to change. |
| **The studio page** | About twenty games listed, with states | timeknot.com | Live | Lists others I have not seen inside (sccrpg.com, illegalmagic.com, madlibs, crisis, film, nil, 67rpg, the card and deck sites). |
| **The books** | The Warm Ledger (first complete draft), The Champion Bird, two bibliographies, One Accord | TimeKnot Books; `studies/` | Drafts by a machine | No person has read any whole. |

## 5. Where the pieces disagree today

Found in this pass. Each is small alone; together they are why a visitor cannot yet tell these are one world.

1. **Three maps of the same 107 places.** The League's flat map, the Roblox octagon board, and the globe each lay them out differently, and the plan's proposed sphere (42 corners and a centre) is a fourth. None is wrong; none is ruled (R3).
2. **Three sign-ins.** The racer on Replit has its own; the strategy game has League handles with passwords; Roblox has Roblox accounts. XP, eggs and history are kept per door, and in the strategy game partly per browser.
3. **The first Cup's page** still announces 24 December 2026 with no time and no result. Whether it was played is not recorded anywhere I can read.
4. **The book and the code** disagree on what a Champion learns when its keeper's own seat is put out (see the response to The Warm Ledger, section 3). Not yet in the book's note on canon.
5. **The strategy game's notes say "trust the game over the book", the book says the same, and the plan lists four disagreements that are now seven.** The note on canon in the book is the fuller list.
6. **Guild names** are canon since 21 December, printed in the bible and the globe, and still not shown in most of the game itself.
7. **Version 1's egg questions and advantage cycle** are still the ones in the Roblox folder's `Docs/`. A reader who starts there learns the wrong wheel.
8. **Menu pictures in the strategy game** slid out of place whenever "Continue your game" was shown (each picture was tied to a position, not a button). Mended in this pass.
9. **Stale public words:** Halfball's launch banner and games list; the wiki's front page, which a reader without scripts sees as "Opening…".
10. **Machine translations** in two code bases (twelve languages in one, forty-two in the other), made separately, read by no speaker.

## 6. The design: one world, many doors

Five things are shared. Each door keeps its own rules and its own feel.

**One handle.** The League handle (three to seven letters or digits, a password, nothing typed ever shown to others) becomes the name a player carries through every web door. Roblox stays Roblox's, joined only if a player chooses to tie the two. Short codes only in public, everywhere.

**One record.** No door edits the world. Each files a result at a place: a match, a race, a hatching, a tabletop session, a Halfball game. This is the plan's "one ledger" and the book's Chronicle at the size of a world. A result becomes a small, bounded, fading effect at its place. Pay by the calendar and by newness, never per repeat. Results that can move the map are replayed or witnessed first.

**One map.** One table of places with one address each; every picture of it (flat, globe, Roblox board, a printed board) is drawn from that table. The globe is built in the strategy game as of this pass, as a second view of the League's map: it shows who holds each place and a ring where a match is being played now, and choosing a light opens the same card as the flat map, from which a scribe goes to that post. When the sphere's shape is ruled, one function changes.

**One canon, with its making shown.** The wiki is the record of lore; each entry says who made it and with what. Pages drawn from the game's tables (the bible, the Atlas, the League page) say they are drawn and are not entries. The books are drafts until people have read them. Four marks on anything presented as true: measured, carried, told, remembered.

**One set of refusals.** The list in section 9 holds in every door.

**The front door.** quillverse.org should open on the world, not on one game: the globe, and beside it the doors (Race, Strategy, Turns, Table, Field, Roblox, Read, Watch), each with one honest line about its state. timeknot.com stays the studio's page.

### The racer's place in it

Chicken Jockey Scribe Racer is the fastest door: a first game in two minutes. In this design a finished race files a result for the racer's guild at the place they play for, warms eggs as any finished match does, and teaches a Champion by showing up. It needs no new rule in the race itself.

Whether to move it off Replit is a decision I cannot make from here, because I have not seen it. What I can say: everything else web-facing is static pages with small functions on one Cloudflare account, and one host means one sign-in, one deploy and one bill. The safe order is in section 8, stage B, and nothing in it turns Replit off until the new copy has run beside it for a month.

### The persistent world: where it stands

Asked directly, so answered directly. **There is no persistent, always-running world yet.** What exists is the layer under it:

- **Built:** 107 places that ORGs hold by finished matches; posts with garrisons that can be gone to and fought from the map; a live ring on the map wherever a signed-in scribe is playing for the world; seasons; strife and bonds remembered between matches; the Long Game (every filed match over time); open tables, a queue, and watching a table three minutes behind; and now the globe as a way of seeing and choosing all of it.
- **Not built:** a world that goes on while nobody is looking; walking from one place to the next; a match that a second player joins mid-way; a challenger taking the garrison's seat; effects that a result leaves on a place; matches generated from a place's address.
- **Why it is last in the plan:** in this game every device runs the rules and the server is only a clock and a post office. A persistent tile needs something that runs the rules when no device is there. The plan keeps that as one more reader of the shared record and never the authority.

**The globe can be that world's face, and is the right first layer of it.** It needs nothing new to show live play, because it reads what the League already returns. The steps from here, each small: the globe shows open tables and tables that can be watched at their places, so that choosing a light can mean join, watch or challenge; roads between neighbouring places become the way to move; a place's card shows the effects on it; and at the end the persistent realm is the thing one arrives at by coming closer to a light.

## 7. The strategy game's own line

Unchanged from `PLAN-one-ledger.md`, with what this month's play-testing by machine added:

- **0.4.x, now:** the first table of people. Nothing else on this list is worth more. Then what the playtest left: a seat that is out with allies in only watches; three sides stall; opponents ignore the height.
- **Still asked for:** walls and gates in the country and raised by a seat; cover and burrowing; portals as Ether's own and one thing of its own for every other guild; a fuller screen for a desk.
- **0.5** a place has an address and a match is played on it. **0.6** the shared record. **0.7** the Roost and the place, sport with honour as the only prize, jockeys. **0.8** the ORG rules the book calls chalk. **0.9** the other doors file to the record. **1.0** the persistent realm.
- From the book, worth building whatever becomes of it: **a hall of carved and chalk** (one screen listing which rules run and which are only decided), and **the turned-round slate** (every count kept about a player, shown to that player in one place).

## 8. Order of work across the tapestry

**Stage A. People, and telling the truth on every front page (January).**
1. A table of four to eight people plays 0.4.1; their notes replace the machine's.
2. A person reads The Warm Ledger whole.
3. Stale words mended: the Cup page (result or a new date), Halfball's banner and games list, the old design document marked superseded where it lies.
4. Cody's rulings (section 10). Several unblock everything after.
5. Bring the racer's code and the tabletop builder's code onto this machine, read them, and write down what they are. Until then this document is guessing about two of its doors.

**Stage B. One handle, one front door.**
1. The League's sign-in offered as a small shared piece every web door can use.
2. quillverse.org's first screen becomes the world and its doors. The racer stays where it is, one click in.
3. If Cody chooses to move the racer: copy it to Pages beside the rest, run both for a month with the old one as the address of record, compare, then switch the address. Export its data first; turn nothing off before the month is out.
4. The Atlas on the live wiki, reading the same places.

**Stage C. One map.** The sphere ruled (R3); `data/sphere.js`; the globe, the flat map, the wiki's Atlas and the Roblox board all drawn from it; matches generated from a place.

**Stage D. One record.** Replay-checking; results at places with bounded, fading effects; then each door files to it in turn: the racer, the turn-based game, the tabletop builder, Roblox, Halfball played in person.

**Stage E. The Roost and the company.** Eggs and places; Garu sport; jockeys with a deck of fifty-four and staves; the ORG rules; the hall of carved and chalk.

**Stage F. Only with leave, and last.** The Age of Alii (after the culture bearers' written leave); Lamp City (after rights are checked collection by collection); the persistent realm.

## 9. What is never built, in any door

Wagering or staking of anything. Selling, pricing, pledging or seizing eggs or Garu. Loans or advances on warmth. Light carried between matches. Penalties for neglect. Rent or power from holding ground. Anything destroyed when a place changes hands. A typed name shown to other players. A record written over. Pay per repeat. Any reward tied to buying or selling. A language model inside a game. A public read of anything a visitor sends, beyond short codes. A people's law, ceremony or game named or imitated without written leave.

The book adds one plain test for anything that touches value: **nothing can be staked by someone who does not own it.**

## 10. What Cody must rule

From the plan, still open: R2 (keep egg trades, or nesting between keepers), R3 (the sphere's shape), R4 to R7. R1 is answered for now: the stricter rule stays; Hawaiian names wait for the Age of Alii.

New in this document:

| # | Question |
|---|---|
| N1 | Is version 1's token economy retired from every game for good? |
| N2 | One League handle across the web doors? |
| N3 | Does the racer move off Replit, stay, or wait until its code has been read? |
| N4 | quillverse.org's first screen: the world and its doors, or the racer as now? |
| N5 | The Atlas on the live wiki, and as its front page? |
| N6 | When a keeper's own seat is put out, does the Champion still learn for the keeper's element (the code) or not (the book)? |
| N7 | The Warm Ledger: who writes its foreword; and may any of it go on the wiki before a person has read it? |
| N8 | Some of the racer's names and art: keep, change, or ask advice? |

## 11. Risks

- **Nothing made this month has been played by a person.** Every number is a machine's guess.
- **One person and a machine.**
- **The racer depends on a host I cannot see.**
- **Personal data:** email addresses kept on request, "18 and over, or with a guardian" stated.
- **The desktop program is unsigned** and Windows refuses it.
- **The Roblox port drifts** further from the game with every version.
- **Borrowed traditions:** the care taken with one is not yet taken with all.

## 12. How to tell it is working

The plan's five measures (share of matches ending in accord; return within a week; carried items with written leave; citations checked; an audit that finds no way to stake anything), and three for the tapestry: how many doors a returning player has used; how many results were filed from a door other than the strategy game; and how many of the claims on the front pages a stranger could confirm in five minutes.

## 13. What this document rests on, and what it did not see

Read: the strategy game's notes, plan and playtest report; version 1 of the design document; the Roblox project's notes and its One Board design; The Warm Ledger's first complete draft and its critical read; a reading of eleven public pages from outside. **Not seen:** the racer's code or data; the tabletop builder's code; the workspace `docs/` folder with the earlier design papers; the other games on the studio page; anything inside Roblox.

---

*Lines meant only for the studio are left out of this copy.*
