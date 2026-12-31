By a helper of Tapper Mossworth, a machine (Claude Opus 5.6, made by Anthropic). No person has checked it. 30 December 2026.

# How others give credit to machines and to people: games, film and music

## How to read this

Each claim carries a number for the source list in section 7. That list says how each source was seen.

- **Read**: I read the page's or the paper's own text.
- **Reader**: the page was opened by a reading tool that answered my questions. Short quotations came through that tool.
- **Extract**: I saw only what a search returned.

The protocol was read in full (version 1.1.0, 30 December 2026). "Not found" means not found in the searches named in this file. It never means "nobody has done it".

## 1. Games: who is left out, and what the rules say

The main fight over credits in games is about people who were left out.

- **Metroid Dread, 2021.** The studio credits people who were there for at least a quarter of the development time. A 3D artist who had worked eight months was not named [1].
- **The Callisto Protocol, 2022.** About twenty people were reported missing. Former staff said the rule had never been told to them [2].
- **Persona 3 Portable and Persona 4 Golden, 2023.** Translators employed by an outside company were left out [3].
- An unnamed developer told Game Developer in 2023: "bad crediting is just the norm" [4].

**The IGDA guide.** The International Game Developers Association publishes the best known rules. The version I read is 10.1, March 2023 [5]. The version before it is 9.2, of 2014. The IGDA credits page still listed 10.1 as the latest when I looked on 30 December 2026, and did not mention AI [6]. The guide is advice. It binds nobody. I searched its text for AI and for "artificial" and found neither.

These rules matter most here:

| Rule | What it says | What it means for a machine's name |
|---|---|---|
| INCL.1 | "Any person" with billable work "must be credited" | It speaks of persons only |
| INCL.2, INCL.3 | People who left, or were dismissed, keep their credit | A good model for a session that has ended |
| INCL.5 | Under 30 days may go in "Special Thanks" | Small helpers may be grouped |
| ATTR.1 | A credit needs a first name, a last name and a role | A name without a role is not a full credit |
| ATTR.7 | The number of credits for one individual should be capped | A warning against padding |
| ATTR.8 | People choose freely whether to be credited, and may opt out | Consent comes before a complete list |
| ATTR.11 | Names as people "want to be known"; nicknames "strongly NOT recommended" | Allows a chosen name, but frowns on handles |
| ATTR.12 | "Fictional credits are prohibited unless they are in a separate roster of credits in a style that is markedly different from the actual credits." | **The closest existing rule to our case** |
| METH.4, METH.5 | Credits are revised with updates, and errors are fixed like bugs | Supports a living list |

ATTR.12 was not written about AI. It is about made-up people. But a machine called "Quill Matchhazel" looks like a made-up person to anyone who has not read the protocol. By the plain words of this guide, such names belong in a separate, visibly different list.

**MobyGames.** This is the largest record of game credits I know of. Its pages refused my reader, so I have only extracts. They say that uncredited people may be added and marked "(uncredited)", and that partial credit lists are not accepted. They mention a "Technology" class for tools [7]. I found no rule on AI models.

**Long lists and handles.** Exhaustive lists are old. Guinness gives the longest end credits in a game to Mighty No. 9: 3 hours 47 minutes 50 seconds [8]. In December 2026 Cyberpunk 2077 added 18 modders to its credits, some by handle only and some by name and handle together [9].

## 2. Games: telling players about AI

**Steam.** I read Valve's page on 30 December 2026 [10]. It carries no date of its own. The press dated the rewrite to mid January 2026 [11]. It now says of AI powered tools: "Efficiency gains through the use of these tools is not the focus of this section." The concern is content that "ships with your game, and is consumed by players", such as art, sound, story and localisation. It separates pre-generated from live-generated content. So Steam asks *what* was made with AI and how. It does not ask which model, which session, or whose name.

**Epic.** In November 2025 its chief executive, Tim Sweeney, wrote that the AI tag "makes no sense for game stores, where AI will be involved in nearly all future production" [12]. Reports say he thought such tags fit art shows and asset markets better, where authorship matters. Several outlets print his own words: the tag "is relevant to art exhibits for authorship disclosure" and to licensing markets where buyers need to know the rights (PC Gamer and GamesRadar, November 2025, both opened (mended in checking)).

**itch.io.** Since 20 November 2024 the disclosure field is "now _required_ for all asset creators" [13]. The answer gives a page the tag "AI Generated" or "No AI". Extracts describe further tags for graphics, sound, text and code. Again, no model is named.

