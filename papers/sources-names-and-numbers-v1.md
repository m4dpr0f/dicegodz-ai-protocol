# Sources and inventions: Coin's tables

Teller Obol Penrose (d2, Coin), 2026-12-09. Contract §2 rule 8: what is Cody's is named with its file; what
the studio made up to connect it is marked **studio's draft** and is not canon.

## Taken from Cody's documents

| Word or fact in the tables | Where it is from |
|---|---|
| Scribe, Rainbow Road, TEK8 Nexus, Cryptofae ("pixel-born pixies escaping the screen"), Garu Egg, QuillTome, "Typing as Spellcasting", ages 7+ | `emeraldchariot.com/GDD.-.Quilltangle.v1.0.pdf`, page 1 |
| The TEK8 loop row for each die (D12 Ether sonic composition; D8 Air language and breath, Garu eggs, creature raising; D4 Fire transformation, forging; D20 Water memory, restoring; D6 Earth Phexahedrons, structure, terraforming; D10 Chaos pixies, trickery, glitch, remix; D100 Order pattern, synthesis; D2 Coin portals, value, XP) — each petal's bonus and own unit follows its row | same, page 2 |
| The Sacred Eight questions (Who? Why? What? When? Where? How? For Whom? Which Way?) — quoted in the `desc` of the Hall of Questions | same, page 1, "Garu Egg System" |
| Three lights: seed (X), egg (Y), meteorite (Z); "born beneath the block", "the forge cracked", the mines | `emeraldchariot.com/dice-godz-sources/doc4.txt`, "Escape from the Forge: A Cryptofae's Flight" and the token table (used as story words only; no token, price or ticker is in the game) |
| "Paragon Garu Eggs" (D8), "Phexahedrons" (D6), "Portals" (D2), "Sacred Instruments" (D12), "Galaxy Maps" (D100) — behind Paragon Garu, Phexahedron, Portal Keeper, Bell Ringer, Star Mapper | same, "Artifact Airdrops" table (the names only; nothing of the airdrop) |
| Data Wraiths ("rogue AIs, twisted into 'Data Wraiths', hunt travelers"), the Shadetech Consortium | `PixieParable/.extract/Rise of the Cryptofae script drafting-1.txt`, lines 126 and 131 |
| Dice, elements, directions, the wheel | `parable/CONTRACT.md` §2 rule 4 (Cody's fixed facts); not changed (a test holds them) |
| Elemental XP, one ledger for each die | CJSR (`emeraldchariot.com/CLAUDE.md`: `player_stats.faction_xp` is canonical) — the idea only; no code was copied |

## Studio's draft (invented here; not Cody's canon)

- **Unit names:** Quillcaster (Vargas's starter), Knotbreaker, Lightmender, Bell Ringer, Ember Smith, Mist Walker,
  Glitch Pixie, Star Mapper, Portal Keeper, Hush Drone, Static Hisser, Block Sealer, Shaft Grinder.
- **Building names:** Hearth, Light Cache, Garu Roost and Scriptorium and Wardstone (Vargas's starters), Hall of
  Questions, Thorn Hedge, Mine Shaft (Vargas's starter), Shade Foundry, Hush Pylon.
- **Tech names:** all seventeen (Light Baskets, Deep Baskets, Many Hands, Quick Hatching, Kind Words, Rekindling,
  Unbinding Words, Road Song, Sharp Quills, Keen Quills, Woven Cloaks, Star Cloaks, Hearty Fare, Long Lines,
  Swift Feet, Deep Breath, Far Sight).
- **Petal bonus names:** Sound Carries, Deep Breath, Forge Heat, Remembering, Good Ground, Remix, The Pattern,
  Fair Measure.
- **That the Shadetech Consortium builds machines at all, and which machines.** The script names the Consortium once,
  as a rival racing for the Lost Ledger of Light. That it has a foundry, pylons, sealers and grinders is ours.
- **That Cryptofae are held in "Forge nodes" three at a time and are freed by scribes' work**, that freed Cryptofae
  make the Rainbow Road grow, and every number in the game.
- **Breath** as the name for how many people a seat can keep (the contract's word), and Hearths as what gives it.
- **The level curve and the XP amounts** in `public/profile.js`.

## Kept out on purpose

- No guild names and no die-to-guild mapping. A test refuses the words Echo, Gale, Tide, Veil, Mint, Archive and
  Guild in any name or description in my tables. ("Forge" and "Grove" are Cody's and Earth's words for the Forge
  node and the Seed Grove and are not used as guild names; I use "Forge Heat" for Fire's bonus after the GDD's
  "Forging / Expression". If Vargas reads that as too near, rename it "Ember Heat".)
- No Hawaiian words, no tickers (QLX, QLY, QLZ), no token, wallet or price, no company name from the "AI nations",
  nothing from a published strategy game. The script's own comparisons to films are not used.

## Second wave (added later on 2026-12-09)

- **Beacons** ("lights that belong to nobody, tended by scribing; tending, never taking"; three tends to hold):
  MCTopia on Roblox build 0.9.0, `emeraldchariot.com/mctopia-roblox/` (`shared/Beacon`, `server/Beacons`), as
  restated in `parable/CONTRACT.md` §10.1. The numbers in §10.1 are Lord Vargas's. **Studio's draft (mine):** the
  rule for a tie among seats that are not the holder, that a seat which is out holds nothing, and the cap of 60
  banked tends.
- `rosterFor(petal)` in `public/data/petals.js` adds no lore: it reads the tables above.

---

*Lines meant only for the studio are left out of this copy.*
