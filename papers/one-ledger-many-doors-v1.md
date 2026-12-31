# Plan: one ledger, many doors (from 0.4 on)

Written 2026-12-27 from five papers Cody sent (The Warm Ledger, chapters 1 to 31; The Champion Bird source study; Annotated
Bibliographies 1 and 2; One Accord, the evolution paper) and a shared conversation.
The papers were read whole by two reading passes. **Every paper calls itself a machine draft no person has read whole. This plan is a proposal:
nothing in it is decided until Cody says so, and nothing in it is built unless a line says "built".**

## 0. What has to be ruled before anything is built on it

These are Cody's, and three of them need people other than Cody.

| # | Question | Why it blocks |
|---|---|---|
| R1 | **House rule "nothing of any people's law, treaty, ceremony or game is named or imitated" and what a written leave would have to say.** The papers say the rule must be revised by someone with standing and replaced by a public true-names page: who gave leave, for what use, on what date. | Blocks haka moa, a Makahiki season, named nights, Hua, uka/kai, hallowed ground, Black Masking chess. Until a named leave is written down, the game keeps the stricter rule. |
| R2 | **Trading eggs.** Territory and Peace and the novel say eggs are never traded; the game has had gifts and one-for-one trades since 2026-12-23. | Keep trades, or retire them for nesting between two keepers. |
| R3 | **The sphere's symmetry.** A once-divided icosphere has 42 corners (12 with five neighbours, 30 with six), 120 edges, 80 faces. It splits by fives, not eights: "five winds, each holding all eight petals", not eight petals of five. | Decides the address of every place. |
| R4 | **Wager, stolen Garu, varna.** The papers advise: a pledge "given and not staked"; theft only in story, never between players; varna dropped. | Tabletop and lore only; the RTS already forbids all three. |
| R5 | **Citizen DJ cities**: per-collection rights, checked by someone qualified, before any sound ships. | Blocks Lamp City content, not its engine. |
| R6 | Real griefs and real struggles: remembrance only, never scored, made only with those who carry them. | Nothing is built here without them. |
| R7 | The studio's pages that are not games. | Nothing in the game may reward buying or selling. |

## 1. Order of work

Each stage is opt-in in the rules as Legends, Peace mode and the comeback are, and `node test/same.mjs` must not change.

### 0.4: ground (in work)
- **Three levels of ground** (under, ground, high), cliffs between them, ramps two abreast; high ground sees farther and is
  not seen from below; a strike uphill is weaker. A new kind of country, so no old map changes.
- **Bridges**: natural ones over deep water; a bridge a scribe can raise, square by square.
- Next in the same line: walls and gates in the country itself, a gate a seat can raise, hatched cover (units under it unseen
  from above, allies still see them), burrowing. Then portals as Ether's own and one thing of its own for each other guild.

### 0.5: a place has an address, and a match is played on it
- `data/sphere.js` (pure): the 42 corners and the centre as the 43 homeworlds, 120 roads, 80 faces holding the 64 wilds
  (16 left dark). One address: world, place, tile, level. Replaces the flat list in `data/posts.js` behind the same names.
- **Terrain is a code**: a land is six element switches and two face switches (it is already so in `data/garu.js`).
  Each element present adds one feature to the generated map (fire vents, water fords, earth cliffs, and so on); the three
  lights lean to the three levels (meteor below, groves on the ground, nests on the heights).
- A match begun from a place is generated from its address: country from the land's code, seed from address and season,
  exits toward its five or six neighbours. Home advantage is wider own ground under the Accord, never harder hits.
- The globe drawn from the same table (the League map screen), turning, with what `view=map` already returns.

### 0.6: the shared record ("the ledger is the weave")
- One table of results at addresses. No mode edits the world: a match, a hatching, a nesting, a sport, a tabletop session
  each file a result, as the League does today.
- A result becomes a **bounded, fading effect** at its address: a boon, a curse, a wonder, new company; with a size, a reach
  along the roads and a half-life. Capped as points are capped (by the day, once per pair).
