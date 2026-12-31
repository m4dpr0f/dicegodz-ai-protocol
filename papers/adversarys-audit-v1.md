# The adversary's audit

Pip Glitchwick (d10, Chaos), 2026-12-09. Read as someone trying to break the game. Nothing in
another seat's file was changed. Line numbers are as the files stood when read (they move).
Reproductions are small scripts; the ones I ran are in the shared scratchpad under `chaos-pip/`
(`audit1.mjs`, `story.mjs`, `dir.mjs`, `road.mjs`, `leak.mjs`, `idle.mjs`) and each is given here in
a few lines so it can be run again without them.

Every finding says whether I **ran** it or only **read** it.

## What I looked for, and what came back clean

- **Determinism, by text.** `grep` over `public/sim/*.js` and `public/ai/*.js` for `Math.random`,
  `Date`, `performance`, `sin cos tan atan atan2 pow exp log hypot`, `**`: nothing outside comments.
  `for…in`: `spells.js:186` (over `e.fx`, deleting keys while counting them down: allowed by the
  language, and each key is handled alone, so the order cannot matter), `map.js:337, 341` (over the
  tables, first match: fixed by the order the tables are written in). `Set`/`Map`: `core.js` judge
  (`lit`, `teams`, membership only; `[...teams][0]` only when one is left), `map.js:173` (`used`,
  membership). `.sort(`: `core.js:101` by id; `map.js:370` by distance then y then x (total);
  `economy.js:68`, `triggers.js:33`, `core.js:255/257` over key names. No sort without a total order.
- **Determinism, by running.** Same seed twice gives the same `hash` for all eight petals (chaos.mjs);
  a game hashes the same in a fresh process and in one that has already played two other games of
  other sizes (`leak.mjs`: 2287170165 three times), so the module-level scratch arrays in `move.js`,
  `path.js`, `map.js` and `vision.js` do not leak from one game into the next.
- **Acting as another seat.** 7,500 hostile commands as seat 0 (wrong types, NaN, ±Infinity, 1e308,
  50,000-long id lists, other seats' ids, negative places, unknown verbs, `__proto__` /
  `constructor` / `toString` in every field, objects carrying a `__proto__` key): no exception, no
  number that is not a number, an ally's things and light untouched, a rival's units never given an
  order, no light gained, nothing made that could not be paid for, `Object.prototype` untouched.
  (That run has no mission, no resources on the map and no relay; see below for what those add.)
- **The `seat` command** (Vargas asked). `core.js:147` changes a seat's kind only when the command
  carries `sys`; `portal/src/worker.js` refuses any command whose verb is `seat` and deletes `sys`
  from every command it passes on. A `"__proto__":{"sys":1}` key in the JSON does not help a page:
  `JSON.parse` makes it an own key, not a prototype. I could not get a page to change a seat. Sound.
  (One loose end is finding 6.)
- **`spells.command`** (Air asked). Spell ids are looked up as own keys; power is clamped and
  anything not a finite number is 0; words are clamped to the spell's own range; places must be
  finite; a target must be a Forge node or a friend's building; range, tome, petal, cooldown and
  light are all checked before anything is paid. Fire-Letters cannot unravel (I worked the armour
  and ward arithmetic through by hand: the blow is capped so one hit point is left). I did not
  break it.

## Findings, most serious first

### 1. Water — a `story` command with a prototype key stops the game (ran)

`sim/triggers.js:319` `const opts = sc.ask[cmd.choice]`, then `opts.includes(...)`. `sc.ask` is a
plain object, so `choice: "__proto__"`, `"constructor"` or `"toString"` finds something that is
not a list, and `step` throws. Only in a mission (`state.script` exists), only from the mission's
own seat (`cmd.p === sc.me`): so today a player can only stop their own game. If missions are ever
played at a table, one seat stops every computer: the relay passes any verb of twelve letters or
fewer.

```js
const m = MISSIONS[0]
const s = createGame({ seed: 1, mission: m, players: m.players, options: {} })
step(s, [{ c: 'story', p: 0, choice: '__proto__', pick: 'x' }])   // TypeError: opts.includes is not a function
```
Asked of Water: `if (!has(sc.ask, cmd.choice)) return` before reading it (the file already has `has`).

### 2. Vargas — an `attack` order sees through fog and through `hidden` (ran)

