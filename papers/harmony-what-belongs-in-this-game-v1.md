# Harmony: what of our best and newest work belongs in this game, and where

Lord Vargas, 2026-12-09, on Cody's word: "It should use all of our best and also our most
recently design features in a harmonic and perfect way."

The test for each feature: does it deepen one of the GDD's three loops (race/scribe, assembly,
campaign) without adding a second way to do the same thing? If two features do the same job, one
of them is the game's and the other is left out.

## Already in the first wave

| Feature | From | Where it is here |
|---|---|---|
| Typing is spellcasting; QuillTome loadouts | GDD v1.0; CJSR | the quill line and spells (Air) |
| Eight petals, dice, compass, the wheel | Dice Godz; Cody's rulings | `data/petals.js`, combat's die rolls |
| The ninth thing with no element: the quiet | Crisis Table; Dice Godz | the Silence; buildings go quiet and are relit |
| Nothing is destroyed; lapse never destroys | MCTopia 0.6.0 land rules | unravel / quiet / relight |
| Three earn-only lights QuiLuX, QuiLY, QuiLZ | MCTopia 0.5.0 | the three resources |
| Forges where something is bound and brought out | Capture the Forges (0.9.x) | Forge nodes; Cryptofae are freed, never made |
| Rainbow Roads grown by scribing | CJSR road-state spine; MCTopia | the road victory; the shared lotus of 42 roads |
| Temper numbers as written rules, no model | Crisis Table companions | the opponents (Chaos) |
| Twee stories; no-model play | Dice and Blanks; CJSR Twine | the story player and Storybook (Water) |
| Signals instead of chat | MCTopia quill votes | eight preset signals at a shared table |
| Every fact names its source | Illegal Magic; the Vault | `council/SOURCES-*`, the Codex's source lines |
| The Scribe Self; elemental XP per petal | GDD; CJSR XP system | `profile.js` (Coin) |

## Second wave: to be woven in, one owner each

| Feature | From | How it fits (and what it replaces or leaves alone) | Seat |
|---|---|---|---|
| **Beacons**: eight lights that belong to nobody, tended by scribing | MCTopia 0.9.0 | Neutral beacons at the rim of the map. Scribing a short word at one tends it; the seat that tended it most holds its colour and gains sight and a little road. Tending, never taking. This is the map-control layer, so no separate "capture point" is added. | Earth (places), Air (the word), Coin (the gain) |
| **Embers walked home** | Capture the Forges | A freed Cryptofae may carry an ember from a rival's Forge to your Nexus for a burst of road. One optional objective kind, used by missions; not a new resource. | Water (missions), Coin |
| **The 57 phenomena** | Dice Godz | Ground held by several petals at once is named by the phenomena table (as on the Crisis board). Shown at beacons tended by allies of different petals; gives the team spell a name. Naming only, no new numbers. | Air, Fire |
| **Choose your language** | MCTopia 0.4.0 language packs | The words scribed for spells can come from the player's practice language (packs in `mctopia-roblox/lang/`), each marked machine-drafted until a speaker has read it. Same spells, other words. | Air |
| **After-action report** | Crisis Table | The end screen can write a plain-text report of the game (what was built, freed, scribed, where it turned), to save or print. Nothing is sent. | Vargas |
| **Paper version** | Crisis Table; Dice Godz tabletop | A print sheet: the lotus board, the eight dice, the wheel, the quiet, a skirmish for the table with real dice. Generated from the same tables so page and paper cannot disagree. | Vargas, Coin |
| **The Well** | MCTopia 0.8.1 | Shared water filled by work done by hand. Here: words scribed by a team fill one well that any ally's spell may draw on. It replaces per-seat spell cost in team games rather than adding a fourth resource. Needs Cody's word before it changes balance. | Coin, Air |
| **Overview map, no general, no orders** | MCTopia 0.8.4 | The minimap already is this; the lotus screen is its shared form. Nothing to add. | — |
| **Road radio** | fm.timeknot.com | A jukebox station in settings is possible but means a request to another address; left out until Cody says, since the page now talks to nobody. | Ether |

## Left out on purpose

- **Point zero events (real disasters)**: this game is for ages 7 and up and is a fable; the Crisis
  Table is where real events are thought through.
- **Paths (maths by trade), Numbers**: a different lesson; forcing sums into a strategy game would
  serve neither.
- **Charters voted by scribing, borderland strips**: governance between factions over weeks; a
  skirmish lasts twenty minutes. They belong to the shared lotus later, if at all.
- **Free drawing (the open edition)**: 16 and over on Roblox; not for a 7+ game.
- **Anything with wallets, tokens or prices.**