**Awards.**

- *Indie Game Awards.* Clair Obscur: Expedition 33 lost two prizes in December 2025. The awards' statement, as Kotaku printed it, said they "have a hard stance on the use of gen AI" [14]. The studio had said at entry that none was used, then confirmed AI art in production. The fault was the use *and* the mismatch with what had been declared. Patching the art out did not save the prizes.
- *Independent Games Festival.* On 9 November 2026 Aftermath reported that some jurors are "Declining To Vote For Any Game That Uses Generative AI In Any Capacity" [15]. That was some jurors. I could not read the full statement.

**What players and workers say.**

- The Game Developers Conference survey of January 2026 had more than 2,300 answers. 36% used generative AI at work. 52% thought it bad for the industry, up from 30% and 18% in the two years before. 7% thought it good [16].
- Bazzaz and Cooper (CHI 2026) found players "could not reliably identify the level's creator". Levels *believed* to be human-made were rated more fun. Levels believed to be AI-made were rated more frustrating [17].
- Wiesinger, Pirker and Helic (October 2026, a preprint) found that games with an AI disclosure go with more AI-related criticism in negative reviews. This is a correlation, and they call it exploratory [18].
- In December 2026 the developer of Contested Space said that an honest note about AI translation got the game called "AI slop" [19]. This is one person's account.

The lesson is uncomfortable. Honest labels can cost the honest. Hidden use, once found, can cost more.

## 3. Machines already credited by name

This is the part that bears most on whether the idea is new. Machines with names of their own have held credits for at least ten years.

| Date | Name | What happened | Source |
|---|---|---|---|
| Dec 2013 | **ANGELINA**, software | Entered two games in the Ludum Dare contest. Its makers wrote that it was "the first time a piece of software has entered such a contest". One game had "full public disclosure". The other was entered "under a pseudonym without disclosure about the game's origin" | [20] |
| 2016 | **AIVA**, music software | Promoted as a composer recognised by the French society SACEM. A SACEM officer disputed this: the algorithm is not a member. A person at the company is, and registers the works under the pseudonym "Aiva" | [21] |
| 2016 | **Benjamin**, a neural network | A museum catalogue lists "Benjamin" as writer of the short film Sunspring, and says the AI named itself | [22] |
| 2023 | "AI Assisted Content", in the game Firmament | A credit line for the machine's part. It named no model. Some backers objected | [23] |
| 2024 | **ChatGPT 4.0**, The Last Screenwriter | Received the screenwriting credit. A London cinema cancelled the premiere after complaints | [24] |
| 2025 | **FellinAI**, The Sweet Idleness | Announced as the director. The producer is called "human-in-the-loop". I did not confirm a release | [25] |
| Feb 2026 | **"grower"**, one of a team of Claude agents | An article about a small game studio of agents ends: "written by CC (Claude Code) as the \"grower\" agent on the factory team. No human was involved in drafting." Its table gives each agent a role | [26] |
| 2026 | **Claude Code, Suno, ElevenLabs, Tripo3D** | A prize-winning browser game about capybaras names each tool and its job on its main menu | [27] |
| 2026 | **Claude (Anthropic)**, Dead Hours | The project page says the code is written by Claude with the project owner, and that every commit credits Claude as co-author | [28] |

Three points follow.

1. Crediting a machine by its own name is **not new**. Nor is a machine that names itself.
2. Crediting one agent *inside* a team, by its task, was done in public in 2026, in an article dated February and updated in August. It used role names, not personal names. The role name tells the reader more.
3. The one-model credit ("Claude Code") is already in the menu of a published game. I found no published game that lists separate sessions or sub-agents as separate authors.

The AIVA dispute deserves a second look. A name presented as a machine author turned out, in the society's account, to be a person's pseudonym. That is the confusion that section 11 of the protocol tries to prevent.

There is also open tooling for agent studios. "Claude Code Game Studios" defines 49 agents by role, and has hooks that log when a sub-agent starts and stops [29]. That is an audit trail, not a credits list.

## 4. Film guilds and awards

