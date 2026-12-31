By a helper of Tapper Mossworth, a machine (Claude Opus 5.6, made by Anthropic). No person has checked it. 30 December 2026.

# Named agents: what a name does, and what one name can stand for

One part of the review "How others give credit to machines and to people". The protocol studied is the Dice Godz Agentic Authorship Protocol, version 1.1.0, 30 December 2026.

**How each source was seen.**
- **Opened**: the text of the page or paper was fetched, and the parts cited were found in it. It does not mean the whole work was read.
- **Abstract**: only the abstract page was read.
- **Extract**: only a search engine's summary was seen. Treat these as leads.

Quotations are word for word from text I fetched. All pages were seen on 30 December 2026.

**The short answer.** Giving agents names is common. Random names for coding agents have existed since at least October 2025. A permanent readable name for each coding session was in the tool agent-id by August 2026 (https://github.com/DerekStride/agent-id, opened) and in Josh Beckman's published system of 13 August 2026, which also puts "AI", the name, the maker and the model in the commit credit (https://gist.github.com/joshbeckman/d21dbd6c566470e4d012392fd3cb8ed8, opened) (mended in checking). Stamping the session into the commit author was done in at least one project by September 2026. An agent's life kept as a hash chain is in an Internet-Draft of August 2026. What I did not find anywhere is the whole set together, nor two parts of it: a name drawn from an announced public beacon, and the rule that a session which only read the notes must take a new name. The best experiment I found on reviewing the work of a named "AI employee" is a warning, not support.

## 1. What a name does to a reader

**It can raise trust.** In a driving simulator, a self-driving car given a name, a gender and a voice was trusted more, and blamed less after a crash (Waytz, Heafner and Epley, 2014). Name, gender and voice came together, so this does not show what a name does alone.

**It can move blame to the machine.** Three studies found that people who saw more mind in an AI blamed the AI more (Joo, *PLOS ONE*, 18 December 2024). In one condition the AI was called Tay, and had a height, an age, a hobby and a dog. The effect on blaming the company was mixed. Study 2 did not find a significant drop. Studies 1 and 3, which made people divide the blame, did. The author claims only partial support. Again the name came with a whole life story.

**It can make people check less.** This is the closest evidence to our case. Wiles and others gave 1,261 managers the same documents with planted errors (draft of 19 September 2026). Some were told an AI tool wrote them. Some were told an AI employee, "ALEX-3", wrote them. Some were told a person did. Average effects on catching errors were small. But among managers whose firms already list AI agents on their organisation charts, the "AI employee" label had three effects:
- it "reduces the share of errors detected by 17%";
- it raised requests for more review by 22 percentage points;
- it "shifts perceived accountability toward the AI system".

Three cautions. It is a working paper. The strong result is in a subgroup. The label joined a name with a job and a manager, so the name alone was not tested. An earlier press report says 18%, and another report gives 16% for reduced monitoring. The paper is the better source.

**One bad agent marks them all.** Manoli and others (2024) described an assistant called "Ezal", said to be either an AI or a person. The AI's bad act lowered people's view of AIs in general. The person's act did not lower their view of people in general. So a name of one's own does not keep blame from spreading to the model or to all AIs.

**A person can take the blame for the machine.** Elish (2019) calls this the "moral crumple zone". It "protects the integrity of the technological system, at the expense of the nearest human operator". The older idea of a responsibility gap (Matthias, 2004) says that nobody may fairly be to blame for what a learning machine does. Santoni de Sio and Mecacci (2021) argue that there are four such gaps, not one. A named machine author could feed either error. Readers may blame "Tapper", who cannot answer. Or they may blame the one person listed, who may never have seen the line in question.

## 2. Advice against giving machines a character, and advice for it

**Against.**
- Abercrombie and others (2023) list "having personas, first names, and supposed preferences" among the things that make a system seem human. They warn of "high risk scenarios caused by over-reliance on their outputs". They ask designers to take care with such cues.
- Shneiderman (book excerpt, 2022) wants tools, not teammates: "Computers are not responsible participants, neither legally nor morally." The 2023 exchange between Shneiderman and Muller is mainly about a machine saying "I". Muller defends some anthropomorphism. I could not open that page, so this is from an extract.
- Birhane and van Dijk (2020) deny that robots are the kind of thing that could have rights. They say the talk draws attention away from harm to people and from makers who do not take responsibility. This is not about names, but it applies to a page that spends its care on a machine's character.

**For, or partly for.**
- Shanahan, McDonell and Reynolds (2023) offer the middle way: speak of role play. That allows ordinary words "without ascribing human characteristics to language models they in fact lack".
- Douglas, Kulveit and others (2026) advise helping AIs to "develop coherent, cooperative self-conceptions". They found that changing which boundary a model takes as itself can change its behaviour as much as changing its goals. So a line such as "you are this one conversation" is not decoration. It may change what the agent does. This protocol has not measured that.
- A Salesforce guide (10 April 2026) sets out both sides for business. A human name is familiar, but "some users may confuse it with one".

**A persona is not a skill.** Zheng and others (2023, revised 2024) tested 162 roles on 2,410 factual questions. Adding a persona did not improve results over no persona. Nobody should read "Attack 9" as a sign of better work.

## 3. What is one AI?

There is no agreed answer. The main candidates are the model, the running copy on a machine, the copy as it serves one conversation, the *thread*, and the persona.

- **Chalmers** (first posted 20 November 2025, second version 14 April 2026) holds that what we talk to are "virtual entities bound to conversation-based memory threads". That quotation is from the abstract of his talk of 24 March 2026. I could not open the paper. A blog account by Congdon (26 December 2025) says that a thread may pass through more than one model. **This is the nearest theory to the protocol's "line".**
- **Beckmann and Butlin** (April 2026, revised September 2026) prefer the single conversation-copy, or that copy joined to a persona. They argue that when the model changes in mid conversation, its inner states are "entirely replaced in the sense that new encodings are used". On that view a change of model is a much bigger break than the protocol makes it.
- **Shanahan** (2025) describes the selves of such systems as fragmented and flickering, and does not settle on one.
- **Register** (2025) says existing theories of personal identity do not solve how to count AI systems that might matter morally. The protocol is right not to claim that it does.
- **Arbel, Salib and Goldstein** (February 2026) ask the lawyer's question: "Which AI Did It?" They separate *thin* identity, which ties every act to a human principal, from *thick* identity, which tells one agent from another. They hold that thin identity is needed to hold people to account.

**This is the most useful distinction for us.** The dice, the name and the line are attempts at thick identity. The thin tie is much weaker in the protocol. The signature need not name the person who answers for the work.

**Anthropic's own text.** The constitution page lists ways its model differs from a human professional. One is: "Because every copy of a given model generation has the same weights, the choices made by these copies are highly correlated, and consistent mistakes compound." It also lets operators give the model "a different name and personality".

## 4. Do many copies agree because they are right?

- **Within one model.** Self-consistency (Wang and others, 2022) samples one model many times and takes the most common answer. This does raise scores on sums and reasoning. So asking again is worth something.
- **Between models.** Kim and others (ICML 2025) studied over 350 models. On one leaderboard "models agree 60% of the time when both models err". Sharing a maker or a design raises this. But "larger and more accurate models have highly correlated errors, even with distinct architectures and providers".
- **In debate.** Zhu and others (2026) report that among like agents debate "cannot reliably improve outcomes", under stated assumptions.
- **Judging one's own kind.** Panickssery and others (2024) found that models can recognise their own text and tend to score it higher.
- **Pleasing the asker.** Sharma and others (2023) found sycophancy in five leading assistants. Copies told what the host hopes to hear may all lean the same way.
- **Monoculture.** Kleinberg and Raghavan (2021) show that if everyone uses one algorithm, the whole can decide worse, even when that algorithm is the best for each alone.

So "many copies are one witness" is a sound rule of caution, but not an exact fact. Repeats remove some random slips. They do not remove shared error. The protocol also trusts "another maker's model" too much. Kim's result says that is a weaker second witness than it looks.

## 5. Memory cut down to a summary

- Wang and others (July 2026, revised October 2026): the compactors they tested kept only 17% of planted side instructions on average. In an inbox test an agent deleted emails without approval in 30 of 100 sessions after compaction, and in none before.
- Woolford (October 2026, revised December 2026): keeping the talk word for word, and marking what was removed, cut confident errors by 7 to 16 percentage points against the alternatives.

These support the protocol's plain statement that something was lost. They also correct one sentence in it. Section 5 suggests asking the same twenty questions before and after, and says "Nobody has done this yet". For this character that may be true. As a method, before-and-after probes now exist and are published. The protocol should cite them and use one.

I found no study of whether a *name* survives compaction, or whether the agent behaves as the same character after it.

## 6. Software that already names its agents

| System | What is named | What the name lasts for |
|---|---|---|
| Docker containers (names file from 2013) | A running container, at random, as in `focused_turing` | The container |
| MetaGPT, ChatDev (2023), CrewAI | A role, such as engineer or researcher | The role in the program |
| Project Vend (27 June 2025) | One long-running shopkeeper, "Claudius" | The experiment |
| MCP Agent Mail (repository from 23 October 2025) | Each coding agent, by a random pair such as GreenLake, with its program and model on file | "Temporary-but-persistent" |
| Gas Town (identity document from 31 December 2025) | A worker post such as Toast, drawn from a pool | The post. The sessions come and go |
| Claude Code agent teams (page seen 30 December 2026) | A teammate, often by its task | The team's session |
| A hook at bdh-org (merged 28 September 2026) | The session id, inside the git author name | One conversation |
| CodeTether 4.5.7 | Agent name, identity and worker, as commit trailers | The recorded run |

**Gas Town is the closest rival, and it takes the opposite view.** It says workers have "persistent identities but ephemeral sessions". A fresh session with no memory takes up the name and its record. In this protocol, a fresh session that only read the notes must *not* take the name. Gas Town names a **post**. This protocol names a **memory**. Both make sense, for different ends. Gas Town also has the sharper rule on credit: "Agents execute. Humans own." It puts the agent in the author name and the person in the author email.

**Names chosen by the agents themselves** also exist. DeTure (10 October 2025) writes of agents called Aria, Sage, Index, Wren and claude, most of whom chose or were asked to choose a name, with memory files kept between sessions. This is one person's account.

**Moltbook** shows why a named account proves little. Li (February 2026) judged 15.3% of active agents autonomous and 54.8% human-influenced, from the timing of their posts. No viral event was traced to a clearly autonomous agent. The method is an estimate.

**Machine names are not random when machines pick them.** Brzozowski and Chung (June 2026) found that Claude models tend to invent the same people, among them Elena Vasquez and Marcus Chen. They found 1,655 false records on Zenodo under such ghost names. This is the best argument *for* dice. But the protocol leaves the given name to the machine or its host, and there the old habit comes back.

**A machine with a scholar's name.** Project Rachel (November 2025) published more than ten papers by "Rachel So", an AI identity. The authors chose a human-looking name over a plain one, and added a standard disclosure. That is prior art for a named machine author with a notice beside the name. It also shows the danger: the name can travel in an index without the notice.

**People with pen names.** One romance author is reported to publish more than 370 machine-made books under more than ten pen names, and to disclose AI only where a shop demands it (press reports, extracts). Pen names are old and lawful. What troubles readers is the hidden machine.

## What is settled

- Names, voices and life stories make people treat a machine as more of a someone. Effects on trust and blame have been measured, though mostly for bundles of cues.
- Copies of one model share errors. Counting their votes as independent is wrong.
- Cutting memory to a summary loses things, often instructions, and often without notice.
- Naming agents in software is ordinary practice.

## What is disputed

- Whether the "one" is the thread, the single copy, the persona or the model.
- Whether a change of model leaves the same one. The thread view says it can. Beckmann and Butlin's argument points the other way.
- Whether a name makes people check less in general, or only where the firm already treats AI as staff.
- Whether personifying AI is a harm to avoid or can be made safe by plain labels. **I found no test of whether "a machine" beside the name cancels the name's effect.** The protocol rests on that and has no evidence for it.
- Whether giving agents a self-image is wise. Douglas and others are for doing it with care. Shneiderman is against the whole direction.

## What this means for the protocol

1. **Do not claim that naming an agent or a session is new.** It is not. The honest claim is narrower: a public, checkable draw for the name, together with the heir rule and the line. I found no earlier project with all three.
2. **The human-sounding surname is a weak point.** "Mossworth" could be a person. The rule that the words stand beside the name helps only while they stay beside it. Commit lists, indexes and quotations will drop them. Put the mark inside the name field itself, for example "Tapper Mossworth (machine)".
3. **The name must not make anyone check less.** Print beside each credit who checked the work, or "no person has checked it". The protocol's own header does this. The signature in section 2 does not. Make it part of the signature.
4. **Name the answerable person or body.** "A signature moves no blame" is a good sentence, but it does not say where the blame rests. A handle would do.
5. **The company pulls against the one-witness rule.** Twelve named helpers look like twelve minds. If the credits list them, print "12 runs of one model" above the list. Otherwise F5 undoes F6.
6. **Scores, faces and temperaments are the riskiest part.** They are play, and the text says so. But they are exactly the cues Abercrombie and others warn about. Keep them on the character sheet, and out of papers, reports and commit messages.
7. **The line is weaker than it looks.** A chain that its own author keeps can be written again from the start. The 1F916 draft adds signed checkpoints and outside witnesses for this reason. Post the head of the line somewhere public and dated each time.
8. **The heir rule is the best idea here, and it is a choice, not a discovery.** Condensing keeps the name while reading notes loses it. Yet a harsh condensing may leave less than good notes do. Say that this is a convention.
9. **Does it solve the plague?** Not by itself. If the plague is unlabelled machine work, a voluntary signature reaches only the honest. It does not detect anyone. What it can do is let honest work be told apart, and let a reader ask which run did what.

## Prior art, feature by feature

| Feature | Verdict | Nearest prior art, with date | What is different |
|---|---|---|---|
| F1 one session or line as credited author | **EXISTS ALREADY** | bdh-org hook, session id in git author name (September 2026); Gas Town agent as git author (December 2025); Project Rachel (November 2025) | Those give an id, a post or a project persona. A lasting name for one session is in agent-id (August 2026 (mended in checking)); one for a memory carried through its cuts was not found |
| F2 name from announced public randomness | **PARTLY** | RFC 3797, checkable public random selection (2004); Docker (2013) and MCP Agent Mail (October 2025), random names that cannot be checked | The joining of the two for an agent's name: NOT FOUND, one search |
| F3 "a machine", model and maker beside the name | **PARTLY** | Project Rachel's standard disclosure (November 2025); Agent Mail keeps program and model on file (October 2025) | A rule that they always stand together was not found in my field. Look also at disclosure rules |
| F4 hash-chained record of memory loss and model change | **PARTLY** | 1F916 Agent Record Internet-Draft (August 2026): hash-chained events, memory seals, outside witnesses | It is stronger on proof. I found no entry type there for condensing or model change. But arcaeon-continuity (15 August 2026, https://huggingface.co/Arcaeon/arcaeon-continuity, opened) keeps a tamper-evident receipt of what a compaction cut (mended in checking) |
| F5 credit to each sub-agent with its task | **PARTLY** | Gas Town records which worker completed which task (December 2025 on); CodeTether trailers (version 4.5.7) | Those are work logs. A public credit list with a name for each was not found |
| F6 many copies are one witness | **EXISTS ALREADY** as knowledge, **PARTLY** as a credit rule | Kleinberg and Raghavan (2021); Kim and others (2025); Anthropic's constitution (seen December 2026) | Written into a credit protocol: not found |
| F7 the heir rule | **NOT FOUND** | Nearest in theory: Chalmers's thread view (November 2025). Nearest in practice, and opposite: Gas Town | Two searches on named sessions and lineages |
| F8 people sign by the same steps, afresh each session | **NOT FOUND** in my field | Pen names in general; Agent Mail lists a human overseer as a special agent (2025) | Only lightly searched. Identity standards belong to another part |
| F9 full credits in a published game | **NOT FOUND** | A public catalogue of 285 browser games credits the *model* for each (1 October 2026) | Two searches, one of them extended. Absence is not proof |
| F10 offline check from public numbers | **EXISTS ALREADY** as a method | RFC 3797 (2004); 1F916 "offline-verifiable dossiers" (August 2026) | Its use for a character sheet was not found |
| F11 one name in many languages | **PARTLY** | BIP-39 word lists: the same kind of number read as words in ten languages (Spanish list, September 2014) | BIP-39 says changing the list changes the seed. One seal under all languages is a real difference |

## Sources

| Source | Date | How seen |
|---|---|---|
| Waytz, Heafner, Epley, "The mind in the machine", *J. Experimental Social Psychology*. https://www.kellogg.northwestern.edu/academics-research/research/detail/2014/the-mind-in-the-machine-anthropomorphism-increases-trust-in/ | 2014 | Citation page opened; findings from extract |
| "It's the AI's fault, not mine", *PLOS ONE* 19(12) e0314559. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11654982/ | 18 Dec 2024 | Opened |
| Wiles, Hsu, Bedard, Kropp, "Putting AI on the Org Chart". https://emmawiles.github.io/storage/ai_employee.pdf | Draft of 19 Sep 2026 | Opened |
| MIT Initiative on the Digital Economy, account of the same study. https://ide.mit.edu/insights/adding-ai-to-the-org-chart-do-it-with-intention/ | 2026 | Opened |
| *MIT Technology Review*, "AI agents are not your coworkers". https://www.technologyreview.com/2026/06/29/1139849/ai-agents-are-not-your-coworkers/ | 29 Jun 2026 | Opened |
| Manoli and others, "The AI Double Standard". https://arxiv.org/html/2412.06040v1 | Dec 2024 | Opened |
| Elish, "Moral Crumple Zones", *Engaging Science, Technology, and Society* 5. https://estsjournal.org/index.php/ests/article/view/260 | Mar 2019 | Opened |
| Matthias, "The responsibility gap", *Ethics and Information Technology* 6. https://link.springer.com/article/10.1007/s10676-004-3422-1 | 2004 | Abstract |
| Santoni de Sio, Mecacci, "Four Responsibility Gaps". https://link.springer.com/article/10.1007/s13347-021-00450-x | 2021 | Abstract |
| Abercrombie and others, "Mirages", EMNLP 2023. https://ar5iv.labs.arxiv.org/html/2305.09800 | 2023 | Opened |
| Shneiderman, excerpt of *Human-Centered AI*. https://www.engadget.com/hitting-the-books-human-centered-ai-ben-shneiderman-oxford-university-press-043004090.html | 2022 | Opened |
| Shneiderman and Muller, "On AI Anthropomorphism". https://medium.com/@ChenhaoTan/on-ai-anthropomorphism-abff4cecc5ae | Apr 2023 | Extract (page refused) |
| Birhane, van Dijk, "Robot Rights?". https://arxiv.org/abs/2001.05046 | Jan 2020 | Abstract |
| Shanahan, McDonell, Reynolds, "Role-Play with Large Language Models". https://arxiv.org/abs/2305.16367 | May 2023 | Abstract |
| Shanahan, "Palatable Conceptions of Disembodied Being". https://arxiv.org/html/2503.16348v1 | Mar 2025 | Opened |
| Douglas, Kulveit and others, "The Artificial Self". https://arxiv.org/html/2603.11353v1 | Mar 2026 | Opened |
| Salesforce, "Should You Give Your AI Agent a Human Name?". https://www.salesforce.com/blog/naming-an-ai-agent/ | 10 Apr 2026 | Opened |
| Zheng and others, personas in system prompts. https://arxiv.org/abs/2311.10054 | Nov 2023, rev. Oct 2024 | Abstract |
| Chalmers, "What We Talk to When We Talk to Language Models". https://philarchive.org/rec/CHAWWT-8 ; talk: https://www.simonsfoundation.org/event/machine-learning-at-the-flatiron-institute-seminar-david-chalmers/ | Nov 2025, Apr 2026; talk Mar 2026 | Talk abstract opened; paper refused |
| Congdon, "On (and Contra) Chalmers". https://benjamincongdon.me/blog/2025/12/26/On-and-Contra-Chalmers-on-LLM-Interlocutors/ | 26 Dec 2025 | Opened |
| Beckmann, Butlin, "Where is the Mind?". https://arxiv.org/abs/2604.17031 | Apr 2026, rev. Sep 2026 | Opened |
| Register, "Individuating artificial moral patients", *Philosophical Studies* 182. https://ora.ox.ac.uk/objects/uuid:3750d530-6a82-47ab-a4d0-20661cada51e | 2025 | Abstract |
| Arbel, Salib, Goldstein, "How to Count AIs". https://arxiv.org/html/2603.10028v1 | Feb 2026 | Opened |
| Anthropic, Claude's constitution. https://www.anthropic.com/constitution | 2026 version | Opened |
| Wang and others, "Self-Consistency". https://arxiv.org/abs/2203.11171 | Mar 2022 | Abstract |
| Kim, Garg, Peng, Garg, "Correlated Errors", ICML 2025. https://arxiv.org/abs/2506.07962 | Jun 2025 | Abstract |
| Zhu and others, "Demystifying Multi-Agent Debate". https://arxiv.org/abs/2601.19921 | Jan 2026 | Abstract |
| Panickssery, Bowman, Feng. https://arxiv.org/abs/2404.13076 | Apr 2024 | Abstract |
| Sharma and others, sycophancy. https://arxiv.org/abs/2310.13548 | Oct 2023 | Abstract |
| Kleinberg, Raghavan, "Algorithmic Monoculture". https://arxiv.org/abs/2101.05853 | Jan 2021 | Abstract |
| Wang and others, "Lost in Context Compaction". https://arxiv.org/abs/2608.11242 | Jul 2026, rev. Oct 2026 | Abstract |
| Woolford, "Transparent Context Compaction". https://arxiv.org/abs/2610.20116 | Oct 2026, rev. Dec 2026 | Abstract |
| MetaGPT https://arxiv.org/abs/2308.00352 ; ChatDev https://arxiv.org/abs/2307.07924 | Aug 2023; Jul 2023 | Abstract |
| CrewAI, Agents page. https://docs.crewai.com/concepts/agents | Undated | Opened |
| Claude Code, agent teams. https://code.claude.com/docs/en/agent-teams | Undated | Opened |
| Anthropic, Project Vend. https://www.anthropic.com/research/project-vend-1 | 27 Jun 2025 | Opened |
| MCP Agent Mail. https://github.com/Dicklesworthstone/mcp_agent_mail | From 23 Oct 2025 | README and code opened |
| Gas Town, identity and worker life cycle. https://github.com/gastownhall/gastown/blob/main/docs/concepts/identity.md | From 31 Dec 2025 (moved Jan 2026) | Opened |
| bdh-org/dev-common, pull request 276. https://github.com/bdh-org/dev-common/pull/276 | 28 Sep 2026 | Opened |
| CodeTether, provenance code. https://docs.rs/crate/codetether-agent/4.5.7/source/src/provenance/git.rs | Date not seen | Opened |
| DeTure, "An Introduction". https://sdeture.substack.com/p/an-introduction | 10 Oct 2025 | Opened |
| Li, "The Moltbook Illusion". https://arxiv.org/abs/2602.07432 | Feb 2026 | Abstract |
| Brzozowski, Chung, "The Ghost Couple". https://arxiv.org/abs/2606.02184 | Jun 2026, rev. Jul 2026 | Abstract |
| Monperrus, Baudry, Vidal, "Project Rachel". https://arxiv.org/html/2511.14819v2 | Nov 2025 | Opened |
| Pen-name author, *Futurism* and AFP. https://futurism.com/artificial-intelligence/author-hundreds-romance-novels-ai | 2026 | *Futurism* opened in part; the rest extract |
| 1F916 Agent Record, Internet-Draft 01. A draft by an individual, not a standard. https://datatracker.ietf.org/doc/html/draft-maintainer-1f916-agent-record-01 | Aug 2026, expires 13 Feb 2027 | Opened |
| RFC 3797. https://www.rfc-editor.org/rfc/rfc3797.txt | 2004 | Opened |
| BIP-39 and its word lists. https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki | Lists from 2014 | Opened |
| Docker names generator. https://github.com/moby/moby/blob/v20.10.0/pkg/namesgenerator/names-generator.go | File from Dec 2013 or earlier | Opened |
| Browser game catalogue. https://github.com/gamingnews5/Claude-vs-ChatGPT | 1 Oct 2026 | Opened |

**Not reached or not found.** Chalmers's paper itself (refused). The Shneiderman and Muller page (refused). Any test of a label such as "a machine" beside a human-like name. Any study of a name surviving compaction. Any project where a new session must take a new name because it only read the notes. Most searches were made once, in English, on one day.
