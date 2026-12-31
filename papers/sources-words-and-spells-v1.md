# Sources: Air (Scribe Aerwyn Quillfeather, d8)

2026-12-09. What in Air's files is Cody Lestelle's and what is the studio's draft.

## Cody's, as written

- **Typing is spellcasting; the QuillTome** — Quilltangle GDD v1.0 (`GDD.-.Quilltangle.v1.0.pdf`): "Typing as
  Spellcasting: All gameplay is mediated through or influenced by scribing/typing"; "QuillTome Loadouts: system for
  fighting game and RTS modes utilizing scribe-racing mechanic"; "Language is magic, words are spells, that's why they
  call it spelling."
- **The words scribed** (`public/data/words.js`): 60 of 61 phrases are Cody's sentences, each with `src`:
  the CJSR campaign race prompts (`Quilltangle-Pixie-Parable/client/src/lib/campaigns.ts`), the single-player prompts
  (`.../single-player.ts`), Pixie Parable Book I (`dice-godz-sources/doc3.txt`) and the GDD. `test/air.mjs` reads the
  three text files and finds 57 phrases in them word for word (punctuation made plain: straight quotes, " - " for a
  long dash); the 3 GDD phrases were checked by eye against `pdftotext -layout` output, and 1 is a studio draft.
  Phrases marked `part: true` are part of a longer sentence.
- **Each petal's theme** for its signature spell — the GDD's TEK8 Loop table (Ether sound/resonance, Air language and
  breath, Fire transformation, Water memory, Earth structure, Chaos trickery, Order pattern, Coin value).
- **The three lights' names** QuiLuX, QuiLY, QuiLZ — contract rule 2.

## Studio's draft (mine; not canon)

- Every spell's **name, numbers and effect**: Mend, Ward, Lantern, Swift Feather, Drumbeat, Kindle, Chorus, Long Breath,
  Fire-Letters, Remember, Deep Roots, Shadow Garu, Still Pattern, Open Hand. "Fire-letters" and "shadow Garu" are
  Cody's words (campaigns.ts; single-player.ts) used as names; what the spells do is mine.
- Which phrase goes with which spell.
- The one phrase "Be whole again, little light." (`src: 'studio draft'`).
- The power curve (15 / 30 / 50 words a minute for gentle / steady / keen), the rule that a spell never unravels
  anyone, every key binding, every sentence in the HUD.

## Kept out

- The GDD's "token" sentence in the campaigns ("a small glowing token") was not used, to keep clear of rule 2.
- No living artist is named.

## Second wave (2026-12-09, later): beacons and your language

- **Tend Beacon** (`tendbeacon`): the idea is MCTopia 0.9.0's (lights that belong to nobody, tended by scribing;
  CONTRACT §10.1). Its five English phrases are Cody's sentences (Book I and the campaigns), found word for word by
  the test, which now finds 62 phrases in their files; with the 3 GDD phrases and 1 studio draft that is 66.
- **Your language** (CONTRACT §10.3). The words are three themes ("world", "greet", "colours") of the first 36
  language packs of MCTopia on Roblox, `mctopia-roblox/lang/packs/<code>.json`, carried by a script, `make_packs.py` (in the council's scratchpad, `air-aerwyn/`)
  and compared item for item with those files by `test/air.mjs`. **Every one was written by a machine and no speaker
  has read it**; each says so (`by: 'machine'`), and the quill line says so beside every phrase, with its meaning.
  No community-made source is recorded for any of them yet (`mctopia-roblox/lang/sources/` holds only its README).
- **Studio's draft:** which three words make a phrase for which spell (`LANG_PHRASES`); the decision to take only
  the first 36 packs. The later packs, among them languages of small and Indigenous communities that Cody ruled in for
  MCTopia with a statement in each language, are not carried here: that ruling was made for that game, and whether it
  holds for this one is his to say.
- **Did the packs fit?** In part. Their short "spell" words fit the common spells well (the same meaning at the same
  place in every pack, made to be typed from memory). Their 64 practice lines are questions and were not used. The
  petal spells stay in English: their phrases are Cody's own sentences and no pack has them. The item "light (not
  dark)" is an adjective and was left out so that no phrase says "light" and means the wrong word.
- The names of ground at a beacon are Cody's 57 phenomena, through Vargas's `data/phenomena.js`; nothing of mine.

---

*Lines meant only for the studio are left out of this copy.*
