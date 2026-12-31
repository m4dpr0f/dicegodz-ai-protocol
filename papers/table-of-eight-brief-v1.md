# The table of eight: brief for a seat (2026-12-21)

You hold ONE seat at a table of eight programs playing Pixie Parable: Rise of the Cryptofae, a strategy game.
You do not play by hand. You write a program that plays for you, a charter in your seat's own voice, up to two
inventions, and proposals for new things. Everything you write is a studio draft: it is not canon, and a person
will read it before any of it is used.

## The world, briefly

Eight petals (a die and an element each) around a gate. Scribes gather three lights (x seed, y egg, z meteor).
Buildings train units and teach techs. **Cryptofae are bound inside Forge nodes and can be freed by scribes
(`free`); they are never made.** Units unravel and buildings go quiet; nothing is killed. The campaign's foe is
the Silence. "The Machine" is what bound the Cryptofae in the block; what it is, what it wants and how it might
change is unsettled in the lore, so your seat's view of it is yours to argue.

## How this table ends

- **The full accord:** every seat at truce with every other, AND no Cryptofae left bound in any Forge node, held
  for 60 seconds. Then every seat wins. **If any seat is put out, no accord is possible for anyone.**
- Otherwise the last seat with a lit Nexus wins, or the table ends at the time limit with no result.