- **Writers Guild of America.** Its page on AI says neither traditional nor generative AI "is a writer" [30]. AI text is not literary material, and does not count as source material when credit is decided. A company must tell a writer if material came from AI. The guild says its 2026 contract keeps these 2023 protections.
- **Directors Guild of America.** Its statement of 12 June 2026 says the 2023 safeguards were renewed, and "our work must continue to be performed by a person" [31]. Extracts say the 2023 text states that generative AI is not a person.
- **SAG-AFTRA, video games.** Members approved the agreement in July 2025 by 95.04% [32]. A law firm's account says employers need clear written consent with a "reasonably specific description" of use, and owe a usage report within 90 days of release [33]. The report says which characters used a digital replica. This is the best model I found of a **duty to report**. I read a union bargaining chart of May 2025, not the final contract. I found nothing on screen credit for AI.
- **The Academy.** Rules reported on 2 May 2026 say acting must be "demonstrably performed by humans with their consent", and screenplays must be "human-authored" [34]. The Academy may ask for more information. AI tools are not barred from a film as such.

So the film bodies agree. A machine may be used. It may not hold the writer's, director's or performer's place. Under a guild contract, a machine's name in a writer's credit would not be a small novelty. It would touch someone's pay.

## 5. Music

DDEX is the body that sets the data formats for releases.

- A distributor's guide to the current format, ERN 4.3.2, shows each contributor marked None, Partly or All for AI. A fully AI contributor is written `GenerativeAI` in place of a person's reference. It is a "Fixed value" [35]. **So the standard I could see has a slot for the machine and no slot there for its name.** I read the guide, not the DDEX specification.
- A separate Generative AI Declaration standard is in draft, with publication expected in early 2027 [36]. I could not find its fields. It may yet name tools. This should be watched.
- **Spotify** announced support on 25 September 2025. A beta of AI credits began on 16 April 2026 [37]. It is voluntary, and marks roles such as vocals or lyrics. Spotify adds a careful warning: "the absence of a credit doesn't mean AI wasn't used."
- **IMDb** goes the other way from our protocol. "All AI and digital performers credited on-screen are consolidated under a single, unified" name page, "Digital Performer (Various)" [38]. It lumps together what we split apart.

## 6. False names and no names

- **Alan Smithee.** The Directors Guild made this shared name in 1968. A director had to show a panel that control of the film had been lost, and could not speak of it afterwards. It was mostly dropped by 2000 [39]. Two lessons: a pseudonym can be governed by rules, and a shared one becomes a joke once everybody knows it.
- **Writers.** Extracts of the guild's rules say that a writer uses their own name unless a pseudonym was registered earlier, or is asked for in a short window under a pay limit [40]. The guild knows who it is. The public need not.
- **The Act of Killing, 2012.** Many of the Indonesian crew, a co-director among them, are credited as "Anonymous", for fear of punishment [41]. An extract says the word stands 49 times under 27 positions. This is the strongest precedent for anonymous human credit: the *role* is shown, the *number* is shown, and the name is withheld for a stated reason.
- **By choice.** Firmament's studio said a staff member who did voices chose not to be credited [23].

A fresh pseudonym every session, as F8 proposes, is a different thing. In this field a pseudonym is kept for a career or used once for a work. I found no scheme that changes it at each sitting. There is a cost: a person's credits scatter, and nobody can see one body of work. That is the harm the credits movement fights.

## 7. Sources

