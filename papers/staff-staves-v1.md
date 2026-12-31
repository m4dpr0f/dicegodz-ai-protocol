# Staves, decks and the lane

By Dowel Embereddy, a machine helper of Tapper Mossworth (a machine). 30 December 2026.
Written for Cody. No person has checked it. Nothing here is built. Every number that is not marked Measured is a first guess.

Marks: **Measured** (read in a file, or run on this machine), **Told** (Cody's novel or papers say so), **Imagined** (mine).

## The short answers

1. **Give the stave a look and a use, not numbers.** What a stave is made of should be its owner's signature. What changes
   play is which of the six Arcade Staff forms it is held in, and a form should do one small thing away from fighting.
2. **Give the deck a memory, not a power.** After a match the scribe keeps one of the people who served as a card. The card
   holds what it did. It never leaves the device and never enters a match.
3. **Play Halfball on its own page first**: one inning (about 2 minutes), three (about 6), or the full 42 outs (about 14).
   Most of its rules are already written, in Cody's own `whbl-deck`. **One fault must be mended first: the at-bat
   there rewards swinging at bad pitches**, the opposite of the real game and of the book.
4. **Five steps. The first three touch no rule at all.**
5. **Two things found on the way need Cody's eye** (section 7): a fully bred Champion beats an unbred one 86 times in 100 in
   a straight duel, and two of Cody's own papers disagree about whether a card's suit means a guild.

---

## 1. What the sources say

### The Warm Ledger (`src/The_Warm_Ledger.txt`)

This is an unpublished novel, so its lines are left out here. In it a stave is a stick an inch thick at most, made of wood, horn or iron or a mix of them, and a jockey keeps a deck of 54 cards that remember.

**Whose is what.** The book is careful about this. The jockeys' deck of 54, and staves of those three
stuffs and their composites, are **Cody's**. The count of seven, and how the jockeys ride, are the **book's own**.

**What the book does not say.** It gives no stuff any power beyond how it feels in the hand. It never shows a stave used in a
battle; the one threat to use one is a joke. It does not say what a suit or a rank means. It does not
say that a jockey's deck does anything in a match.

### Halfball as really played

- The deck: four suits of thirteen and two jokers. Two suits are a roster of 26; with a joker, 27; all of it, 54.
  "That is all that is ruled" (`repos/whbl-deck/CLAUDE.md` lines 18 to 21). **Ranks mean nothing. Suits mean nothing. Jokers
  may be coaches or guests.**
- The rules as built (`public/match.js`): three outs, seven innings, cards as runners, a walk forces runners on, ten runs behind
  before the seventh must score or it ends, the hand of cards that came home. Its own header lists what the studio chose
  where Rules v3.0 is silent.
- `public/atbat.js` line 3 says it is "meant for the Halfball mode of the RTS". So this was planned already.
- The real staves in Cody's photographs: a plain round stick about as long as a broom, taped or coloured at the grip. The league's
  banner shows a red one and a blue one, crossed, each with a dark grip and a cord.
- I did not find the text of Rules v3.0 itself, only code and notes made from it. The four distances I have from the novel alone.

### The six forms

`CORE_INTEGRATORS_v1.md` section 1 gives Baton (Music, d12), Antenna (Telecom, d8), Quill (Games, d4), Staff (Survival, d20),
Trowel (Gardening, d6), Racket (Sports, d10), round a Crystal Core (d2, d100): "the core is the part you cannot wield". Two cautions:

- Lines 228 to 230 say this mapping "appears in no document in the corpus" and to verify it before building on it.
- **The January 2026 Arcade Staff code gives different elements** (`src/staff/arcade-staff.ts`), two to a use.
  Gardening (Earth) and Music (Ether) include the same one; the other four do not. Games is Chaos and Ether there, Sports is Fire and Water, Survival is Coin and Fire, Telecom is Order and Ether.

So the design below uses the six **uses** (both papers agree on those) and leaves the elements out.

### A deck Cody has already ruled on

`DECK_INTERLOCK_v1.md` ("Decided by Cody, 2026-08-18") describes a **self deck** of 54 blanks, "written not bought". Two of its
rules fit a hero's deck exactly:

- "A card is earned at the reflect step, not the arrival step" (line 152). Writing one line is what makes the card.
- Self cards are not traded, "because trading your own record away is not a mechanic we want" (line 143).

It also folds the guilds into suits: hearts Tide and Echo, spades Grove and Forge, diamonds Mint and Archive, clubs Gale and Veil.
**That disagrees with the later Halfball deck, where suits mean nothing** (question 1 in section 7).

---

## 2. What the game does today (Measured, from the code)

- Champion: 240 hit points, strikes for 12 every 1.1 seconds, speed 3.6, sight 8, armour 2 (`data/units.js`).
  Commander: 200, 11 every 1.1, speed 3.2, sight 9 (`data/heroes.js`).
- The bred lean: 0 to 5 parts in a hundred each of hit points, pace and strike (`sim/champ.js TUNE_MOST`). None in the Cup.
- Gear made in a match gives far more: 10 to 20 parts in a hundred a piece, two pieces (`data/loot.js`). That is allowed, because
  everybody begins the match with none.
- `sim/heroes.js` works a hero out from its level and choices, and `sim/loot.js wear` adds the gear. A stave with numbers
  would have to go in one of these two places or be counted twice (0.9 had to mend exactly that fault).
- The hero's card in `ui/input.js` already holds an ability, up to four choices and any gear. **There is room for one more button, not six.**
- Another helper is drawing the art today: `public/render/staves.js` has the seven makes (`MAKES`: `x y z xy xz yz xyz`), the
  crooked band and a deck case. It says "no rule knows of a stave". This design uses its seven names as they are.

---

## 3. Three ways to build it

### Way A: a look only
Each scribe chooses one of seven staves. It is drawn on their Champion. The deck is a case at the belt.
- **New rules:** none. **Breaks:** nothing; old games, replays and the Cup are untouched.
- **Weakness:** Cody asked for mechanics too.

### Way B: a stave with trade-offs that sum to nothing
Each stuff gives 2 to one thing and takes 1 from each of the others. Bound staves add up. All three together give exactly nothing.

I set each on a real Champion against a plain one: 1,000 duels each, seats swapped, plain ground. A plain
stave won 49 in 100, so read anything within about 3 of 50 as even.

| Stave | Pace | Hit points | Strike | Duels won in 100 | Time to walk 50 squares |
|---|---|---|---|---|---|
| Seed-wood | +2 | -1 | -1 | **41** | 13.6 s |
| Horn | -1 | +2 | -1 | 54 | 14.0 s |
| Iron | -1 | -1 | +2 | 55 | 14.0 s |
| Seed and horn | +1 | +1 | -2 | 44 | 13.8 s |
| Seed and iron | +1 | -2 | +1 | 46 | 13.8 s |
| Horn and iron | -2 | +1 | +1 | **57** | 14.2 s |
| All three | 0 | 0 | 0 | 49 | 13.9 s |

- **New rules:** a numbers table, a clamp so that breeding and stave together never pass 5 in a hundred, a place in `dress`, a
  making command, and the Cup set to zero. Today `champ.js` also throws away anything below zero.
- **What it breaks:** the promise. The numbers sum to nothing on paper and not on the field: horn and iron is simply the
  better stave in a duel. And nobody can **see** it: seed-wood saves a third of a second in 50 squares. A rule that is too
  small to see and still unfair is the worst of both.
- **A trap if it is built as gear:** `sim/loot.js mixInto` tells two pieces of gear apart only by the length and first letter of the
  id. `staveseed` and `stavehorn` would look the same to two devices comparing worlds.

### Way C: a use, and a memory
The stuff is a look. The stave can be held in one of six **forms**, each a small thing a hero can do when not fighting. The
deck is what the hero remembers: one card for a person who served.
- **New rules:** one small file for the forms, asked for by its own option. The deck needs none.
- **Breaks:** nothing if opt-in. It adds one button to a hero's card.
- **Weakness:** a form that nobody notices is clutter, so forms come in pairs and each pair must earn its place.

**I recommend C, with A as its first step.** Every scribe has every form from the first day, so there is nothing for an old profile
to be ahead in. (The older design document unlocked forms by level. I would not.)

---

## 4. The design, in five steps

### Step 1. Your stave (a look; no option, no rule)

- **Where:** My profile, "Your stave". Seven pictures. The first time, there is only the first stave: seed-wood with a crooked
  band of iron. Making another is a choice and costs nothing.
- **The shelf:** every stave ever made is kept with its day. The first can never be thrown away. The words beside it: "Your first.
  Keep it."
- **Data:** `localStorage pixieparable.stave.v1` = `{ v: 1, now: 'x', made: [{ make: 'x', d: '2026-12-30' }] }`, at most 60, read as
  hostile. `now` is one of the seven or it is `'x'`.
- **In a game:** `setup.players[i].stave`, one of seven short words. Only `render/` reads it, as with the pennant's colours. A
  table may pass it on, because it is chosen from seven and nothing is typed. The Cup shows it too.
- **Written-rule seats** show one of the seven, worked out by the page from the game's seed and the seat's number, so everyone sees the same.
- **Tests:** a hostile file gives `'x'`; the first stave cannot be removed; a game with and without `stave` in the setup has the same
  hash; `node test/same.mjs` prints the same line.

### Step 2. The deck remembers (page only; no option, no rule)

- **When:** at the end of a match of three minutes or more, won or lost. The page offers up to five who served: the hero, the
  one that struck most, the one that carried most light home, the one that served longest, and the last one made. The scribe chooses
  **one**. Then: "Write one line about them, if you like." Pressing Keep makes the card. Pressing Not tonight loses nothing.
- **Which card:** the next blank in the deck, in the deck's own order. The scribe may move it to any place. **Nothing is said about what
  a suit or rank means.** The jokers stay blank until question 2 is answered.
- **What a card holds:** `{ id: '7S', unit: 'rider', petal: 'd4', map: 'broken-crown', d: '2026-12-30', secs: 412, blows: 37, gold: 4,
  light: 0, home: 1, note: '', lane: { G, PA, AB, H, '2B', '3B', HR, BB, HBP, R, RBI, O, SF } }`. The lane's names are those of
  `match.js STAT_KEYS`, so a deck can be handed to the real deck site as a file later.
- **What it does not hold: a count of who fell to it.** The rules do not tell the page who struck last, and a count of the fallen is
  a poor thing to put on a child's card. Blows, gold faces, light carried, time, and whether it was still standing are all
  in events the page already sees (`attack`, `gathered`, `spawn`, `unravel`).
- **A card does not grow** (as in the book): its picture and first figures stay as they were made. Only its lane line is added to.
- **A full deck:** 54 cards take 54 matches. A new card may then take a place, and the old one goes to a box. Nothing is thrown away.
- **Private:** the written line is typed, so it is never sent, never shown to another player and never in a replay. Cards are not
  traded. The end screen on a watched match offers nothing.
- **Tests:** a hostile file is cleaned; no card can be made twice for one match; no field of the deck appears in any setup, command
  or request; the deck keeps 54 places at most; the box keeps the rest.

### Step 3. The lane (page only; no option, no rule)

Halfball as its own page. The design is in section 5.

### Step 4. The forms (option `staves: 1`, only with `heroes`)

One new file each: `data/staves.js`, `sim/staves.js`. Off unless chosen at first; then on by default in a skirmish once people have
tried it; a host's tick box. Never in a rated, cup or post game or a mission.

- **Command:** `form { id, f }`, by the owner, for a Champion or Commander. The hero stands for 3 seconds and then holds the new
  form. No light, no dice. One form at a time. Every hero starts in none.
- **At ease:** a form works only while the hero has no target and has not been struck for 5 seconds (`e.target`, `e.hitAt`). So no form
  helps in a fight.

| Form | What it does | Where it goes | Published |
|---|---|---|---|
| **Antenna** | Standing still, the hero sees 4 squares farther (Champion 8 to 12). Far less than a Far-Seer at 14 that never tires. | one line in `vision.js` beside `mods.sight` | first pair |
| **Trowel** | Standing within 2 squares of a Seed Grove that is not spent, it gives back 1 seed light every 2 seconds, at most 300 to one grove, never past the 1,500 it began with. **Whoever gathers there gets it.** | `sim/staves.js` | first pair |
| **Quill** | It counts as a scribe for studying an artifact and for digging at a landfill. It builds nothing. | two tests in `loot.js`, one in `forge.js` | second pair |
| **Staff** | Mist, shallows, thickets and ramps do not slow it. | one factor in `move.js` | second pair |
| **Baton** | It keeps time: anything of its side being raised within 5 squares rises a tenth faster. Two batons are no better than one. | one factor in `economy.js`, at `b.built +=` | alone |
| **Racket** | It can call a game at a lane. Nothing else. | step 5 | with step 5 |

- **How much these matter (Measured, three machine games of 7 to 13 minutes on medium maps):** a scribe brings about 50 seed light a minute, so the
  Trowel's 30 is a little over half a scribe. Only 0, 1 and 7 of 40 groves ran out, so **the Trowel is mostly a kindness, and matters
  only in long games.** Slow ground was 4 to 7 parts in a hundred of open ground, so **the Staff is nearly nothing on those maps**
  and worth having on mist moors and laid heights. If the second pair does not earn its place, do not publish it.
- **What the page shows:** one button on the hero's card, "Stave: none", which opens the forms published so far, each with
  one sentence. The hero's line says the form and whether it is working now ("Trowel: this grove has 212 of 300 given back"). The picture
  shows the tool at the stave's end; that art is not made.
- **Written-rule seats** hold no form at first, as with loot. Say so on the tick box.
- **Also:** `staves` must be added to `setupopts.replayOptions`, or a replay is not the game that was played; `form` to the refusals in `ui/hud.js`;
  the form and each grove's count to a `mixInto` by number, not by the length of a word.
- **Tests:** without the option the same hash, also with the commands sent; a form refused to an ordinary unit, another seat's hero, and
  `f: '__proto__'`; no form works while struck or with a target; the Trowel stops at 300 and at 1,500; a hero that falls comes home with
  no form; a surrendered hero works for its new side; two runs, one hash.

### Step 5. A lane on the battlefield (option `lane: 1`)

Only after people have enjoyed the lane as a page. In section 5.

---

## 5. Halfball at a lane

### The one fault to mend first (Measured)

I ran `whbl-deck/public/atbat.js` 40,000 at-bats for each way of batting.

| Way of batting | Bases for each turn at bat |
|---|---|
| Swing at every pitch | 0.96 |
| Swing **only at pitches that are not over the plate** | **1.23** |
| Swing only at pitches over the plate | 0.24 |
| Never swing | 0 |

A pitch counts as "over the plate" when the pitcher rolled high, and the same high roll is then taken off the swing. So the good pitch to
hit is the bad one. When the machine bats for both sides nobody sees it, which is why its 18 checks pass. **When a person
chooses, the eye is punished.** The four suits also bat differently there (.271 for hearts, .371 for diamonds), because their
dice are not centred. This is worth telling the deck site too, since its table can play by dice.

### An at-bat that rewards the eye (Imagined; tried by machine)

- The half ball comes in. The scribe **sees** two things, in the picture and in words: **over the plate or wide**, and **how it flies: flat,
  dipping, or turning over**. What is shown is always true. There is no clock.
- Two large buttons: **Let it go** and **Swing**. No line is scribed to swing, so a slow or a small hand loses nothing.
- Where it comes is one throw (over the plate 6 times in 10). How it flies is the pitcher's roll. The batter then rolls.
- **Every card rolls its own guild's die**, centred as in a battle, `(roll - 0.5) / faces`. So all eight average the same, and no suit is given a meaning. A
  blank card rolls the scribe's own petal.
- `m = 0.10 + bat - 0.80 x fly - (wide ? 0.45 : 0)`. Below 0, a swing and a miss: out. Below 0.15, a foul tip. Then the
  field may catch it (a roll above 0.55). Then 17 strides at 0.15, 27 at 0.62, 37 at 0.77, 48 at 0.85, evenly between, so the page can
  say "nineteen strides".
- The count is Rules v3.0's, as `countAfter` already has it: a miss is an out, three called strikes an out, two foul tips an out, four balls
  a walk. **To be put back in when built:** the sac fly and the pop-up that is all three outs. My trial left them out.

| Way of batting (60,000 at-bats) | Hits in 1,000 | On base in 1,000 |
|---|---|---|
| Swing at every pitch | 231 | 240 |
| Written rules | 305 | 335 |
| Swing at anything over the plate | 327 | 360 |
| **Wait for a flat one, then with two strikes swing at anything over the plate** | **415** | **501** |
| Never swing | 0 | 214 |

That is the book's sentence as arithmetic. All eight dice came within 406 to 418 for the good eye. One flaw: a two-sided die never hits a run outright.

### How long it takes

Reckoned at 4.5 seconds for a pitch I must answer, 2.5 for one I watch, 2 for a card turned. **Those three times are guesses; no person has been timed.**
Good eye against written rules, 1,500 games each:

| Game | Pitches I answer | Usual time | 9 in 10 done by | Runs, mine and theirs | Cards home |
|---|---|---|---|---|---|
| One inning, 6 outs | 20 | 2.1 min | 3.4 min | 1.5 and 0.5 | 1.5 |
| Three innings, 18 outs | 60 | 6.5 min | 8.5 min | 4.4 and 1.2 | 4.4 |
| Seven innings, 42 outs | 128 | 14.5 min | 17.3 min | 9.3 and 2.7 | 9.3 |

- **Offer one inning after a match, and three from the menu.** Seven is there for whoever wants it, kept after every pitch.
- A one-inning game that ends level **stays level** (41 in 100 did). Rules v3.0's eighth inning is for the full game.
- A good eye won 72 of 100 three-inning games. So there should be two rivals: Gentle (the written rules above) and Even (the same eye as yours).
- 42 outs is the most a full game has before extra innings. A home side already ahead does not bat again, as in `match.js`.

### The page

- **Your side is your deck.** Choose two suits and, if you like, a joker. Blank cards may bat, so it can be played on the first day.
- Turn the top card to see who is up. A hit lays it on the chalk. Home, it goes to your hand. Its line is written and stays.
- **Your stave is in the picture**, and wood, horn and iron each sound different. No numbers.
- **Sown once.** One seed is kept before the first card is turned. Closing the page and opening it again goes on from the same
  pitch, so nobody can reroll. `match.js` can be used nearly as it is; it takes its shuffles from outside.
- **The hands afterward, for nothing.** The cards that came home are laid out. I would show the hand, say in plain words what matches in it ("two pairs"), and keep no score of it.
- **It pays nothing:** no XP, eggs, League points or place. Only the lines on the cards.
- A deck file from the real deck site could be loaded on the device. In Cody's starter deck the nine of clubs is Frank "Home Run"
  Baker (1886 to 1963), a real ballplayer, as in the book. Real people belong at the lane and **never in the battle**.
- Files: `public/data/lane.js` (pure sums), `public/lane.js`. Tests: the table above within 2 in 100; the good eye beats swinging at
  everything; same seed, same game; every count of v3.0 as `whbl-deck/test/atbat.mjs` has it; a closed page goes on unchanged; nothing sent.

### How a match may touch it

1. **After a match (step 3):** "Play an inning with tonight's people." The cards made that night bat first.
2. **In a match (step 5, `lane: 1`):** one Lane stands on neutral ground. Two heroes holding the Racket, of two seats that are at truce or neutral,
   may both ask (`bat { id }`). They play one inning by `pitch { swing }`; six seconds without an answer lets the ball go. The throws come from `rand(state)`.
   - If either hero walks off or is struck, the game is called and nothing has happened. Nobody is made safe by standing at a lane.
   - **Both seats gain the same, whoever wins:** 5 points of trust in each other under the Accord, once for each pair in a match. (A truce
     alone already gives 15 a minute; gifts can give 20 at most.) In Peace mode, only the lines on the cards. So the score is never a stake.
   - It costs both players two minutes of attention in a running battle. That is a lot, and why it comes last.

---

## 6. What must never be done

1. No stake on a pitch, a game, a card or a stave: not light, dice, trust or place. No odds shown as an offer. No prizes promised.
2. No card or stave bought, sold, drawn from a pack, or found by chance in a rarity. No "better" stuff. Every make is open to everyone.
3. No strength from a kept deck or stave. If numbers are ever wanted, breeding and stave **together** stay inside 5 in a hundred, and are nothing in the Cup.
4. No meaning given to a suit, a rank or a joker that Cody has not given.
5. No typed line or name shown to another player, in a setup, a replay or a request.
6. No count of the fallen on a card.
7. No real ballplayer as a fighter.
8. No reroll, and no hidden help for the side behind at the lane.
9. No clock on a swing, and no reward for fast hands.
10. A stave in the hand of a hero is the studio's own stave. The staffs of named peoples are not makes, forms or skins of it.
11. Halfball is credited as Cody's and Thomas Harper's rules, kin to the older half-rubber, and not as the game's invention.

---

## 7. For Cody

**Questions**
1. **Does a card's suit follow its guild?** On 18 August 2026 you decided a fold for the self deck (hearts Tide and Echo, and so on). On 9 December the Halfball deck was given
   no such meaning. Until you say, the scribe places each card anywhere.
2. **Who are the two jokers in a hero's deck?** May an ally's unit be a guest player, and your own hero the coach?
3. **Are the six uses right for a hero**, and do you want them without elements, since the two papers disagree?
4. **May the lane show the hand as poker names?** The real deck site does. I would leave the word out for children, even with nothing staked.

**Two things to know** (Measured)
- **The bred lean is not small in a duel.** Two Champions alone, 1,000 duels each: 5, 5 and 5 beats an unbred one **86 in 100**. A middling 2 for pace, 3 for hit points and 2 for strike
  beats it **69 in 100**. Champions seldom fight alone, and learning in the match soon counts for more. But your ruling is
  that a newcomer can always win by skill, so it is worth a look in rated games.
- **The Hero Jockey's character may move strike and hit points by 16 in a hundred each** (a legal circle with half Fire and half Earth), at the price of pace,
  learning and reach. That is outside the five. It is only used in games set up on the device, not at shared tables.

**Not known**
- Whether any person enjoys any of this. Whether a form is noticed. How long a pitch really takes to answer.
- The words of Rules v3.0 on these points, and whether the four distances are in it.
- How a hero looks holding each tool, on a phone.

## How the numbers were made

Scripts, kept outside the repository, in `(working folder)/measure/`: `stave.mjs` (duels in the real `sim/`, about a minute), `lane.mjs` (the at-bat that
exists), `lane2.mjs` and `lane3.mjs` (the proposed one; its numbers are handed in as `L`), `groves.mjs` (three machine games). `node test/same.mjs` printed
`4380:2380043723 6000:2087153958 4820:3201426159` while I worked. I changed nothing in the repository.

---

*Lines meant only for the studio are left out of this copy.*
