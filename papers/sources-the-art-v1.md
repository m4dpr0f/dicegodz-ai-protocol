# Sources: Fire (Smith Cinder Tolvane, d4)

2026-12-09. What in Fire's files is Cody Lestelle's and what is the studio's draft.

## Cody's, as written

- **The look**: "Nighttime = Full fantasy bleed — neon glyphs, living shadows, pixel spirits"
  (`PixieParable/.extract/Rise of the Cryptofae script drafting-1.txt`, Visual Style). The night meadow,
  the luminous seat colours and the glow on lit buildings follow this line.
- **Pixel-born fae; the block; wings**: "You were born beneath the block ... pixelbound ... The forge
  cracked ... Wings flared." (`dice-godz-sources/doc4.txt`, Escape from the Forge). The Forge node is drawn
  as a barred block with small lights inside; `freed` is a burst of pixels that become wings.
- **Rainbow Roads from a flower of eight petals**: "Eight rainbow roads spiral outward from a great glowing
  flower" (same file) and the GDD's Rainbow Roads. The Nexus is drawn as a lotus of eight petals; roads
  are a ribbon in the seat's colour with a rainbow edge.
- **Garu and riders**: the Garu Rider sprite is made from Cody's picture of Auto on Timaru
  (`Quilltangle-Pixie-Parable/public/rkv/d4rkv/auto3.png`); see `public/assets/CREDITS.md`.
- **Seat colours, dice, elements**: `public/data/petals.js` (not mine); used as given.
- **Units' and buildings' names and what they are**: Teller's tables; each sprite follows the table's `desc`.

## Studio's draft (mine; not Cody's canon)

- Every drawn shape: what a Scribe, Quillcaster, Phexahedron, Data Wraith, Hush Drone, Nexus, Hearth,
  Hall of Questions, Mine Shaft and the rest look like. The Earth gate as a stone ring with the Earth in it.
- The colours of the three lights on the map: seed light green `#9df27a`, egg light warm `#ffd07a`,
  meteor light violet `#b8a6ff`.
- The die shapes in a critical-roll pop (a triangle for d4, a diamond for d8 and so on) are only signs.
- The look of each spell when it lands (`render/effects.js` `SPELL_FX`).

## Needs Cody's word

3. The rider on the Garu Rider is Auto for every seat. A rider per petal would need more pictures.

## Second wave (2026-12-09, later)

- **Beacons** are drawn as CONTRACT §10.1 says (from MCTopia 0.9.0, Cody's): waiting when nobody holds one,
  alight in the holder's colour when held. The name under a held one comes from `data/phenomena.js`
  (`phenomenon`, Cody's table of 57, carried by Vargas); I only write it. The bowl-on-a-stone shape is the studio's draft.
- **Heroes**: a small gold crown and the name in gold. Studio's draft.
- **Portraits for Iam, Aris, Chronaegiselda, Jai**: I looked through `Quilltangle-Pixie-Parable/public` (the 205
  pictures), its `rkv/d4rkv` gallery and `LESTELLE/PixieParable/extracted-images`. No picture is named for any of
  the four or shows what the script says of them (Aris: an Afro-elven technomage ranger; Chronaegiselda: a witch
  working as a barista; Jai: a part-human emissary with a TimeKnot relic). None fits; none was prepared.
- `title-bg.jpg` is the PixieParable poster darkened for the menu (credited in `public/assets/CREDITS.md`).

## The Skins room (2026-12-09, at Cody's word: "customize their own skins")

- CONTRACT §11 is Vargas's reading of Cody's words; the room follows it. Everything else is the studio's draft:
  the key colour (magenta stands for "your petal's colour"), the tools, the layout, the wording.
- A skin is a PNG of the sheet's own size, at most 64 KB as a data URL (so the file itself is at most about 48 KB).
- Skins are kept on the device under `parable.workshop.skins`. Nothing is sent unless "Send to the makers" is
  pressed; the consent line shown is the Herald's own (`ui/herald.js`), with a line of mine only if the Herald is missing.

---

*Lines meant only for the studio are left out of this copy.*