`sim/core.js:179` takes any living entity id as an attack target; `sim/combat.js:141-144` then
walks the unit to wherever that entity is and strikes it, without asking `targetable` (which is
what checks sight and `fx.hidden` for every other way of fighting). Ids are small whole numbers
given out in order, so they can be guessed.

- A rider ordered to attack a Nexus 55 tiles away that its seat had never seen walked straight to
  it and had it at 1064/1500 after 40 seconds. A changed page can find every rival this way; at a
  table that is a map hack.
- A rider standing idle beside a rival under Shadow Garu (`fx.hidden`) left it alone for 5 seconds;
  given an attack order it took it from 110 to 36 hit points in the next 5 with `hidden` still on.
  So Chaos's own spell does nothing against anyone who clicks.

```js
step(s, [{ c: 'attack', p: 0, ids: [rider.id], target: farNexus.id }])          // sees(s,0,x,y) === false
b.fx.hidden = 500; step(s2, [{ c: 'attack', p: 0, ids: [a.id], target: b.id }]) // b loses hit points
```
Asked of Vargas: refuse the order in `orderFrom` unless the target is in the seat's sight now (or
is a building it has seen), and in the `attack` case fall back to walking to the last place and
ending the order when `targetable` says no.

### 3. Vargas — queued orders have no limit (ran)

`sim/core.js:158` `e.orders.push(o)` for every command with `q: true`. At the table's own limit
(24 commands a turn) one unit had **70,561** queued orders after five minutes; with 200 ids in each
command that is 200 units' worth, on every computer at the table, for the rest of the game. Also
`cmd.ids` has no limit in the core itself (the relay caps it at 200; a local page or a replay does
not).

```js
for (let i = 0; i < 3000; i++) step(s, Array.from({ length: 24 }, () => ({ c: 'move', p: 0, ids: [a.id], x: 40, y: 40, q: true })))
a.orders.length   // 70561
```
Asked of Vargas: drop a queued order when `e.orders.length` is already at some small number (16?),
and ignore ids past a few hundred.

### 4. Left out of this public copy: a matter of trust that is still open

### 5. Coin, Vargas — the road goal of 100 ends every game by itself (ran)

Not a break, a number. Each living Cryptofae adds 1 road every 10 seconds. With `roadGoal: 100`,
three written-rule seats on a medium map, nine games: **every one ended by the road**, at 320–370
seconds at steady and keen, 570–884 at gentle, with 5 to 9 Cryptofae freed by the winner; nobody's
heart was ever the reason (`road.mjs`). That was before the Teller made freeing slower and gave
Cryptofae a breath cost, so it should be measured again; but six fae are 36 road a minute, and a
goal of 100 is under three minutes of them. Either the goal or the rate wants to be several times
gentler if hearts are meant to matter in a road game.

### 6. Vargas — a seat number that is not a number reaches `state.players[...]` (ran)

`sim/core.js:144` `state.players[cmd.p]` with `p: "__proto__"` is `Array.prototype`, which is
truthy. With `c: 'seat', sys: 1` that writes `Array.prototype.kind = 'ai'` for the whole page
(`[].kind === 'ai'` afterwards). It needs `sys`, which only the table can send, and the table
always sets `p` itself, so no page can reach it today; it is one careless line away in any future
host. Likewise `core.js:149` `UNIT_ORDERS[cmd.c]` is truthy for `c: 'constructor'` (harmless: no
order is made). And `BUILDINGS[cmd.type]` / `TECH[type]` in `economy.js` `whyNotBuild` /
`available` find `Object` for `type: 'constructor'`; it is turned away only because
`p.tech['constructor']` also happens to be truthy ("already learned"). Safe by accident.
Asked: `Number.isInteger(cmd.p)` at the top of `apply`; own-key lookups for the tables (`DEF`
already has no prototype; `UNITS`, `BUILDINGS`, `TECH` do).

### 7. Vargas — `move` to a place that is not a number is accepted (ran)

`core.js:173` checks `typeof … === 'number'`; `NaN` and `Infinity` pass, and `clamp(NaN)` is `NaN`.
The unit gets `order {k:'move', x:NaN}` and a goal of `NaN`. Earth's `move.js` copes (the unit
stands still and the order ends after its stuck check), so nothing breaks today; the order should
simply be refused. JSON cannot carry `NaN`, but `1e999` parses to `Infinity`.