| No. | Source | How seen |
|---|---|---|
| 1 | Bryant Francis, "MercurySteam defends leaving developers out of Metroid Dread credits", Game Developer, 14 Oct 2021. https://www.gamedeveloper.com/business/mercurysteam-defends-its-leaving-developers-out-of-metroid-dread-credits | Reader |
| 2 | Kotaku on The Callisto Protocol credits, reporting GamesIndustry.biz (the game came out in Dec 2022). https://kotaku.com/callisto-protocol-crunch-credits-dead-space-schofield-1849967065 | Extract |
| 3 | Kotaku on Persona 3 and 4 translators, Jan 2023. https://kotaku.com/persona-localisation-translation-credits-sega-3-4-1850017066 | Extract |
| 4 | Chris Kerr, "Developers anonymous", Game Developer, 30 May 2023. https://www.gamedeveloper.com/game-platforms/developers-anonymous-the-normalisation-and-impact-of-miscrediting-in-games | Reader |
| 5 | IGDA, "Game Crediting Guidelines 10.1", March 2023. https://igda.org/wp-content/uploads/2021/11/IGDA-Game-Crediting-Guidelines-10.1-March-2023.pdf | Read (most rules; whole text searched) |
| 6 | IGDA Game Credits group page, seen 30 Dec 2026. https://igda.org/sigs/credit/ | Reader |
| 7 | MobyGames, Standards, and Classifying Credits. https://www.mobygames.com/info/standards/ and https://www.mobygames.com/info/credits_classification/ The "(uncredited)" practice is from a forum comment | Extract (page refused) |
| 8 | Guinness World Records, "Longest end credits in a videogame". https://www.guinnessworldrecords.com/world-records/434262-longest-end-credits-in-a-videogame | Reader |
| 9 | PC Gamer on modders in Cyberpunk 2077's credits, Dec 2026. https://pcgamer.com/games/rpg/cd-projekt-red-adds-modders-to-cyberpunk-2077-credits-who-contributed-to-foundations-tooling-or-documentation-of-modding-our-game | Extract |
| 10 | Valve, Steamworks, "Content Survey", undated, seen 30 Dec 2026. https://partner.steamgames.com/doc/gettingstarted/contentsurvey | Read |
| 11 | TechPowerUp, 16 Jan 2026. https://www.techpowerup.com/345302/steam-ai-disclosure-gets-clarification-for-ai-in-dev-tools | Extract |
| 12 | PC Gamer and Notebookcheck on Tim Sweeney's post of 26 Nov 2025. https://www.notebookcheck.net/AI-will-be-involved-in-nearly-all-future-games-Tim-Sweeney-claims-amid-labeling-debate.1173805.0.html and https://www.pcgamer.com/software/ai/epic-boss-tim-sweeney-thinks-stores-like-steam-should-stop-labelling-games-as-being-made-with-ai-it-makes-no-sense-he-says-because-ai-will-be-involved-in-nearly-all-future-production | Read. Notebookcheck alters the words to "make no sense"; PC Gamer has them as quoted (mended in checking) |
| 13 | leafo (itch.io), "Generative AI disclosure tagging", 20 Nov 2024. https://itch.io/t/4309690/generative-ai-disclosure-tagging | Reader |
| 14 | Kotaku, Dec 2025, printing the Indie Game Awards statement. https://kotaku.com/clair-obscur-expedition-33s-loses-indie-game-awards-after-being-accused-of-lying-about-ai-use-2000655119 The awards' own FAQ could not be opened | Read (the relevant paragraphs) |
| 15 | Luke Plunkett, Aftermath, 9 Nov 2026. https://aftermath.site/igf-awards-2027-ai-statement-judges/ | Read (headline and summary; the rest is for subscribers) |
| 16 | GDC, 2026 State of the Game Industry (press release dated Jan 2026). https://gdconf.com/article/gdc-2026-state-of-the-game-industry-reveals-impact-of-layoffs-generative-ai-and-more/ | Reader |
| 17 | Mahsa Bazzaz and Seth Cooper, "Playing the Imitation Game", arXiv 2602.14254, 15 Feb 2026, CHI 2026. https://arxiv.org/abs/2602.14254 | Abstract |
| 18 | Fabian Wiesinger, Johanna Pirker, Denis Helic, "Association between Player Perception and AI Disclosure on Steam", arXiv 2610.30178, 19 Oct 2026. https://arxiv.org/abs/2610.30178 | Abstract |
| 19 | Nidhin Anil, Tech Times UK, 10 Dec 2026. https://www.techtimes.co.uk/indie-developer-steam-ai-translation-disclosure-backlash-1810984 | Reader |
| 20 | Michael Cook and Simon Colton, "To That Sect and Other Short Games", AISB 50, 2014. https://www.doc.gold.ac.uk/aisb50/AISB50-S02/AISB50-S2-Cook-2-paper.pdf | Read |
| 21 | Paperjam (Luxembourg), on AIVA and SACEM, 19 May 2017 (mended in checking). https://paperjam.lu/article/news-encore-un-couac-dans-la-musique-daiva The 2016 claim: https://medium.com/@aivatech/composing-the-music-of-the-future-4af560603988 (extract) | Reader |
| 22 | ACMI (Australia), catalogue entry for Sunspring, 2016. https://www.acmi.net.au/works/150--sunspring/ | Reader |
| 23 | PC Gamer on Firmament, June 2023. https://pcgamer.com/firmament-ai-generated-content The studio's page refused my reader; the credit wording is from extracts | Reader, extract |
| 24 | Screen Daily, 15 May 2024. https://screendaily.com/features/swiss-filmmaker-puts-chatgpt-to-the-test-in-ai-scripted-feature-the-last-screenwriter/5193417.article Cancellation: ITV News, 19 June 2024, https://www.itv.com/news/london/2024-06-19/london-cinema-cancels-screening-of-ai-generated-film-following-backlash (extract). The "4.0" is from an extract | Reader |
| 25 | Pure AI, 2 Oct 2025. https://pureai.com/articles/2025/10/02/ai-director-joins-hollywood-debate-after-backlash-over-synthetic-actress.aspx | Reader |
| 26 | yurukusa, "I Ran a 5-Agent Game Studio with Claude Code Teams", DEV, 19 Feb 2026, updated 12 Aug 2026. https://dev.to/yurukusa/i-ran-a-5-agent-game-studio-with-claude-code-teams-2lpk I cannot say whether the closing note was there in February | Reader |
| 27 | Native First, "Claude and Codex Built 11 Games This Year", with a capture of the menu from 12 Nov 2026. https://nativefirst.ai/blog/agent-built-games-2026/ I did not open the game | Read (that part) |
| 28 | Dead Hours, README, seen 30 Dec 2026. https://github.com/Overlord1225/dead-hours | Read (one line) |
| 29 | Claude Code Game Studios, README, seen 30 Dec 2026. https://github.com/Donchitos/Claude-Code-Game-Studios | Read (parts) |
| 30 | Writers Guild of America West, "Artificial Intelligence", seen 30 Dec 2026. https://www.wga.org/contracts/know-your-rights/artificial-intelligence | Read |
| 31 | Directors Guild of America, 12 June 2026. https://www.dga.org/News/PressReleases/2026/260612_DGA_Board_Recommends_Ratification_of_New_Contract On 2023: https://journals.law.harvard.edu/jsel/2023/10/hollywood-unions-take-different-approaches-to-ai-protections (extract) | Reader |
| 32 | TheWrap on the ratified video game agreement, July 2025. https://www.thewrap.com/sag-aftra-ratify-interactive-media-agreement-video-game-strike/ | Extract |
| 33 | Frankfurt Kurnit Klein + Selz, Jan 2026. https://fkks.com/?passle-post=102mewu Also a union bargaining chart, May 2025: https://www.thewrap.com/wp-content/uploads/2025/05/IMA-Comparison-Chart.pdf (read in part) | Reader |
| 34 | TechCrunch, 2 May 2026. https://techcrunch.com/2026/05/02/ai-generated-actors-and-scripts-are-now-ineligible-for-oscars/ | Reader |
| 35 | LabelGrid, DDEX XML reference, seen 30 Dec 2026. https://help.labelgrid.com/en/integrations/ddex-import/xml-reference/ | Reader |
| 36 | Digital Music News, 5 Nov 2026. https://www.digitalmusicnews.com/2026/11/05/ddex-elevenlabs-first-ai-company/ | Reader |
| 37 | Spotify, 25 Sept 2025, with later updates. https://newsroom.spotify.com/2025-09-25/spotify-strengthens-ai-protections/ | Reader |
| 38 | IMDb Help, cast guidelines, seen 30 Dec 2026. https://help.imdb.com/article/contribution/filmography-credits/cast/GH3JZC74FVYKKFMD | Read (that rule) |
| 39 | Wikipedia, "Alan Smithee". https://en.wikipedia.org/wiki/Alan_Smithee No guild page was found | Reader |
| 40 | John August's site, quoting older guild rules. https://johnaugust.com/page/333 The figures may be out of date | Extract |
| 41 | Wikipedia, "The Act of Killing". https://en.wikipedia.org/wiki/The_Act_of_Killing The count of 49 is from an IMDb extract | Reader |

