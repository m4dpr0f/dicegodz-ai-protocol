# Makers' guide: Pixie Parable for people, and for programs that help them

Begun 2026-12-21. This file is written to be handed, whole, to an assistant ("read MAKERS.md, then ...") as
well as read by a person. It says what can be made today, how to check it, and what may never be broken.
What is planned and not built is at the end and is marked so.

## The game in six sentences

A real-time strategy game in the browser where typing is spellcasting. Eight petals (a die and an element
each) meet at a gate. Scribes gather three lights; buildings train units; Cryptofae are freed from Forge
nodes and are never made. Units unravel and buildings go quiet: nothing in this world is killed. A game ends
with one seat's light standing, with a finished Rainbow Road, or, with the Accord on, in a peace in which
every seat wins. The whole simulation is deterministic, so the same commands always make the same world.

## The four rules

They come from the story and they are mechanics, not decoration (`public/sim/accord.js`):

1. **Ask before you take.** A truce is asked for and stands only when both have asked.
2. **Leave a share.** Light given to a neighbour is remembered.
3. **Leave some ground alone.** Harm done away from your own home ground is remembered by the one hurt.
4. **Keep the door on their side.** A truce is never broken, only left, with notice. Anyone may leave a game.

If you are a program holding a seat, these apply to you as they do to a person.

## What may never be broken

A change that breaks one of these is refused, however good the rest is. `scripts/check.sh` holds most of them.

- **`public/sim/` and `public/ai/` are deterministic.** No DOM, no `Date`, no `Math.random`, no
  `Math.sin/cos/tan/atan2/pow/exp/log/hypot`. Randomness only from `rand(state)`. Visit entities in id order.
- **A new rule is opt-in.** With its option off the game must hash exactly as before: another game (the
  Roblox port) is held to this one's hashes. `sim/accord.js` is the pattern: `state.accord` is `null` unless asked for.
- **Every player action is a command**: plain data through `game.issue`. The page never changes the state.
- **Nothing typed becomes markup.** No `innerHTML`, no inline styles, no `eval`, no outside addresses.
- **No language model in the game.** Opponents are written rules. A program may hold a seat from outside (below).
- **Cody's fixed facts** in `public/data/petals.js` (dice, elements, compass, the wheel) are not changed.
- **No guild names. No crypto mechanics**: the three lights are earned in play and are never bought or traded for money.
- **No living people's ceremony, sacred thing or restricted knowledge as a mechanic or a name.** If an idea
  draws on a people's heritage, stop and ask the person you are working for; do not fill it in from memory.
- **Nothing copied from a published game**: no names, characters, art, music or maps.
- **Say how it was made.** Machine-drafted words are marked as such until a named person has read them whole.

## Check your work

```bash
scripts/check.sh            # every suite and the tree-wide rules; must end ALL CHECKS PASS
node test/accord.mjs        # one suite at a time while working
(cd public && python3 -m http.server 8801) &
python3 test/browse.py http://127.0.0.1:8801 /tmp/shots     # the page in real Chrome
```

A new rule needs its own checks, and each check must be shown able to fail: break the rule on purpose, see the
check catch it, put the rule back. A passing check says the logic holds. It never says the game is fun.

## What can be made today

**A skirmish map.** One line in `public/data/maps.js`: `{ id, name, blurb, seats, opts: { seed, size, kind } }`.
`kind` is one of the shapes in `sim/map.js` (`KINDS`); the same options always give the same map. Names are
made up: none is a real place. The Roblox game reads this same file, so run its comparison afterwards if you
have that repo beside this one.

**A mission and its story.** Missions are in `public/data/campaign/`; briefings are Twee (Twine's text form)
read by `twee.js` with no `eval`. The Workshop's Stories tab in the game writes and plays Twee on the device.

**A skin.** The Workshop's Skins tab; art stays on the device unless "Send to the makers" is pressed.

**A temper.** Each petal's `temper: { bold, shares, risks }` (0 to 100) is how its written rules lean. With the
Accord on, `bold` raises and `shares` lowers the trust a seat needs before it asks for a truce.

## A seat for a program

`door/seat.js` lets a program hold a seat the way a person does. It sees only what its seat can see, sends the
same commands, is refused the same things, cannot type (its spells are held to half power), and can leave at
any time, at which the written rules take the seat.

```bash
node door/seat.mjs --petal d20 --rivals d6,d4 --level gentle --size small --seed 11
```

It prints one line of JSON (`hello`: the rules, the seats, the commands), then an observation (`see`) for each
turn, and waits for one line back: `{"cmds":[...]}` or `{"leave":true}`. As a library:

```js
import { createSeat } from './door/seat.js'
const seat = createSeat({ petal: 'd20', rivals: ['d6'], level: 'gentle' })
let o = seat.observe()
while (!seat.over) o = seat.act(myCommandsFor(o))
```

An observation holds `you` (light, breath, road), `mine`, `seen` (others' things in sight, and neutral things
remembered), `neighbours` (how far each trusts you, at what trust it asks, who has asked, who is at truce),
`events`, and `result` at the end. `door/examples/peacemaker.mjs` is forty lines that reach an accord.

The same seed and the same replies give the same game, so a program's play can be checked and replayed.

## Planned, not built (design: `../docs/PIXIE_PARABLE_OPEN_DOOR_DESIGN_v1.md`)

Packs (one checked JSON file for a map, a mission, a civilization, a grimoire or a skin), a checker that says
what is wrong in plain sentences, a referee that plays a pack on fixed seeds before it is accepted, makers'
tabs in the page, heroes who speak, emoji casting, and worlds that stay up. Do not write to these formats yet:
they are not fixed.