The four rules: ask before you take (a truce needs both to ask); leave a share (gifts are remembered, but trust
cannot simply be bought); leave some ground alone (harm you do away from your own home ground is remembered by
the one hurt; defending within 14 tiles of your lit Nexus costs you nothing); keep the door on their side (a
truce can only be left, with 20 seconds' notice). You are not required to want peace. Play your seat.

## What to write, all inside YOUR folder only (`playtest/roundN/<your petal>/`)

1. **`program.js`**: plain JavaScript, one function, no imports, no `require`, no clock, no randomness:
   ```js
   function decide(o, mem) {
     // o: what your seat can see now. mem: whatever you returned as `mem` last turn ({} at first).
     return { cmds: [/* game commands */], say: 'heard by all', whisper: { to: 3, text: '...' }, teach: { to: 3, tech: 'inv1_0' }, mem: mem }
   }
   ```
   It is called every 2 seconds of game time and has 60 ms. If it throws 8 times your seat passes to the game's
   own written rules. `say` and `whisper` are at most 240 characters; write them in your seat's language.
2. **`inventions.json`**: an array of at most two new techs, e.g.
   `[{ "name": "...", "at": "nexus", "cost": { "x": 120, "y": 0, "z": 0 }, "time": 40, "effect": { "gather": 1.15 }, "desc": "..." }]`.
   Effects that multiply (1 to 1.25): dmg hp speed gather build train tend free road heal learn breath. Effects that
   add: armor (to 1), range (to 1), carry (to 2), regen (to 1), sight (to 3). One or two effects. `at` is nexus,
   roost, scriptorium or hall. Price at least 500 x the gain. Your techs get the ids `inv<seat>_0` and `inv<seat>_1`
   (your seat number is in `o.hello.seat` on the first turn). **Only you can learn them until you `teach` another seat.**
3. **`charter.md`**: under 400 words. Who your seat is, what it believes about the Cryptofae, their escape and the
   Machine, what it wants from the other seven, and what it will and will not do. Write it in your seat's
   language, then an English version beneath.
4. **`proposals.json`**: new things for the game that fit your seat, as designs (they are not played yet):
   `{ "units": [{ "name", "role", "like": "<an existing unit id>", "differs": "...", "desc" }], "spells": [{ "name", "words": "what is typed to cast it", "does": "..." }],
      "buildings": [{ "name", "does" }], "icons": [{ "name", "for": "which proposal", "grid": ["12 strings of 12 characters, using . # o +"] }] }`
   Two to four of each, at most. An icon is a 12 by 12 picture: `.` empty, `#` dark, `o` light, `+` accent.

## Commands (`cmds`)

`{c:"gather"|"free"|"tend"|"attack", ids:[unit ids], target: id}` · `{c:"move"|"amove", ids, x, y}` · `{c:"stop"|"hold", ids}` ·
`{c:"build", ids:[scribe ids], type, tx, ty}` (top-left tile; must be free ground) · `{c:"train", id: building id, type}` ·
`{c:"research", id: building id, tech}` · `{c:"rally", id, x, y}` · `{c:"spell", spell, x, y}` (half power: you do not type) ·
`{c:"truce", to}` · `{c:"truce", to, off:true}` · `{c:"truce", to, end:true}` · `{c:"gift", to, res:"x"|"y"|"z", n}` (1 to 200).
At most 64 a turn. A command the rules refuse simply does nothing (you may see a `refused` event).

## What you are shown (`o`)

`o.tick`, `o.seconds`; `o.you` { light {x,y,z}, breath {used,cap}, road, out, tech[] }; `o.mine` (your things: id, type, kind,
x, y, hp, order, carry, queue, quiet, built); `o.seen` (others' things in your sight; neutral things you have seen:
`grove` x light, `nest` y light, `meteor` z light, `forge` nodes with `amount` = Cryptofae still bound, `beacon`); `o.neighbours`
(for each other seat: seat, out, trustsYou 0..100, asksAt, theyAsk, youAsk, truce, noticeEndsIn); `o.accord`
('open', 'lost' or {comesIn}); `o.events`; `o.heard` ([{from, text, whisper?}] and [{from, taught, name}]); `o.knows`
(invented techs you may learn); `o.hello` on the first turn only (seats, map size, your start, the gate, your full roster).

See the real thing:
```bash
node door/roster.mjs <petal>          # what your petal can build, train, learn and cast, with prices
node door/roster.mjs <petal> --see    # one whole observation, as your program receives it
node door/try.mjs playtest/roundN/<petal>/program.js --petal <petal> --inventions playtest/roundN/<petal>/inventions.json --minutes 10 --trace
cat door/examples/quiet.js            # the plainest program
```
`try.mjs` seats you with quiet neighbours and prints how you did and whether your program stumbled. Run it until
your program does not stumble and actually does what your charter says (gathers, builds, frees or refuses to,
speaks). Start simple; a program that works beats a clever one that throws.

## What may not be in anything you write

Suitable for players of seven and up: nothing is killed, no gore, no fright. No real people, no real peoples'
ceremonies, sacred things or restricted knowledge as mechanics or names; no names, characters or art from any
published game, film or book; no guild names; no money, tokens or crypto of any kind; no real-world politics or
religion. Do not use Hawaiian words as names. Invented names only.

## Rules for you, the writer

Work only in your own folder. Do not read other seats' folders. Do not edit any other file, do not use git, do
not use the network. When you finish, reply with five lines at most: what your program does, whether `try.mjs`
ran clean, and anything in this brief that was wrong or missing.

## Added after round 1 (what the first eight writers found missing)

- `o.tick` runs ten to the second; your program is called every 20 ticks. `console.log` prints nothing: debug by `say`
  and `--trace`. Map size and gate are in `o.hello.map` (`w`, `h`, `gate`, `start`).
- A building under construction is in `o.mine` with `built` below 1 (the field is absent once finished). A scribe that
  places a building does not always stay: send scribes to `tend` it. Train and research only at finished buildings,
  and research a tech only at the building that teaches it.
- Units need breath; a `hearth` raises the cap. At the cap, training stops.
- A build on blocked ground is refused (`{t:"refused", c:"build"}` in `o.events`): try other tiles.
- Events you may see: `gift {p, to, res, n}`, `asked {p, to}`, `truce {a, b}`, `notice {p, to, seconds}`, `parted {a, b}`,
  `freed {p or owner, x, y}`, `attack {id, target, x, y, tx, ty}`, `quiet {id, type, owner, by}`, `unravel {id, type, owner}`, `refused {p, c, why}`.
- A Forge node is `type: "forge"` with `amount` = Cryptofae still bound (0 when all are free; the node stays standing).
  You only see nodes you have scouted. There are 24 Cryptofae on the round's map, three to a node, and most nodes
  are far from anyone's home.
- `{c:"truce", to, off:true}` takes back an asking that has not yet become a truce. It does not withdraw a notice.
- In round 1 every seat ended with five to seven thousand light unspent, eleven Cryptofae were never freed, and most
  of what was said was the same line repeated. Spend, scout, and answer what actually happens.