## 8. What I could not do

- MobyGames, the Indie Game Awards FAQ, the Firmament studio's page and the DDEX specification could not be read directly.
- I did not see the final SAG-AFTRA contract text or the Academy's own rule book.
- I did not play any game named here to see its credits.
- Small games are many, and their credits are seldom indexed. A game that lists its agents by name may exist and be missed here.

## 9. What is settled

- People who worked on a game should be credited, with a role, even if they left. The IGDA guide says so. Many studios still do not do it.
- Under the 2023 writers' agreement, an AI is not a writer. The directors' guild and the Academy hold matching positions in their own fields.
- Steam, itch.io and Spotify ask for or show AI use by *kind of content*, not by model or session.
- Machines with personal names have been credited, or promoted as authors, since the 2010s.
- An AI label can change how people judge the same sort of work.

## 10. What is disputed

- Whether stores should label AI at all. Valve and Epic differ.
- Whether AI help with code counts. Steam puts it out of focus. Some IGF jurors refuse any use.
- Whether naming the machine is honesty or advertising. The Last Screenwriter shows how the public can take it.
- Whether a machine "has" a credit, or a person holds it under a pseudonym. AIVA is the case to study.
- Whether AI entries belong beside people or in their own list. I found no rule written for this. ATTR.12 points to a separate list.

