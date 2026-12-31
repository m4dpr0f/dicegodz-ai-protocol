# Pixie Parable: Rise of the Cryptofae — the council's contract

Kept by Lord Vargas (d100, Order). Every seat builds against this page. If you need it changed,
say so in your report to Vargas; do not work around it silently. Dated 2026-12-09.

## 1. What we are building

A real-time strategy game in the browser, single player first (campaign and skirmish against
written-rule opponents), made so that multiplayer and a shared persistent world can be added
without rewriting it. Cody Lestelle's words: "a comprehensive rts single player or multiplayer
that also includes playing through campaign mode incorporating the core campaign and twine games
from CJSR quilltangle for lore ... follow initial game design document and the advent of the
cryptofae but make it a combined mmorpg rts building with as many existing assets as possible
from existing quilltangle".

Sources that rule the design (read the ones your seat needs):

| Source | Path |
|---|---|
| Quilltangle GDD v1.0 (23 June 2025, 3 pages) — "the initial game design document" | `emeraldchariot.com/GDD.-.Quilltangle.v1.0.pdf` (`pdftotext -layout`) |
| Pixie Parable VII: Rise of the Cryptofae (film pitch and three-act RPG script) | `PixieParable/.extract/Rise of the Cryptofae script drafting-1.txt` |
| Escape from the Forge: A Cryptofae's Flight; 43 Galactic Crypto Nations | `emeraldchariot.com/dice-godz-sources/doc4.txt` |
| Pixie Parable Book I, "Questions of the Eggs" | `emeraldchariot.com/dice-godz-sources/doc3.txt` |
| #FreeTheFae graphic novel outline (Luminara) | `emeraldchariot.com/dice-godz-sources/doc7.txt` |
| The four CJSR campaigns (Steve, Auto, Matikah, Iam; ten chapters each) | `emeraldchariot.com/Quilltangle-Pixie-Parable/client/src/lib/campaigns.ts`, `CAMPAIGN_DATA.md` |
| Twine material | `Quilltangle-Pixie-Parable/torrents/story_6/story.json`, `quilltangle_updates/.md/QUILLTANGLE_STORY_TWINE_DESIGN_DOCUMENT.md`, `quilltangle_updates/server/*twine*` |
| Dice Godz rules (dice, wheel, phenomena, breath) | `emeraldchariot.com/dice-godz-sources/doc1.txt`, `emeraldchariot.com/crisis/public/game.js` |
| Existing art and sound | `emeraldchariot.com/Quilltangle-Pixie-Parable/public/`, `attached_assets/` |
| The 8xM strategy critique | `emeraldchariot.com/docs/MCTOPIA_8XM_STRATEGY_DESIGN_v1.md` |

**The game in one paragraph.** Each seat at the table is one of the eight petals (a die, an
element, a compass direction). Scribes gather three lights, raise buildings and train companions;
Cryptofae are never trained, only *freed* from Forge nodes (the mines where they are bound in the
block). The signature mechanic is the GDD's: **typing is spellcasting** — a player opens the quill
line and scribes a phrase to cast from their QuillTome. The enemy of the campaign is **the
Silence** (the ninth thing, no element, no die): Data Wraiths and the Shadetech Consortium's
machines. Between petals a skirmish is a game in place of war: units *unravel* back to light,
buildings *go quiet* and can be relit, and a seat is out when its Nexus is quiet.

## 2. House rules (all seats; these are Cody's standing rulings)