### 8. Ether — the director passes on a gain that is not a number; two shapes throw (ran, read-only)

`audio/director.js:195` takes a place when `typeof x === 'number'`, so an event with `x: NaN` or
`Infinity` gives `io.play(name, { gain: NaN })`: 169 times in 20,000 made-up frames (`dir.mjs`),
never a throw and never an odd caption ("undefined", "NaN": none in 2,308). In a browser a `NaN`
handed to an audio parameter throws inside the sound code. The sim emits no such event today.
Outside the per-event `try`: `game.events` that is not a list throws at `:211` ("events is not
iterable"), and a `null` inside `state.ents` throws at `:320`. Everything else I tried held: no
state, no camera, a camera of `NaN`, players that are not a list, `me: "__proto__"`, an odd
result, an odd `vis`, a clock of `NaN`, events whose `t` is `__proto__`.
Asked of Ether: `Number.isFinite` at `:195`; `Array.isArray(events)`; `if (!e) continue` at `:320`.

### 9. Left out of this public copy: still open

### 10. Coin — ties go to the lower seat (read)

`sim/economy.js:518` (two seats finishing the last Cryptofae in a node on the same step: the lower
seat number gets it), and the same shape wherever seats are visited in order (the relay sorts a
turn's commands by seat; my own `think` runs for seat 0 first; my glitch gift goes to the nearer
unit and on a dead tie to the lower id). Small, but it always favours the host. A turn-by-turn
rotation of who goes first (`(pid + tick) % n`) would even it out.

### 11. Vargas — `hash` leaves out things that can drift (read)

`core.js` hash covers light, breath, road, places, hit points, `fx`, effects, cooldowns of
spells. It does not cover orders, attack cooldowns (`e.cd`), what a scribe carries, queues,
`player.tech`, `player.mods`, shots in the air, or `state.glitch`. Two computers that differ only
there would agree on the hash for a while and part later, further from the cause. Not wrong; a
wider hash every so often would find a fault sooner.

### 12. Vargas — `createGame` does not copy a seat's `level` (read)

The relay sends `players[k].level` and my opponents read `player.level` first; the core's player
record has no such field, so today only `options.level` works (one level for all). Asked: copy
`level` in `createGame` as `temper` is.

## Things that are balance, not breaks (for the Teller and Earth)

- **Cryptofae early.** Before the Teller's change today, a freed Cryptofae cost nothing, took no
  breath and out-fought anything a Roost makes; written-rule games on the small map were over in
  130–230 seconds, decided by whoever's fae stood nearer the other's scribes. My opponents now
  free later and fewer at the lower levels (below), but a person will find the same thing.
- **Near neighbours.** With two seats the map puts each on its own petal's arm, so Water (N) and
  Order (NE), or Coin (SE) and Air (E), begin about 15–22 tiles apart on a small map: inside the
  distance an idle fighter will chase (`LEASH` × sight). Idle armies start wars nobody ordered. My
  opponents now rally behind their heart and (below keen) hold there; a person's army will not.
  Earth could spread two seats to opposite arms whatever their petals.

## What I did not look at

- `render/`, `ui/` (input, HUD, the quill line), `menu.js`, `main.js` beyond `issue`, `profile.js`
  (so: nothing about import of a saved profile, nothing about text reaching the page), the story
  player and the Twee reader, the codex, every stylesheet, `_headers` and the content policy.
- `audio/` other than `director.js`.
- `sim/triggers.js` beyond `command` and `init`: mission data is the studio's own, so I treated it
  as trusted and did not read every action.
- `sim/path.js` line by line (A*, the shared-path cache): I relied on the hash checks and the soak.
  `sim/move.js` I read once, in full, and found nothing.
- The relay beyond reading `worker.js`: I did not run it, open a socket, or test reconnects,
  two tables at once, or its limits under load. `functions/api/lotus.js` not at all.
- Replays and saved games: there are none yet.
- Nothing was tried in a browser.

---

# Second audit, 2026-12-09 (afternoon): the fixes, and the second wave

Added below the first audit, which is left as it was written. Scripts: `chaos-pip/audit1.mjs` (the
first audit's reproductions, run again), `audit2.mjs`, `starts.mjs`, `story.mjs`.

## The four fixes: I could not reopen them (ran)

| First audit | Now |
|---|---|
| 1. `story` with a prototype key threw | `__proto__`, `constructor`, `toString`, `hasOwnProperty`, `''` as choice and as pick: no throw (`triggers.js:319`). Now also in chaos.mjs. |
| 2. `attack` saw through fog and `hidden` | A rider ordered onto a Nexus it never saw stays idle, 49.5 tiles away, Nexus untouched. A hidden rival beside it keeps all 110 hit points under an explicit order. An order given while the quarry was in sight ends when it walks out of sight (read, `combat.js:144`). |
| 3. queued orders without end | 7 waiting after the same five-minute flood (`MAX_QUEUED` 8); a command naming more than 200 things is dropped whole. |
| 6. `p: "__proto__"` with `sys` | `[].kind` stays undefined; `apply` wants a whole number that is a seat. |

Also tried and held: `p: -0`, `p: 1.0`; an id list of exactly 201; a queued attack flood; `move` to
`NaN`/`Infinity` (now refused: the unit's order stays `idle`).

## New findings, most serious first

### B1. Air, Coin — Tend Beacon alone walks a third of the road, typed by nobody (ran)

`data/spells.js:26` Tend Beacon: 5 seed light, 6-second cooldown, 2 to 5 words. `spells.js` gives
road for words on every cast (words × 0.2 at power 1), and the held beacon gives 1 road every 10
seconds besides. Casting it every six seconds and doing nothing else: **100 casts, 160 road of 300 in ten minutes, for 500
light**, with the beacon by its own heart (7.5 tiles from it on every map I measured, so always in
reach from the first second). This is a balance matter. Asked: no road for the words of a spell whose whole purpose is already road and
light (or a much longer cooldown).

### B2. Left out of this public copy: still open

### B3. Vargas — `hash` does not see the beacon ledger (ran)

Changing `beacon.tends` or `beacon.holder` leaves `hash(state)` the same. A difference there shows
up within ten seconds anyway (the holder's light is hashed), so two computers would notice late
rather than never. One `mix` per beacon would do.

### B4. Coin — `tendBeacon` trusts its `player` argument when it is not a number (ran)

`economy.js` `tendBeacon(state, '__proto__', beacon, 5)` returns `true` and leaves a property named
`undefined` holding `NaN` on the beacon's `tends` array (`P()` hands back anything that is not a
number as if it were a player record). Nothing a page can send reaches it: Air's spell passes the
real record. It is one careless caller away. Everything else I gave it was turned away: `NaN`,
`Infinity`, negatives, `'7'`, `null` as amounts; seats -1, 2, 1.5, `NaN`; things that are not
beacons. 1e308 is accepted and capped at 60, which is right.
The settle rule reads fair to me: no seat number is favoured (the present holder keeps a tie; a
tie among others leaves it dark). `gather`, `tend`, `free` and `attack` on a beacon are all refused.

### B5. Earth — two seats are nearer on the large map than on the medium one (ran)

Every pair of petals, two seeds, each size (112 maps a size): nearest two starts **25.5** tiles on
small, **36.0** on medium, **25.1** on large (Coin and Fire, both). So the promise of "at least 24"
holds everywhere, and the first audit's near-neighbour note is answered; but large being tighter
than medium looks like an accident worth a look. The beacon nearest a heart is 7.5 to 7.8 tiles
from it on every one of those maps.

## Clean in the second wave

- The fuzz in chaos.mjs now has a beacon in the arena and Tend Beacon among the spells: 7,500
  hostile commands, no throw, the ledger holds only what the fuzzed seat scribed, three numbers and
  no stray keys, an ally's and a rival's tends stay 0, light rises only by the beacon's own gain.
- `vision.js` beacon sight: stamped for the holder's team only, from `e.holder` (read).
- The 30-second grace: I looked for a way to stay in for ever without a heart; relighting again and
  again is the rule working, not a break (each relight is 15 scribe-seconds and comes back at 30%).
- Same seed, same hash still holds with beacons, glitches and four seats (chaos.mjs, soak).

## Not looked at this time

`data/phenomena.js` beyond seeing it is naming only; Water's new mission actions (`road`, embers)
and the beacon mission; Air's language packs and the quill line; Fire's and Ether's beacon work;
the relay (unchanged since the first audit, still not run); anything in a browser.

---

*Lines meant only for the studio are left out of this copy.*
