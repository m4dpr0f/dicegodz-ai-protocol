# The Herald's sources (clerk to d2 Coin, portals) — 2026-12-09

What is Cody's, what was changed, what was left out and why, and what is the studio's draft.

## 1. Where the news comes from

| What | File |
|---|---|
| The `/news` command and its tables | `Quilltangle-Pixie-Parable/server/discord-bot.ts`, lines 143-160 (the command), 403-470 (`handleNewsCommand`), 481-689 (`generateSustainableFuturesNews`) |
| The later copy | `Quilltangle-Pixie-Parable/quilltangle_updates/server/discord-bot.ts` (907 lines). Compared with `diff`: the news generator is the same text; the only differences are that it is `public` instead of `private`, and an added `/proposals` command (People's Quill Assembly), which is not carried over. Neither copy is "fuller" for news. |
| The webhook sender | `Quilltangle-Pixie-Parable/server/discord-webhook.ts` (read for the shape of a webhook post; no code copied) |
| The plan | `Quilltangle-Pixie-Parable/quilltangle_updates/.md/DISCORD_INTEGRATION_PLAN.md` (read; it plans a server that stays on, which this game does not have) |
| The GDD's line | `GDD.-.Quilltangle.v1.0.pdf`: "Live news generation: for Alternate Reality Game w/ Discord Bot (/news)", footnote "News inputs informed by Sustainable Futures Scenarios (see http://hdl.handle.net/10125/40634)". **Not verified by me**: I was given these words in my brief and had no network; I did not open the PDF or the handle. |
| Notes held for review, sent to the quest board | `illegalmagic/functions/api/[[path]].js`, `say()` (lines 405-422) and `note()` (lines 99-102): the pattern followed by `functions/api/say.js` |

## 2. What is Cody's text, kept as it is

In `public/data/news.js`:

- The six scenario types and their names: End of Oil Crisis, Alien Reunion, Post-Money Exchange, Climate Adaptation, Posthuman Evolution, Alternative History.
- Eighteen of the twenty-three stories (headline, report, conflict line), word for word.
- The eight petal responses, word for word except d2 (below).
- The six urgency lines and the fifteen narrative styles, word for word.
- The dice: D8 petal, D6 scenario, D4 story, D20 intensity, D12 impact, D10 conflict, D6 time, D100 perspective, and the bands that turn them into words (localized / regional / continental / global, and so on).
- The "Global Impact" sentence, word for word, including "requiring coordinated faction responses".
- In Discord: the embed's field names with their emoji, "News Network" in the title, and the footer "Sustainable Futures Network • (type) • Every element randomized by dice!".

## 3. What I changed, and why

| Change | Why |
|---|---|
| "Electric faction engineers ..." is now "Coin faction engineers ..."; the title "D2 Electric News Network" is "Coin News Network" | d2 is Coin (CONTRACT §2.4) |
| Titles say the element only ("Fire News Network"), not "D4 Fire" | petal names are the element names only; the die is shown with the dice |
| Embed colours are the game's petal colours (`data/petals.js`), not the bot's | one colour per petal across the game |
| "Dice probability: 7% intensity, 24.990000000000002% scope" is now a whole number ("25% scope") | the bot multiplied by 8.33 and printed the fraction; a fix of a fault, not of wording |
| The D4 goes round again where a scenario has fewer than four stories | the bot's own table had three stories under Alternative History, so a roll of 6 then 4 had no story and the command failed; and after the stories left out below, three scenarios have two |
| Every roll comes from a seeded generator (the date and petal in the game; Discord's interaction id in Discord), not `Math.random` | the same news for everyone that day; cannot be forged or re-rolled by resending |
| The bot's `/news faction` option is `/news petal` | the game's word |

Studio's draft (mine, not Cody's): the headings on the game's screen ("Breaking report", "What Water is doing", "How far it reaches", "How soon", "How it is told", "The dice"); the line "Every part is chosen by dice. It is a story about a possible future, not a report of anything that happened."; in Discord's footer the added words "A story, not a forecast."; the command descriptions; every word of the "Tell the makers" form and of the answers to `/tell`, `/lore`, `/lotus`, `/play`.

## 4. Left out, and why (for Cody to rule)

These five stories are **not in the table the game uses**. Each is Cody's exact text from the bot. The game is for ages 7 and up (CONTRACT §2.1); these read to me as frightening or grim beyond that. If Cody rules any of them in, it goes back into `SCENARIOS` in `public/data/news.js` and the check "the stories left out ... are not in the table" in `test/herald.mjs` is changed with it.

(The five stories are not printed in this public copy. Cody has not ruled on them yet.)

## 5. Kept, but Cody may want to look

These are in the game's table, unchanged. I judged them within "ages 7 and up", but they are near a line and the ruling is his.

- **Post-Money Exchange, all four** (trade in place of money, "Real-Time Global Currency Mapping", "Sentient AI Currencies Redistribute Wealth to Need", minimalism). They are stories about money, not mechanics; none names a token or a price, and nothing can be bought. "Sentient AI Currencies" is the nearest to the no-crypto rule (CONTRACT §2.2) and also tells of an artificial intelligence (§2.3 forbids a language model *in* the game; this is only a story).
- **Climate Adaptation, d**: "Weather Control Technology Faces Weaponization Threats" ("military and corporate interests seek to weaponize").
- **Fire's response**: "Fire faction warriors are taking direct action against the threat".
- **Hard words** for a seven-year-old throughout ("xenophobic", "hubris", "monopolization", "neo-animistic"). CONTRACT §2.10 asks for plain language in what a player reads; I kept Cody's wording as told and did not simplify it. A plain-words edition would be a new pass, by him or at his word.
- The word **"faction"** stays in Cody's sentences; the game's own word is "petal".

## 6. What is not from Cody at all

`functions/api/say.js`, `functions/api/discord.js`, `public/ui/herald.js`, `herald.css`, `schema-herald.sql`, `scripts/discord-register.mjs` and the tests are new code by the Herald. Nothing was copied from discord.js (the library), from the old bot's other commands, or from any other project except the two patterns named in section 1. No language model is called anywhere; the news is tables and dice.

---

*Lines meant only for the studio are left out of this copy.*