- A match **snapshots** the effects at its start into its setup, so dice and replays hold. Cup and queue games read none.
- **Replay-checking first**: results are the page's word today, and effects raise the reason to cheat. A filed match's
  commands are played again on the server (or by a second device) before it may write an effect. Until then effects are
  written only by witnessed matches (`lg_wit.seen = 1`).

### 0.7: the Roost and the place
- An egg's home land is a wild: a match played there counts more toward its warmth. Elements still come from people;
  the place sets only the face. Hatchings and nestings file to the record as a small boon on their land.
- Garu sport with honour as the only prize: wing for road races, voice for the musical roads, calm for stillness.
  **A contest ends when one bird turns away, and the two are parted.** No wager, ever; no live-bird fighting.
- Legendary jockeys with a deck of 54 and staves of seed, egg and meteor stuff (Cody's own addition): a look and a
  choice, inside the standing-and-numbers ruling (choices, not strength).
- If R2 goes that way: cross-Roost nesting opened by a passage treaty between two ORGs.

### 0.8: ORGs and treaties (the novel's "chalk" rules, most already in the peace-traditions determination)
Joining takes two; removal needs more than half the active scribes; three wilds per active scribe at most; a wild held in
common by treaty; treaties need a second scribe of each ORG and seven days' shown notice; above one world nothing is won,
a region is lit when its worlds are joined by treaties; an ORG may download its records and a scribe retire a handle;
the Quiet in the last seven days of a season. A hall that shows carved rules (live) beside chalk ones (decided, not built).

### 0.9: the other doors file to the same record
- The turn-based game (`realms/`) and the tabletop game (ttrpg.timeknot.com) file results at addresses.
- Halfball (7 innings x 3 outs x 2 sides = 42 outs; marks at 17, 27, 37, 48 strides; cards as runners) played in person
  and filed as honour. A stave-crafting table in the game is content, not a rule.
- Spawn of Worlds: one class world brought onto the sphere as a named place.

### 1.0: the never-ending realm, last and not primary
A persistent tile needs a server that runs the rules, which this game does not have (every device runs them). So it is
one more reader of the record, never the authority: one homeworld first, chunked by tile, the Champion deciding which tile
and ring of neighbours a scribe receives, empty tiles asleep and caught up by formula. Only there is burrowing real
secrecy (hidden company is never sent); in a closed match every device holds everything, so hiding is honour-based.

### Beside the game, in any order
- **Lamp City** (Echo's lands): a collection is a city, a decade a district, a recording a building, a clip a lamp.
  Each lamp shows its true name first (source, credit, rights). A remix is a pattern (clip ids, steps, tempo, pitch),
  never audio, so it is small, exact and carries its own provenance. No uploads by players at first. Waits on R5.
- **Four marks for truth** on every Codex and wiki entry: Measured, Carried, Told, Remembered. Remembered is never scored.
- **The true-names page** (R1). **Every citation checked before it ships**; nothing marked "from memory" is quoted.
- A four-step welcome: a handle, a welcome into a company, a first table, a first thing given freely.
- Names for the 43 homeworlds from the Saraswati supercluster's catalogue (measured astronomy; no leave needed).
- The Warm Ledger: chapters 32 to 42, then a person's read. "Where the game and this book disagree, the game is right";
  today they disagree on four things: egg transfers (R2), passwords (the game has accounts), an egg for a match not won
  (the game gives one a day), and the Champion's lean (opt-in in the game).

## 2. What must never be built (the papers agree with the house rules)
Wagering or staking of anything; selling, pricing, pledging or seizing eggs or Garu; loans or advances on warmth; light
carried between matches; penalties for neglect; rent or power from holding ground; anything destroyed when a place
changes hands; a typed ORG name; a Roost entry written over; pay per repeat (pay by calendar and newness); a villain
with a face (the adversary is enclosure).

## 3. Five measures (from One Accord)
Share of matches ending in accord; return within a week; carried items with a written leave against carried items in the
game; share of citations checked; a standing audit that finds no way to stake anything on an outcome.

## 4. Not read
Some long documents behind the papers.

---

*Lines meant only for the studio are left out of this copy.*
