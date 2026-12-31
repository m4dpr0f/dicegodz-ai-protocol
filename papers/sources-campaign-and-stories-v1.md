# Water's sources: the campaign, the stories, the Codex

Keeper Marrow Tidewell (d20, Water), 2026-12-09.

**How to read this page.** "Cody's words" means the sentence is in the named file, kept whole or cut
shorter but not reworded. "Studio's draft" means the council wrote it to join two of Cody's pieces
together; it is not canon until Cody says so. Where a mission's `say` line or a story sentence is not
listed as Cody's, it is the studio's draft.

## 1. What was read

| Source | Path | How much was read |
|---|---|---|
| Quilltangle GDD v1.0 | `emeraldchariot.com/GDD.-.Quilltangle.v1.0.pdf` | all three pages |
| Rise of the Cryptofae, film pitch and script | `PixieParable/.extract/Rise of the Cryptofae script drafting-1.txt` | all |
| Escape from the Forge; the 43 nations; TEK8 Party System | `emeraldchariot.com/dice-godz-sources/doc4.txt` | all |
| Book I, "Questions of the Eggs" | `emeraldchariot.com/dice-godz-sources/doc3.txt` | all |
| #FreeTheFae outline | `emeraldchariot.com/dice-godz-sources/doc7.txt` | lines 1–165 and 319–330 (the outline, the film concept, the four frames, the series summary) and every line that names Luminara. **Not read in full**: the rest of its 140 KB is image prompts and replies |
| The four CJSR campaigns | `emeraldchariot.com/Quilltangle-Pixie-Parable/client/src/lib/campaigns.ts` | all forty prompts and every chapter title |
| CAMPAIGN_DATA.md | same folder | the Iam section and headings. It is a different, earlier set of generic typing lessons ("Know Thyself" …); nothing was taken from it |
| CJSR_Campaign_System_Documentation.md | same folder | the campaign structure section (story arcs, the name "Song Between" for Iam's campaign) |
| Trust No One prompts | `…/client/src/lib/trust-no-one-story-prompts.ts` | all; nothing used (Ciro and Paliko are not in this campaign) |
| Twine design document | `…/quilltangle_updates/.md/QUILLTANGLE_STORY_TWINE_DESIGN_DOCUMENT.md` | all |

## 2. Twine material found on disk

| What | Where | What it is | In the game |
|---|---|---|---|
| The Quilltangle Story | `emeraldchariot.com/7abcs.com/7ABCs_SUMMER_SKOOL/PLANS/TWINE/TwineStory.tsx` (same bytes at `STIPK12/7ABCs_SUMMER_SKOOL/PLANS/TWINE/`) | The "Twine game" of the design document, kept as a React component: 27 passages with choices (start, assembly, landtrust, hawks, zombiespell, factions, garu-selection, eight-tomes, pixies, magicnumber, community, cjsr, progression, cryptofae, jai-chief-pixie, quest-001, seven artifact-… passages, luminara-dialogue, jaichief-dialogue, portal, shrines) | Six passages, words exact, as story `quillverse-welcome`, **kind `held`**: it plays through the reader but is not in the Storybook list (see below) |
| Story 6 | `…/Quilltangle-Pixie-Parable/torrents/story_6/story.json` | One story from the Quilltangle Story Creator, "Cody Lestelle's First Garu Race", six paragraphs, no choices | Story `first-garu-race`, in the Storybook, words exact, one paragraph a page |
| Book I | `emeraldchariot.com/dice-godz-sources/doc3.txt` | Not Twine: seven short chapters | Story `questions-of-the-eggs`, in the Storybook, words exact, one chapter a page |
| Twine design document | as above | A design paper; it holds no passages | read only |
| Twine admin server code | `…/quilltangle_updates/server/simple-twine-admin.ts`, `twine-admin-routes.ts`, `routes/twine-admin.ts`, `routes/twine-admin-api.ts` | Routes that store stories in a database table; no story text in them | nothing to convert |
| twine-editor.tsx, build-twine.js | the 7abcs TWINE folder | An editor and a page wrapper; no story text | nothing to convert |
| Twine itself | `emeraldchariot.com/67RPG/twinejs-develop/` | A copy of the Twine editor's source (not Cody's story) | not used |
| "Glitchease" copy | `emeraldchariot.com/67RPG/PaladinKingcom/attached_assets/index_1767787633893.html` | "#FreeTheFae - Procedural MUD Liberation System": a single-file game. It has no `tw-storydata` and is not a Twine story | nothing to convert |
| Dice and Blanks stories | `emeraldchariot.com/madlibs/site/stories/*.twee` | Three Twee stories of the adults' table game | left alone: that project's rule is that nothing written there crosses to other games |