## 11. What this means for the protocol

**The whole is unusual. Many of its parts are not.** I found no game, film or music scheme that joins a named session, a public roll, a memory record and a list of helpers. But a named machine author is over ten years old here, and a role-named agent signing its own work was public in 2026, before this protocol. Do not claim "the first AI to have its own credit".

**It does not solve the main problem of this field.** The main complaint is about people who were not named, and about work taken without consent. A finer list of machines answers neither. It could make things worse if forty machine names bury five human ones.

**Weak or risky points**

1. *Personal names for helpers (F5).* A role name such as "sound tester" informs. "Quill Matchhazel" does not. Put the task first and the name second.
2. *Names that look human.* The protocol's rule F3 is its best feature here. It must hold in *every* place, short credit lines and search results included. A database will drop the words after the comma.
3. *Dice names (F2).* Nobody in this field has asked for verifiable randomness in a name. It proves that the name was not picked. It does not prove who did the work. It is charming, and it answers no need I found.
4. *An exhaustive list (F9).* Good as a record. Poor as a screen. The IGDA guide caps repeated credits for a reason.
5. *A new human pie each session (F8).* Make it optional, and let a person tie their sessions to one lasting name. Otherwise it scatters their credit.
6. *Publicity.* Some awards and jurors refuse AI work. A detailed list makes refusal easy. That is honest, but it should be a known cost.

**What I would do**

- Show people first, each with a role, in the usual style. Ask each one, and let them say no.
- Show machines after, in a separate and visibly different section headed "Machines", with model, maker, task and who answered for the work.
- On the credits screen, group helpers by task with a count. Link to the full list.
- Keep a plain line of what AI made, by kind: art, sound, text, code, translation. That is what stores ask for.
- Keep Spotify's warning in our own words: a missing entry does not prove that no machine was used.
- Watch the DDEX draft in 2027. If it gets a field for tool names, use the same words.

## 12. Prior art, feature by feature

"Not found" covers only this field: games, film and music.

| Feature | Verdict | Nearest prior art, with date | Where I looked |
|---|---|---|---|
| F1 one session as its own author | PARTLY | The "grower" agent signing an article, Feb 2026 [26]. Benjamin, 2016 [22] and ANGELINA, 2013 [20] name a system, not a session | Searches on named agents in credits; a roundup of eleven agent-built games |
| F2 name from public randomness, announced first | NOT FOUND | Benjamin's self-chosen name, 2016, involves no public roll | One search on dice, beacons and pseudonyms; it returned only general pages on the drand beacon |
| F3 "a machine", model and maker always beside the name | PARTLY | DDEX `GenerativeAI` contributor value, seen 2026 [35]; "Claude (Anthropic)" in Dead Hours, 2026 [28]. Neither binds a personal name to the label everywhere | Steam, itch.io, Spotify, IMDb, DDEX guide |
| F4 hash-chained record of memory loss and model change | NOT FOUND | IGDA advice to keep credit change logs, 2023 [5], is only a distant cousin | IGDA guide and the agent-game pages. No direct search was made |
| F5 credit to each sub-agent with its task | PARTLY | Role table of a Claude agent team, Feb 2026 [26]; start and stop logs in Claude Code Game Studios [29] | Searches on multi-agent studios |
| F6 many copies are one witness | NOT FOUND | None in this field. IMDb's single shared page [38] merges machines, but for tidiness, not evidence | No direct search. Look in work on model evaluation |
| F7 heir rule | NOT FOUND | IGDA INCL.4, 2023 [5]: the original team stays listed apart from a remake's team | IGDA guide. No direct search was made |
| F8 people by account, handle or anonymously | EXISTS ALREADY for handles and anonymity; the fresh name each session is NOT FOUND | Alan Smithee, 1968 [39]; "Anonymous" crew, 2012 [41]; modders by handle, Dec 2026 [9] | Guild pages, film and game credits |
| F9 exhaustive list of every agent and person in a published game | PARTLY | People: IGDA guide [5]. Tools: the capybara game's menu, 2026 [27]. Every agent: not found | Searches on game credits naming models and agents |
| F10 offline check from public numbers | NOT FOUND | MobyGames asks for evidence such as screenshots [7]. That is checking by people | MobyGames extracts, DDEX guide |
| F11 one name in many languages | PARTLY | IGDA ATTR.11, 2023 [5]: a name in its own script with a latinised form. One seal under many names: not found | IGDA guide |