1. **For players of 18 and over, or younger players with a parent's or guardian's guidance** (Cody's ruling, 2026-12-22; the GDD said ages 7 and up, and the content is still made to that standard). No gore, no cruelty. Units "unravel"; buildings "go quiet".
2. **No crypto mechanics.** No wallets, tokens, tickers, prices, chains to connect. The three
   lights are QuiLuX (seed light), QuiLY (egg light), QuiLZ (meteor light): earned in play only,
   never called QLX/QLY/QLZ tickers. "Cryptofae", "the block", "the mines", "Dreamchain" are
   story words only.
3. **No language model in the game** and no company names from Quilltangle's "AI nations".
   Opponents are written rules.
4. **Cody's fixed facts, never to be changed or re-mapped:** d2 Coin SE, d4 Fire S, d6 Earth SW,
   d8 Air E, d10 Chaos NW, d12 Ether W, d20 Water N, d100 Order NE. The wheel
   d12 > d8 > d4 > d20 > d6 > d10 > d100 > d2 > d12. **No guild names; no mapping of dice to TEK8
   guilds.** No Hawaiian words as names of mechanics. No sacred practice of any people as a mechanic.
5. (A rule about a remembrance that the game keeps in its Codex, and nowhere else.)
6. **No living artist's work or name** (the GDD mentions Deltron 3030; no permission is recorded).
   Sound is ours or made in code.
7. **Nothing copied from an existing game**: no unit names, art, maps, sounds or look of any
   published RTS. Genre conventions (select, right-click, queues) are fine.
8. **Sources are kept.** Lore taken from Cody's documents is quoted or lightly adapted and its
   file is recorded. Anything you invent to connect it is marked "studio's draft" in
   `council/SOURCES-<seat>.md`. Do not present your invention as Cody's canon.
9. **Text typed by a player goes on the page as text**: never `innerHTML`, never an inline style
   attribute, never `eval`. Colours through the style object. No external requests at all (no
   fonts, no CDNs). The page ships with a strict Content-Security-Policy.
10. **Plain language** in everything a player reads: short sentences, common words.

## 3. Working rules

- **Write only the files your seat owns** (§9). Read anything. If another seat's file is wrong,
  tell Vargas in your report (he relays); do not edit it.
- **No git commands, no deploys, no installs, no network.** Never read `.env` files or anything
  named key/secret/password. Other project folders are read-only.
- Plain ES modules, no build step, no dependencies, no frameworks. Runs from a static file server.
  Node 20 runs the tests (`package.json` has `"type":"module"`).
- Others are writing at the same time. If a test fails inside a file you do not own, wait a
  minute and run again before reporting it.
- **Tests:** `test/<seat>.mjs`, run with `node test/<seat>.mjs`, exit code 1 on any failure, last
  line `<seat>: N passed, M failed`. `node test/run.mjs` must keep passing. Plant at least three
  faults in your own code, confirm your tests catch each, restore, and report the count honestly
  (including any that were missed).
- **Images ≤ 6 MB in all, sound ≤ 8 MB in all.** Every file copied in is listed in
  `public/assets/CREDITS.md` with the path it came from.
- **Your report** (final message, to Vargas): what works, files written, anything that departs
  from this contract, what is not done, test and planted-fault counts, and **requests addressed by
  name to other seats**. Be exact about what you ran and what you only wrote.

## 4. Tables (`public/data/`)

`import { DEF, PETALS, WHEEL, UNITS, BUILDINGS, NEUTRAL, TECH, SPELLS } from '../data/index.js'`.
`DEF(type)` returns the definition of anything that can stand on the map.

```js
// unit
{ name, kind:'unit', role:'worker'|'scout'|'melee'|'ranged'|'siege'|'caster'|'fae', hp, speed /*tiles per s*/,
  radius /*tiles*/, sight, cost:{x,y,z}, breath, time /*s to train*/,
  attack:{ dmg, range, cd /*s*/, kind:'melee'|'ranged', shot /*tiles per s, ranged*/, splash /*tiles, optional*/ } | null,
  armor, can:['gather','build'], carries, petal /*only this petal may make it; omit for all*/, silence:true /*Silence only*/,
  free:true /*comes only from a Forge node*/, sprite /*art key, defaults to the id*/, desc }
// building
{ name, kind:'building', heart /*true: while one is lit the seat is in*/, hp, size /*side in tiles*/, sight,
  cost, time /*s to raise*/, trains:[unit ids], researches:[tech ids], requires:[building ids], breathCap,
  dropoff /*true: light is brought here*/, attack, petal, silence, sprite, desc }
// neutral: { name, kind:'resource', res:'x'|'y'|'z', amount, size }  or  { name, kind:'node', size, holds /*Cryptofae bound inside*/ }
// tech:    { name, at /*building id*/, cost, time, requires:[], effect:{ /* keys of player.mods */ }, desc }
// spell:   { name, petal /*or omit: any*/, cd /*s*/, cost:{x,y,z}, target:'none'|'point'|'unit', range, radius, desc }
// petal:   PETALS[die] = { die, max, element, name, dir, color, temper:{bold,shares,risks}, ...bonuses (Teller) }
```
`player.mods` (set by tech and petal bonuses; read by systems; missing key = no change):
`dmg, hp, armor, range, speed, gather, build, train` (multipliers except `armor` and `range`, which add).

## 5. The simulation (`public/sim/`)

Deterministic. **In `sim/` and `ai/`: no DOM, no Date, no `Math.random`, no
`Math.sin/cos/atan2/pow/exp/log/hypot`.** Only `+ - * /` and `Math.sqrt/floor/ceil/round/abs/min/max/imul`.
Randomness only from `rand(state)`, `randInt(state,n)`, `roll(state,petal)`. Visit entities in
`state.ents` order (ascending id). Never iterate a `Set`/`Map`/object whose order depends on timing.
10 steps per second (`TICKS`, `DT`). Positions are in tiles (floats); x to the right, y down;
the tile (tx,ty) covers [tx,tx+1) × [ty,ty+1).

`core.js` exports (read the file; it is short): `TICKS, DT, NEUTRAL, createGame(setup), step(state, commands),
spawn(state,type,owner,x,y,extra), remove(state,e,why), get(state,id), emit(state,event), near(state,x,y,r,filter),
rand, randInt, roll, wheel(attPetal,defPetal), reach(e,x,y), dist, dist2, hostile(state,ownerA,ownerB), teamOf,
isUnit, isBuilding, setOrder(state,e,order), done(state,e), finish(state,team,reason), hash(state), clamp`.
`combat.js` exports `hurt(state,target,amount,by)`, `mend(state,target,amount)`, `maxHp(state,e)`, `targetable`, `face(dx,dy)`.

**State**
```js
state = { tick, rng, nextId, map, players[], ents[] /*id order*/, byId:Map, events[] /*this step only*/,
          shots[], effects[] /*Air: spell effects that last*/, vis[] /*per player Uint8Array w*h: 0 never seen, 1 seen, 2 in sight*/,
          objectives[] /*{id,text,done,failed,hidden}*/, flags{}, result /*null | {team,reason,tick}*/, mission, options{} }
player = { id, petal /*'d4'… or 'none' for the Silence*/, kind:'human'|'ai', team, name, res:{x,y,z}, breath:{used,cap},
           tech{}, mods{}, tome /*spell ids*/, temper, road /*0..roadGoal*/, out, stats{made,lost,unravelled,gathered,scribed,freed}, ai /*the AI's own memory; plain data*/ }
entity = { id, type, owner /*player index or -1*/, x, y, px, py /*where it was last step, for drawing*/, hp,
           order:{k,...}, orders[] /*queued*/, goal /*null | {x,y,r}: where move.js should walk it*/, path, arrived,
           target, cd, carry /*null | {res,n}*/, built /*0..1*/, quiet, queue[] /*{type,left /*ticks*/,total}*/, rally /*null|{x,y}*/,
           amount /*light left in a resource; Cryptofae left in a node*/, fx{} /*status → ticks left*/,
           facing /*0 north … 7, clockwise*/, act:'idle'|'walk'|'attack'|'gather'|'build'|'cast', born }
```
`fx` keys read by the core: `slow` (half speed), `haste` (faster attacks; move.js ×1.3 speed), `weak` (−30% damage),
`bold` (+30% damage), `ward` (half damage taken), `hidden` (cannot be targeted). Air's `spells.step` counts them down.

**Orders** (`e.order.k`): `idle, hold, move{x,y}, amove{x,y}, attack{target}` — combat.js (Vargas);
`gather{target}, build{type,tx,ty,site}, tend{target}, free{target}` — economy.js (Teller).
The owner of an order sets `e.goal` and reads `e.arrived`; **only `move.js` changes `x,y`**. `move.js` must set
`arrived=true` when the unit is within `goal.r` of the goal *or as near as it can get* (so nothing waits for ever).
When an order is finished its owner calls `done(state,e)`.

**Commands** (plain data; `p` is added by the host):
`{c:'move'|'amove', ids, x, y, q}` `{c:'attack'|'gather'|'tend'|'free', ids, target, q}` `{c:'build', ids, type, tx, ty, q}`
`{c:'stop'|'hold', ids}` `{c:'train', id, type}` `{c:'cancel', id, i}` `{c:'rally', id, x, y}` `{c:'research', id, tech}`
`{c:'spell', spell, x, y, target, power /*0..1 from the typing*/}` `{c:'story', ...}` (Water's, for choices inside a mission).
`q:true` queues behind the current order. `build` places a building whose top-left tile is (tx,ty).

**Events** (`emit(state,{t,...})`; cleared every step; the page gathers them per frame in `game.events`). Core and combat emit:
`spawn{id,type,owner,x,y}` `unravel{id,type,owner,x,y}` `quiet{id,type,owner,x,y,by}` `attack{id,target,x,y,tx,ty,kind,roll,max,crit}`
`out{p}` `result{team,reason}` `refused{p,c,why}`. Each seat adds its own and lists them at the top of its file, e.g.
`built, trained, researched, gathered, depleted, relit, freed, road, spell, say, objective, camera, mood, glitch, reveal`.
Every event that happens somewhere carries `x,y`. Events are for eyes and ears only; nothing in `sim/` may read them back.

**Step order** (core.step): commands → AI seats (every 5th tick) → `glitch.step` → `spells.step` → `economy.step` →
`combat.step` → `move.step` → `vision.step` → `triggers.step` → sweep → judge.

**What each system module must export** (stubs exist now; replace them wholesale):
- `map.js` (Earth): `T` (terrain ids), `makeMap(opts)`, `init(state,setup)`, `occupy(state,e,on)`, `passable(state,tx,ty)`,
  `canPlace(state,type,tx,ty)`, `findSpot(state,x,y,maxR)` → `{x,y}` nearest free standing place, `terrainAt(state,x,y)`.
  `state.map = { name, w, h, tiles:Uint8Array, block:Uint8Array /*0 free,1 terrain,2 building*/, road:Uint8Array, starts:[{x,y,dir}], gate:{x,y}, things:[{type,x,y,amount?}] }`.
- `path.js`, `move.js` (Earth): `step(state)`; `vision.js` (Earth): `init, step, sees(state,player,x,y)`; vision is shared within a team.
- `economy.js` (Teller): `init, step, command(state,cmd), mayBuild(state,cmd)`, `canAfford(state,player,cost)`, `pay`, `addRoad(state,player,n)`,
  `available(state,player,type)` → `{ok, why}` (requirements, petal, light, breath) for the command card.
- `spells.js` (Air): `init, step, command(state,cmd)`, `ready(state,player,spellId)` → `{ok, why, left}`.
- `triggers.js` (Water): `init, step, command`. `glitch.js` (Chaos): `init, step`. `ai/index.js` (Chaos): `think(state,playerId)` → commands.

**Victory.** Default: last team with a lit heart. `options.roadGoal > 0`: the first seat whose `road` reaches it also
wins (`finish(state,team,'road')`, Teller's `addRoad`). Missions set `state.flags.noJudge` and end by trigger.

## 6. The page (`public/`)

`main.js` (Vargas) owns the loop and builds one object every UI seat receives:
```js
game = { state, me /*local player index*/, cam:{x,y,zoom} /*world tile at the centre of the view; zoom 0.5..2*/,
         sel:[] /*selected ids*/, groups:{} , mode /*null | {k:'place',type} | {k:'aim',c:'amove'|'spell',spell,power}*/,
         hover /*id or 0*/, box /*null | {x0,y0,x1,y1} screen px while dragging*/, paused, speed,
         events:[] /*sim events since the last frame*/, issue(cmd), profile, settings, setup /*what createGame was given*/,
         renderer, audio, hud, scribe, story, say(text,kind) /*a line in the HUD log*/, endGame() }
```
Factories (default export not used; named exports only):
- `render/index.js` (Fire): `createRenderer({canvas, mini})` → `{ resize(), draw(game, alpha /*0..1 between steps*/), toWorld(sx,sy)→{x,y}, toScreen(x,y)→{x,y}, pick(game,sx,sy)→id|0, miniToWorld(mx,my)→{x,y}, TILE }`
- `ui/input.js` (Air): `attachInput(game, canvas, mini)`; `ui/hud.js` (Air): `createHud(root, game)` → `{ update(), log(text,kind), caption(text) }`;
  `ui/scribe.js` (Air): `createScribe(root, game)` → `{ open(spellId), close(), isOpen(), update() }`
- `ui/story.js` (Water): `createStory(root, game)` → `{ play(storyText, startPassage, vars) → Promise<vars>, close() }`; `data/campaign/index.js`: `CAMPAIGN`, `MISSIONS`, `STORIES`
- `audio/index.js` (Ether): `createAudio()` → `{ unlock(), frame(game), mood(name), typed(ch, ok), ui(name), setVolume({music,sfx}), captions(fn) }`
- `profile.js` (Teller): `loadProfile()`, `saveProfile(p)`, `award(profile, summary)`, `exportProfile`, `importProfile`.

DOM roots in `index.html` (Vargas): `canvas#view`, `canvas#mini`, `div#hud`, `div#scribe`, `div#story`, `div#menu`, `div#settings`.
Each UI seat builds its elements inside its root with `document.createElement` and ships its own stylesheet
(`ui/hud.css`, `ui/story.css`, `audio/settings.css`), using the variables in `style.css`:
`--night #0d0b1e, --deep #17132f, --ink #e9e4d4, --dim #9b97b5, --gold #e3c26a, --rose #e2553a, --line #3a3464`,
fonts `var(--serif)` for story, `var(--sans)` for controls, `var(--mono)` for scribing. Look: neon mist at night, luminous
petal colours on deep indigo, pixel-born fae (Rise of the Cryptofae: "neon glyphs, living shadows, pixel spirits").
Everything reachable by keyboard; every control labelled; honour `prefers-reduced-motion`. Works on a phone as well as it can.

## 7. The council

Lord Vargas speaks for d100 Order and carries messages between seats. Seats do not write to each other's files.

| Seat | Petal | Purview (GDD's TEK8 loop) | Builds |
|---|---|---|---|
| **Lord Vargas** | d100 Order | pattern, synthesis, archive | this contract, `sim/core.js`, `sim/combat.js`, `main.js`, menus, integration, release |
| **Canon Lyrelle Vesper** | d12 Ether | sound; sonic composition | `audio/` — music, effects, typed music, captions, sound settings |
| **Scribe Aerwyn Quillfeather** | d8 Air | language and breath | input, HUD, the quill line (typing spells), `sim/spells.js`, the words |
| **Smith Cinder Tolvane** | d4 Fire | transformation, forging; sight | `render/` — everything seen on the map; the art |
| **Keeper Marrow Tidewell** | d20 Water | memory; questlines | campaign, story player (Twee), mission scripts, codex |
| **Warden Brannoch Loam** | d6 Earth | structure; mapping, terraforming | maps, paths, movement, fog |
| **Pip Glitchwick** | d10 Chaos | pixies, trickery, glitch | opponents (AI), glitch encounters, adversarial tests, the audit |
| **Teller Obol Penrose** | d2 Coin | value, portals, XP | economy, tables and balance, the Scribe Self (profile); later the network portal |

## 8. Second wave (not now)

Lockstep multiplayer over a relay (commands only, `hash(state)` compared), the shared lotus of 42 roads fed by
finished games, more maps and missions. Build nothing for it yet, but break nothing it needs: keep the sim deterministic
and every player action a command.

## 9. Who owns which files

| Seat | Files (under `parable/`) |
|---|---|
| Vargas | `CONTRACT.md`, `public/index.html`, `public/main.js`, `public/menu.js`, `public/style.css`, `public/_headers`, `public/sim/core.js`, `public/sim/combat.js`, `public/data/index.js`, `test/run.mjs`, `scripts/` |
| Ether | `public/audio/**`, `public/assets/audio/**`, `test/ether.mjs`, `council/*ether*` |
| Air | `public/ui/input.js`, `public/ui/hud.js`, `public/ui/hud.css`, `public/ui/scribe.js`, `public/sim/spells.js`, `public/data/spells.js`, `public/data/words.js`, `test/air.mjs`, `council/*air*` |
| Fire | `public/render/**`, `public/assets/img/**`, `test/fire.mjs`, `council/*fire*` |
| Water | `public/data/campaign/**`, `public/data/codex.js`, `public/sim/triggers.js`, `public/ui/story.js`, `public/ui/story.css`, `test/water.mjs`, `council/*water*` |
| Earth | `public/sim/map.js`, `public/sim/path.js`, `public/sim/move.js`, `public/sim/vision.js`, `public/data/neutral.js`, `public/data/maps.js`, `test/earth.mjs`, `council/*earth*` |
| Chaos | `public/ai/**`, `public/sim/glitch.js`, `test/chaos.mjs`, `test/soak.mjs`, `council/*chaos*` |
| Coin | `public/sim/economy.js`, `public/data/units.js`, `public/data/buildings.js`, `public/data/tech.js`, `public/data/petals.js` (bonuses only), `public/profile.js`, `test/coin.mjs`, `council/*coin*` |

`public/assets/CREDITS.md` is shared: append your own section only.

## 10. Second wave (added 2026-12-09, after the first wave landed; see `council/HARMONY-vargas.md`)

Cody: "It should use all of our best and also our most recently design features in a harmonic and perfect way."
The first wave's reports changed some things above; the files are the truth (`level` on players, `kind:'script'` seats
that no mind plays, a 30 s `GRACE` to relight a heart, `attack.vs.building`, caps on ids and queued orders,
no attack order on the unseen). Use your own scratch subfolder (`<petal>-<name>/`): two seats overwrote each other's files.

### 10.1 Beacons (from MCTopia 0.9.0: lights that belong to nobody, tended by scribing; tending, never taking)

- **Table** (Earth, `data/neutral.js`): `beacon: { name:'Beacon', kind:'beacon', size:1, hp:1, sight:6 }`. Owner is always -1.
  It cannot be struck, gathered or freed. Entity fields: `tends` (an array, one number per seat, made by whoever spawns it:
  `new Array(state.players.length).fill(0)`), `holder` (seat index or -1).
- **Placing** (Earth): eight per lotus map, one beyond each arm's start toward the rim or between arms as you judge fair;
  missions place their own.
- **Tending** (Air): a common spell `tendbeacon` (target a beacon within 6 tiles of one of the seat's units or lit
  buildings; short phrases). On a cast it calls Teller's `tendBeacon(state, player, beacon, n)` with
  n = words × (0.5 + 0.5 × power).
- **The ledger** (Teller, `sim/economy.js`): `tendBeacon` adds to `beacon.tends[p]`, then the holder is the seat with the
  most, if at least 3, ties staying with the present holder; on a change emit `beacon{id, holder, was, x, y}`.
  Every 30 s every seat's tends on every beacon fall by 1 (never below 0), so an untended light passes on.
  Every 10 s a held beacon gives its holder 5 seed light and, when `options.roadGoal`, 1 road.
- **Sight** (Earth): a held beacon sees `sight` tiles for its holder's team.
- **Its name** (Vargas, `data/phenomena.js`: `phenomenon(dice[])`): the seats of the holder's TEAM with tends of 3 or
  more at that beacon; one petal gives its element's name, two or more of the six give one of the 57 phenomena.
  Air shows the name when a beacon is selected; Fire may write it under a held beacon. Naming only: no numbers change.
- **Fire** draws it: unlit when nobody holds it, the holder's colour when held. **Ether** sounds `beacon`.
  **Chaos**: the opponents tend beacons near them (at their level's pace) and the audit covers the new code.
  **Water**: at least one mission uses beacons.

### 10.2 Embers (from Capture the Forges: a rival forge's ember is walked home)

A mission objective only, built by Water from what exists (a tagged unit carrying, an area, `road{seat,add}`); no new
resource and nothing in skirmish.

### 10.3 Your language (from MCTopia 0.4.0)

Air: let a player choose a practice language for the words of the common spells, from the packs in
`mctopia-roblox/lang/` (read that project's README and
`docs/MCTOPIA_LANGUAGES_DESIGN_v1.md` first; honour its rules: every pack is machine-drafted until a speaker has read
it, and says so; community-made sources first). Same spells, other words; English remains the default. If the packs do
not fit this use, say so and do not force it.

## 11. The Workshop (added 2026-12-09 at Cody's word)

Cody: "develop a suite for designers play testers and co developers and players to critique and manually suggest new
art and customize their own skins and narratives". One menu entry, "The Workshop", with four rooms. Everything a
person makes stays on their own device unless they choose "Send to the makers", which goes through the Herald's
`/api/say` and is held for a person to read; nothing made by one player is ever shown to another by the game.
At a shared table, skins are seen only by the one who made them.

| Room | What it is | Seat | Entry |
|---|---|---|---|
| **Skins** | Paint over any unit's or building's sprite, or recolour it; see it walk; use it in your own games; save and load as a file; send to the makers as a suggestion | Fire | `render/studio.js`: `skinStudio(root, app)`; renderer: `setSkins(skins)`, `getSprite(type)` |
| **Stories** | Write your own story in Twee with a live reader beside it and plain messages for mistakes; it appears in your Storybook; save, load, send | Water | `ui/storystudio.js`: `storyStudio(root, app)` |
| **Critique** | Walk the gallery of every sprite, sound and spell phrase and leave a note on any of them; notes gathered into one sheet to save or send. In a game: "Note this moment" (a key) keeps the time, place and a small picture with your words | Air (the in-game key and panel), Vargas (the gallery sheet) | `ui/critique.js` |
| **Replays** | Every game can be saved as a small file (its setup and every command). A co-developer loads it and watches the same game, step for step, to see exactly what the tester saw | Vargas | `main.js`, `menu.js` |

Rules: what is drawn or written is kept as data and shown as picture or text, never as markup. A skin is a PNG of the
sprite's own size (at most 64 KB as a data URL); a story is Twee text (at most 60,000 characters); both are checked
when loaded from a file, as hostile. Local keeping is `localStorage` under `parable.workshop.*`, always in try/catch.
"Send to the makers" tells the person plainly that a person will read it, that it may be changed if used, and that
they will be credited by the name they give; it sends kind `art`, `story` or `critique` with one attachment.

---

*Lines meant only for the studio are left out of this copy.*