No `.twee`, `.tw` or Twine HTML (`<tw-storydata`) file was found in `Quilltangle-Pixie-Parable` or `67RPG`
outside `twinejs-develop`.

**Why "Welcome to the Quillverse" is held back.** Its first passage says "The pixies are trapped in Bitcoin
mines" and a later one says "from D2 Electric to D100 Order". House rule 2 keeps real coins out of the game
and rule 4 fixes D2 as Coin. The author's words were not changed; the story is kept whole and waits for
Cody's or Lord Vargas's word. To list it, change its `kind` to `'storybook'` in `public/data/campaign/index.js`.

**Passages left out of it, and why** (whole passages only; no sentence was cut from a kept passage):
`factions`, `eight-tomes`, `garu-selection` (D2 as "Electric"; a permanent faction bond the game does not have);
`progression`, `shrines` (QLX as a currency); `cryptofae`, `jai-chief-pixie`, `quest-001`, the seven `artifact-…`
passages, `luminara-dialogue`, `jaichief-dialogue` (ordinal inscriptions, prices, a marketplace); `pixies`,
`magicnumber` (a living group's song title and name: rule 6); `community` (outside chat services); `cjsr`
(a mechanic named with a Hawaiian word: rule 4). Links to those passages and the portal's three outside links
were dropped. Emoji before speakers' names are the author's and are kept.

The Storybook file `public/data/campaign/stories/storybook.js` is written by a script
(kept at the scratchpad, `water-tidewell/gen.mjs`) straight from the three source files.

## 3. The frame of the campaign (studio's draft, on two ruling documents)

- **GDD**: you are a Scribe; your words build Rainbow Roads from the TEK8 Nexus back toward Earth; scribing
  wakes the Cryptofae. Kept as written.
- **Film script**: three acts, Seattle at twilight, the four characters, the Lost Ledger of Light, the Tunnel
  of Echoes, Data Wraiths, the Shadetech Consortium, the transmission from Mars, the mirror on the mountain, the
  Heart Temple, the Council, the last decision. Kept in that order.
- **Studio's draft, to be ruled on by Cody:**
  1. The Garu riders of the CJSR campaigns (Steve, Iam, Auto, Matikah) live in the same world and time as the
     film's four characters and meet them.
  2. "The empire" of the CJSR chapters and the film's Shadetech Consortium are the same power. The Silence is its
     machines (the council's name, CONTRACT.md).
  3. The Lost Ledger of Light is the "hidden record" Steve put in the rocks (Steve, race 8) and the book of names
     Auto rewrites (Auto, race 4).
  4. The player chooses a petal by choosing one of the Sacred Eight questions (Book I, chapter 2, gives the
     question of each die).
  5. Luminara's light opens a Forge node by coming close (prologue only). Everywhere else scribes free them.
  6. Chronaegiselda carries the Ledger and cannot fight; Aris guards the First Terminal; Jai Chief Pixie arrives
     late in Act 2. Their spoken lines are all ours: the script gives each of them one line of description and no dialogue.
  7. The Dreamchain is told as "who decides where the light goes": shared among the Cryptofae or held in one
     hand. The script calls the second "the allure of centralized power"; here neither ending is a failure, by
     the brief ("neither a punishment sermon").
  8. The "Guardian" lines in The Summit Circuit, and every line by "The Council".
  9. In the story of The Firewall Run, Ember "rests" in a high meadow. The source says "You've earned your rest";
     the meadow is ours.

## 4. Mission by mission

Chapter numbers are the `id` of the race in `campaigns.ts` (0 to 9).

| Mission | Named for | Cody's words used (file, chapter) | Studio's draft |
|---|---|---|---|
| `p0-escape` Escape from the Forge | doc4, title | Narration "You were born beneath the block… the spark never left you… 'It is time.'… A meteorite tore through the ledger. You gripped it. Wings flared."; debrief "The old world burned behind you…", "pixel fae, feathered scribes, forgotten gods in chicken suits", "The meteorite breaks open like a seed", "Welcome home, Cryptofae" (doc4). "You do not choose the egg…", the eggs "wrapped in vines… a heartbeat like a drum" (doc3). "Overseers" (doc7) | Luminara's spoken lines; the petal choice; the map; the time limit |
| `a1-festival` The Festival of Flightsong | Steve 1 | "I AM STEVE GARUHEART! … THE CHICKEN JOCKEY!!!" (Steve 0); festival, Brutus, "made fun of", "raced with joy", "colorful banners flying overhead", "The air filled with the sounds of celebration" (Steve 1); "bridges made of language, reaching back toward Earth", "Each sentence scribed pushes back the silence" (GDD); rain-slick streets, twilight, power surges, the larger moon, tears of light (film 1A) | That the road lands in Seattle at the festival; gather and train as the task; the wraith probe |
| `a1-makers` The Maker's Ride | Steve 2 | "went home to fix Brutus's gear… old tools and strong feathers", "didn't need roads or signs… trusted his feeling, his Garu, and the air", "wasn't just about speed—it was about being free", workshop and sunset lines (Steve 2); "I am Matikah, daughter of moonlight and music" (Matikah 0); "ran barefoot… not about speed, about breath… Heart for heart… placed her hand over her golden beak. The world shifted. The bond began." (Matikah 1) | Hearth, Roost and the shaft as the task; Matikah arriving when the Roost stands |
| `a1-ember` The Ember Market | Steve 3 | "shared stories instead of coins", "The Ember Market glowed with lanterns, the air rich with spices and laughter", "talked until the market faded into night" (Steve 3); "Iam Iam. That is my name, spoken twice…" (Iam 0); "You write like you're flying / You ride like you're listening", "A bond was sparked, not claimed", poem for a golden quill (Iam 3) | Forge nodes among the stalls; the lantern keepers; **choice `gift`** |
| `a1-rooftops` The Rooftop Reclaiming | Steve 4 | The whole of Steve 4 in pieces: "city guards took Brutus away", "waited until the sun went down", "moved like a shadow", "set him free… as alarms blared", "boots slipping on slate tiles", "feathers gleamed silver", "bond stronger than any cage" | Watch towers; the two clocks; the pixies who "owe a favour"; Steve's parting words about the record in the rocks (after Steve 5 and 8) |
| `a1-archive` The Hollow Archive | Matikah 4 | "a flooded temple deep in the swamp. Its walls whispered old stories of riders forgotten by time", "reading glyphs aloud to open stone doors", "With each spoken name, the pool shimmered", "a memory called out—not hers, but her mother's", "Speak, daughter. Sing us free." (Matikah 4); "Recover the Lost Ledger of Light, hidden beneath the ruins of the 'First Terminal'… before the Shadetech Consortium gets there" (film) | That the temple is under the First Terminal; three glyph stones; the drill; what the Ledger is; **choice `ledger`** |
| `a2-tunnel` The Tunnel of Echoes | film 2A | "shattered… tunnels where rogue AIs, twisted into 'Data Wraiths,' hunt travelers" (film; "rogue workings" in the game, by rule 3); seals as puzzles (film); "I am Auto Garuheart. My father… named me for the rhythm that drives all things forward", "sparks and circuits, gears and code" (Auto 0); the Geargrave, Echo "made from gears and feathers… squeaked and hopped", "the ground began to shift" (Auto 5); "Machines can feel too" (Auto 2, Kip's line, given to Auto here); the Mars transmission "The Wells of Life are poisoned… the Technomancers have forgotten the Pact…" (film 2B) | The escort; Chronaegiselda's and Jai's lines; the time limit |
| `a2-vault` The Vault of Names | Auto 4 | "broke into the old city records, hidden deep below stone halls. Every Garu had been given a number, their real names erased", "'Wahinu. Ember. Koa.'", "With each name restored, the pages glowed", "He didn't just remember—he rewrote. And the Codex began to whisper back." (Auto 4); the Hidden Circle, the flameglass coin, "You are no longer a boy. You are the storm." (Auto 8) | Forge nodes as the names; the Wardstones; Auto's "I don't feel like a storm" |
| `a2-center` Hold the Center | Iam 6 | "The drone came fast. Steve rode to draw it away. Iam stayed to shield the children", "gathering tools, hiding scrolls, singing safety into stones", "drew a line of protection around their home", "'Not today,' she whispered", "Her race wasn't for escape. It was to hold the center." (Iam 6); "used his quill to trick the robot's signals… lights flickered and faded" (Steve 6); Brutus's feather "left by someone unseen" (Iam 8) | Three shafts, three Wardstones; the return of the lantern keepers |
| `a2-firewall` The Firewall Run | Auto 6 | "The empire traced him. Their drones hacked the sky and turned the wind wild", "a broken firewall maze—every wall changing, every word he typed sparking wild paths", "The rules are theirs… but the rhythm is mine", "Ember was slowing. She had given her all… 'You've earned your rest.' She nudged him one last time." (Auto 6); all of Auto 7 (the arrival of Timaru, Kip's "She came from the empire's edge… Alone. Escaped.", "Your name is Timaru…"); the mirror on Mt. Rainier (film 2B) | Five gates that each scribe a length of road; **choice `timaru`** and both of its pages |
| `a3-summit` The Summit Circuit | Steve 7 | "a big race in the mountains for… hidden Garu riders. There were no prizes—just the joy of riding together. Each rider brought their story", "Steve rode last… saw his children clapping at the edge of the track", "The mountain air was crisp and clean", "For a moment, everything felt right" (Steve 7); "natural hazards… riddles from ancient guardians", the Heart Temple (film 3A); the questions Who? Why? Which Way? (GDD, doc3) | Three shafts beside three guardians; the guardians' lines |
| `a3-songs` The Night of Seven Songs | Matikah 9 | "did not join the race… stood at the peak… She sang", "Let them race. I will sing the way." (Matikah 9); "On the day of the Great Ride, Iam didn't race. She stood on a high hill and sang. Her voice wove seven old songs into one", "Let them ride… I will be the wind that carries them." (Iam 9); "I did not tame my Garu. I followed her. And we arrived." (Matikah 8); "not merely pixels, but storied memories", the Dreamchain, the final decision (film 3B); "No finality. Only loops." (doc4, TEK8 Party System); "The sky was red with sunrise", "The Chicken Jockey rides again." (Auto 9); "The worlds are waiting." (doc3) | **Choice `dream`**; the seven choirs and stones; the held half; both endings; the Council's and Chronaegiselda's lines; Steve's "by committee" line |

## 5. The Codex

Every entry of `public/data/codex.js` carries its own source line. Sentences inside quotation marks there are
the source's. Three entries say in their own text that a joining idea is the studio's (the Silence as "the ninth
thing", Shadetech and "the empire" as one, the two ledgers as one).

## 6. Words changed on purpose

- "bitcoin mines" in the film script and doc7 is "the mines" in everything the council wrote (rule 2).
- "rogue AIs" is "rogue workings" (rule 3).
- `$QLX / $QLY / $QLZ` never appear; the Codex names the three lights QuiLuX, QuiLY, QuiLZ and gives the
  source's plain names Seed, Egg, Meteorite.
- Deltron 3030 (GDD addendum) is not mentioned anywhere (rule 6).
- No guild is named. The TEK8 "assembly roles" of doc4 were not used, to stay well clear of rule 4.

## 7. Second wave (2026-12-09, later)

- **Ground.** Every mission's map is written with Earth's `mapFromRows` legend through `field()` in
  `public/data/campaign/lib.js`. The prologue's mine and the Tunnel of Echoes are solid stone carved into rooms
  and narrow ways; the market has rows of stalls; the walkways are two crossings over water; the others have
  walls, water, wood and mist. All of this ground is the studio's draft: no source draws a map.
- **The prologue's gate.** Luminara will not leave while a cell is still shut (studio's draft; her line is ours).
- **Embers** (CONTRACT §10.2, from Capture the Forges): a bonus objective in The Ember Market and The Vault of
  Names. A freed Cryptofae picks up the ember left in an opened forge; walked to the Nexus it lights ten of road.
  Lost on the way, only the bonus fails. The lines said are ours.
- **Beacon** (CONTRACT §10.1, from MCTopia 0.9.0): one beacon south of the camp in Hold the Center, a bonus
  objective. Iam's line "Tending, never taking" is the contract's phrase for the rule; the rest is ours.

---

*Lines meant only for the studio are left out of this copy.*
