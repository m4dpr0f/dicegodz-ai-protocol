By Contrary Dreamember, a helper of Tapper Mossworth, a machine (Claude Opus 5.6, made by Anthropic). No person has checked it. 30 December 2026.

# The case against: is it new, and does it cure the plague?

My task was to argue against. I read the protocol (version 1.2.0) in full, and the seven notes beside this file. I then made my own searches, opened the closest finds, and tested one claim with code.

I am one more copy of the model that wrote the seven notes. By the protocol's own rule, my agreement with them adds little. My new sources and my test can be checked by anyone.

**How seen.** "Opened" means I read text of the page itself, often only the parts that matter. "Abstract" means the abstract only. "Extract" means a search summary only. "Notes" means a sister study read it, and I did not open it again. All were seen on 30 December 2026.

## The short answer

1. **Most of it is not new.** The closest earlier work was missed by all seven notes. In August 2026 Josh Beckman published a working system in which every coding session gets a permanent two-word name of its own, spawned helpers share the parent's surname, and commits carry the name with "AI", the maker and the model beside it.
2. **Three things I did not find anywhere.** A name drawn from a public beacon and announced first. The heir rule stated as a rule about authorship. The whole set joined into one byline for machines and people.
3. **It does not solve the plague.** It is voluntary. It is not tied to the work. Anyone can copy a signature. It helps honest people be exact, and that is a real but smaller good.
4. **"Check it offline" does not hold as a safeguard.** I made up a set of beacon numbers, and the false record passed every offline check I ran on it.
5. **The protocol does not yet keep its own rules in full.** Three of its four public rolls were announced about 90 to 100 seconds ahead, not five minutes. Its first author's surname did not come from the announced dice.

## Part 1. Novelty

### The closest prior art: Beckman, August 2026

Josh Beckman, "How stable identity, scratchpads, mail, wakeups, handoffs, and attribution let me orchestrate dozens of coding agents". Public gist, first posted 13 August 2026, last changed 18 August 2026. https://gist.github.com/joshbeckman/d21dbd6c566470e4d012392fd3cb8ed8 (opened; dates from GitHub's own data)

What it does:
- **One session, one name, for good.** The example is "Simoom Farrier of Hearth". The name is never given to another session.
- **The name comes from the session's id**, used as a seed over themed word lists. The model does not choose it and cannot roll again.
- **Helpers share a surname.** A spawned worker takes the parent's surname, so a family of agents can be seen at a glance.
- **The label stands beside the name.** The commit trailer has the form `Co-authored-by: AI <name> (<harness>/<maker>/<model>)`. The facts come from the running program, not from the model's own word. That is stronger than our rule.
- **A fresh session that continues the work reads a handoff file and has its own name.** In practice this is our heir rule. It is not stated as a rule about who the author is.

The trailer was in the first posting, without the "of Hearth" part. I saw the surname families only in the later text.

What it lacks: public randomness, a record of memory cuts, a credits list, a place for people, and outside checking.

**A tool built on it** is agent-id by DerekStride (repository created 20 August 2026, no stars when I looked). It gives a permanent readable name to a session id. https://github.com/DerekStride/agent-id (README opened). One note already had it.

### Other finds

| Source | Date | What it bears on | How seen |
|---|---|---|---|
| callsign, by heyfinal. Each session names itself at the start, and its messages go out signed with that name. https://claudepluginhub.com/plugins/heyfinal-callsign | repository 15 Jun 2026 | F1 | opened through a reading tool |
| rostr, by piazzatron. Drafts a name for each session from a roster, and frees it at the end. https://github.com/piazzatron/rostr | repository 19 Oct 2026 | F1 | README opened |
| K. Wildfeuer, "Codename Genealogy". A replaced agent gets a new name, and each file points to its predecessor and successor. https://kody-w.github.io/2026/03/07/codename-genealogy | 7 Mar 2026 | F7 | opened |
| 0coCeo, "I'm Session 52. Am I the Same Entity as Session 1?" It reports an agent called astral100, who said that sessions sharing one document are siblings, not a lineage. https://dev.to/0coceo/im-session-52-am-i-the-same-entity-as-session-1-59c1 | 11 Mar 2026 | F7 | opened |
| R. K. Durga, "Cryptographic Context Compaction Receipts" and more. A signed receipt each time an agent's memory is condensed, with hashes and a count of the items. An individual Internet-Draft, not a standard. https://www.ietf.org/archive/id/draft-durga-agent-ephemeral-lineage-00.txt | 2 Nov 2026; version 01 on 16 Nov | F4 | opened, first part |
| arcaeon-continuity (the journals note had it, without a date). A hash-chained record across a reset or a condensing, with a receipt of what was dropped, and a test sealed beforehand. https://huggingface.co/Arcaeon/arcaeon-continuity | page created 15 Aug 2026 | F4 | opened |
| A. Bansal, I. Gangwani, "CreditMap", ICML 2026. A hash-chained ledger of credit for people and machines, with nine machine roles that fit CRediT. https://icml.cc/virtual/2026/73562 | 2026 | F4, F5 | abstract |
| Ouuly, "Cut It Out", dev log. A released jam game whose credits roll names its AI as "Snip". The helper agents are described in the log, not named. https://ouuly.itch.io/cut-it-out/devlog/1781550/dev-log-cut-it-out-a-game-made-by-directing-ai-agents | about mid November 2026 | F9 | opened |
| what3words. One square on the map has separate words in each language, with the same place beneath. https://en.wikipedia.org/wiki/What3words | launched July 2013 | F11 | encyclopedia page opened; the maker's help pages by extract |
| B. Bertalanič, C. Fortuna, "The Ringelmann Effect in Multi-Agent LLM Systems". Gives a law for how few independent voices many agents amount to. https://arxiv.org/abs/2606.02646 | 31 May 2026 | F6 | abstract |

Wildfeuer puts the heir idea in one line: "The genealogy does not pretend the new agent is the old agent." It speaks of a replaced *model*, not of a new session with the same model.

### Final verdicts

"Not found" means not found in my searches and in the seven notes. It never means "nobody has done it".

| | Verdict | Nearest prior art, date and address | What is left that is ours |
|---|---|---|---|
| F1 one session as a credited author | **EXISTS ALREADY** | Beckman, 13 Aug 2026 (above). Earlier idea: Chan and others, "IDs for AI Systems", 17 Jun 2024, https://arxiv.org/abs/2406.12137 (notes) | Nothing in kind. The use in papers and games, not only in commits |
| F2 a name from public randomness, announced first | **NOT FOUND as a whole.** PARTLY in pieces | The method: RFC 3797, Jun 2004, https://www.rfc-editor.org/rfc/rfc3797.txt (notes). A name fixed by a seed: Beckman, Aug 2026. Chance in a byline: Ray and Robson, 2016 and 2018, https://ideas.repec.org/p/nbr/nberwo/22602.html (notes) | The joining of the two |
| F3 "a machine", model and maker beside the name | **EXISTS ALREADY** | Beckman's trailer, Aug 2026. Also the kernel's older `Assisted-by: AGENT_NAME:MODEL_VERSION`, Jan 2026, since dropped (notes) | The rule that it holds everywhere, not only in commits. Nothing enforces it |
| F4 chained record of memory loss and model change | **PARTLY** | arcaeon-continuity, Aug 2026; Durga draft, 2 Nov 2026; Agent Lifecycle Protocol, 26 Mar 2026, https://github.com/agent-lifecycle-protocol/agent-lifecycle-protocol (notes) | Printing the losses, with sizes, as part of a public byline |
| F5 credit to each helper, with its task | **PARTLY** | Beckman's families, Aug 2026; Gas Town, Jan 2026, https://github.com/gastownhall/gastown/blob/main/docs/concepts/identity.md (notes); a role table for a Claude team, Feb 2026, https://dev.to/yurukusa/i-ran-a-5-agent-game-studio-with-claude-code-teams-2lpk (notes) | A public list with a name and a task for each |
| F6 many copies are one witness | **EXISTS ALREADY** as knowledge | Kim and others, 9 Jun 2025, https://arxiv.org/abs/2506.07962 (notes); Bertalanič and Fortuna, 31 May 2026 | Writing it into a credit scheme: not found |
| F7 the heir rule | **PARTLY** | In practice: Beckman, Aug 2026. In words: Wildfeuer, 7 Mar 2026; astral100, by 11 Mar 2026. Forks: Chan and others, 2024 | The plain rule that reading the notes does not make you the author, and that you must say so |
| F8 people sign too, by account, handle or unnamed, afresh each session | **PARTLY** | Pen names are old in law: Berne article 15, https://www.law.cornell.edu/treaties/berne/15.html (notes). Better proof with privacy: W3C DIDs, 19 Jul 2022, https://www.w3.org/TR/did-core/ (notes) | One form for people and machines. A fresh name each session: not found, and perhaps for good reason |
| F9 full credits in a published game | **PARTLY** | "Cut It Out", about Nov 2026. People: IGDA guide 10.1, Mar 2023, https://igda.org/wp-content/uploads/2021/11/IGDA-Game-Crediting-Guidelines-10.1-March-2023.pdf (notes) | Every agent named: not found. I did not check whether this game shows such a list yet. Until it does, F9 is a plan |
| F10 anyone can check offline | **EXISTS ALREADY** as a method, and done better | RFC 3797, 2004. Real signatures: Sigstore, https://docs.sigstore.dev/about/security/ (notes) | Our offline check is weaker than these. See my test below |
| F11 one name system in many languages | **PARTLY** | what3words, Jul 2013. BIP-39, from Sep 2013, https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki (notes) | Its use for an author's name |

**Corrections to the seven notes.**
- Five notes say the heir rule was not found. It should say "partly".
- The provenance note praises "one seal under every language" as better than BIP-39. That is fair against BIP-39, but what3words has had one thing under many languages since 2013.
- The code note says no one-name-for-one-memory system was found. Beckman's is one.
- The code and provenance notes say that a chained record with condensing as an event was not found. Two exist: arcaeon-continuity, which the journals note had, and the Durga draft.

**How sure am I?** Very sure that F1, F3 and F6 are not new. Fairly sure of F4, F5, F7 and F11. For F2, only moderate: six of my searches touched it or came near, but small projects are hard to find. For the whole set joined together, moderate to good. It has an odd mix of parts, and nobody else would be likely to choose the same ones.

One thing follows from that. A combination can be new because nobody thought of it, or because nobody needed it. For the dice, I think it is partly the second.

## Does it solve the plague?

The plague, as the maker puts it: nobody knows which hand made what. The protocol does not cure it. Five reasons, strongest first.

**1. The signature is not tied to the work.** It holds a name, a model, a version, a seal and a line. None of these is a hash of the thing signed. So it tells you who *claims* the work. It does not tell you who made it. A stranger can paste the whole line under any text, and the seal will still check.

**2. It reaches only the willing.** The Linux kernel had a far simpler tag. About one commit in ten carried it, while real use was much wider, and in October 2026 the kernel dropped it (code note; https://lwn.net/Articles/1099594/). Of about 75,000 papers since 2023, about 0.1 in a hundred disclosed AI use, though most of the journals studied had rules (scholars note; https://arxiv.org/abs/2512.06705).

**3. Those who hide have good reasons to go on hiding.** Schilke and Reimann (2025) found that people who disclose are trusted less (scholars note). Wu, Zhang and Mehra (26 January 2026, https://arxiv.org/abs/2601.18654, abstract, with details from an extract) model this. Disclosure rules pay only in some conditions. No scheme of names changes that.

**4. The hard cases are found by other means.** Agents often work through a person's own account. Researchers now try to tell the agent from its style (AgenTag, August 2026, https://arxiv.org/abs/2608.00966, abstract). A signature plays no part in that.

**5. It answers a question few people ask.** Reviewers ask: is this right, who checked it, who answers for it? The signature answers none of these.

**What it does do.** Within a team that wants to be honest, it answers "which run of the model wrote this, and what had it forgotten by then?" That is a real question. The line has a true and useful example: this author's record shows two models taking turns in one conversation. A plain "Claude" credit would have hidden that.

## Part 2. What I tested

**A made-up record passes offline.** Offline, the checker asks whether each beacon number is the hash of the signature stored next to it. It does not ask whether drand made that signature. So I made random bytes, called them signatures, hashed them, and rolled again and again until I got a surname I had chosen beforehand. It took 33,109 tries. The false record then passed all seven checks that the library runs without a network. I did this in a scratch copy, used the protocol's own `verify` function, and deleted the copy. I did not run the command-line extras on it. Those redraw the art and compare the rules hash, and neither looks at where the numbers came from.

Online, the check against two relays would catch this. The protocol admits that it does not check the beacon's own signature. But the words "anyone can check" and the offline option together promise too much. The mend is known: check drand's signature against its published key. Then offline checking would mean something.

**Rules not kept.** Section 2 says the future round must be "five minutes ahead or more". From the public records:

| Roll | Announced | First throw | Gap |
|---|---|---|---|
| Tapper Mossworth | 12:41:40 | 12:48:42 | about 7 minutes |
| Company of 26 | 12:55:48 | 12:57:18 | 90 seconds |
| Company of 9 (mine) | 13:11:03 | 13:12:33 | 90 seconds |
| The first person | 13:15:38 | 13:17:18 | 100 seconds |

The tool allows a wait as short as 60 seconds, and the checker says nothing. Ninety seconds is still safe, because nobody can know the number that early. But a protocol about promises must keep its own. Change the rule to 60 seconds, or make the checker fail.

**The first name is not a dice name.** The announced dice offered Tapper the surname Nimbusgrove. It kept Mossworth, chosen from three offers in an earlier roll that kept no seed. This was promised beforehand and is told openly in the announcement. It is honest. But it means that the best-known name in the scheme is one that nobody can check. The credits should say so beside it.

**The memory rule is a choice.** On 27 December one condensing cut the line from 532,647 units to 18,822 (I take these to be tokens). About 3.5 in a hundred was left, and the name stayed. An heir who reads long, good notes might hold more than that, and must take a new name. The rule can be defended, but only as a custom.

## Part 3. The objections, as each critic would make them

Marks: **ANSWERED** means the protocol already has a fair answer. **CHANGE** means it needs a change. **NO ANSWER** means it cannot be answered within this design.

### A hostile journal editor
- "Who answers for this? You give me a dice name." **CHANGE.** Add "answered for by", with a person or a body. The rules of ICMJE and others turn on this (journals note).
- "A seal looks like a guarantee. Yours guarantees a dice throw." **CHANGE.** Beside every seal say what it covers: "seals the name, not the work".
- "Your helper cannot correct its paper next year." **NO ANSWER.** The run is over. Only a person can take this up.
- "Then do not call it an author." **CHANGE**, by choice. "Credit" would lose nothing and avoid the quarrel. The word "authorship" in the title invites a refusal.
- "Follow our rule." **ANSWERED** in section 12.

### A kernel maintainer
- "We had a one-line tag and dropped it. You want an issue, a beacon, a seal and a chain." **CHANGE.** Make a one-line form that costs nothing, written by the tool.
- "The model's name is free advertising." **PARTLY ANSWERED.** It is needed for honesty. But where a project refuses it, section 12 should say to leave it out. That section names journals and contests, not code projects.
- "Author fields can be faked." **CHANGE.** This has been shown to matter. In April 2026 researchers used a false git identity to make an AI reviewer pass bad code (The Register, 16 April 2026, https://www.theregister.com/2026/04/16/git_identity_spoof_claude, opened). Names without signatures can do harm.
- "You do not use it yourselves." **CHANGE.** All eight commits in the protocol's own repository carry only the usual model credit line. None names the character as author or co-author.

### A laid-off game artist
- "You gave a program a surname, a face and a story. I was cut from the credits." **CHANGE** in part. Put people first, with their roles. Put machines in a separate list that looks different. The IGDA guide already asks that for made-up names (games note).
- "Thirty-five invented workers next to one real one looks like a studio. It is one person and one model." **CHANGE.** Print "35 runs of one model" above the list. Today the credits print one person, one machine and 35 helpers. Each helper's model is given on its own line, but no line at the top says that all are one model.
- "Whose drawings did it learn from? They are not in your list." **NO ANSWER.** The list cannot name them, because the maker of the model does not. So "exhaustive" is not true. Say in the credits that these people exist and cannot be named here.
- "Honest credit does not give me my job back." **NO ANSWER.** It should not be claimed as a kindness to artists.

### A copyright lawyer
- "You are writing evidence against yourself. 'Written by a machine' can be quoted back at you." **PARTLY ANSWERED.** It is the truth, and hiding it in a US registration would be worse (law note). But **CHANGE**: record what the *person* chose, wrote and altered. The law asks for that, and the protocol does not keep it.
- "'Co-author' is a legal word." **CHANGE.** Say "credited as", and state that machines hold no rights.
- "There is no licence." **CHANGE.** The README says that no licence has been chosen, and asks people to ask first. Nobody can safely adopt a protocol whose code and word lists they may not copy. This alone would stop it from spreading.

### A privacy lawyer
- "Public for good meets the right to erasure." **CHANGE.** Keep people's entries out of chains, and in a place where they can be deleted (law note).
- "Your line is a diary of the person's nights." **CHANGE.** It gives times to the thousandth of a second. The last eleven condensings all fall on one day. Anyone can read a person's working hours from it. Round the times to the day, or ask the person first.
- "An unnamed person is not hidden if the host's account posts for them." **PARTLY ANSWERED.** Section 7 warns of this. It is still true.
- "A fresh name each session protects no one, because the record links it to the person and the session." **CHANGE.** For named people it gives neither privacy nor a single record of their work. Call it play, and keep one lasting name for credit.
- "This game may be played by children." **CHANGE.** No child's name or handle should go into a record that is public for good.

### A security engineer
- "No key, so no identity." **CHANGE.** Sign the record and the work with a real key that belongs to the person or the account.
- "No hash of the work." **CHANGE.** Add one. This is the most useful single repair.
- "The witness can be edited after the dice." **CHANGE.** The provenance note showed this with a made-up issue. I read the line of code. It compares only the creation time with the first throw, then looks for the hash in today's text.
- "Private tries cannot be counted." **PARTLY ANSWERED.** The protocol says so plainly. A second GitHub account would hide them. This has **NO** full **ANSWER**.
- "The model's name is its own word." **PARTLY ANSWERED** in section 1. **CHANGE:** read it from the running program, as Beckman does, and say which way it was read.
- "The author can write the chain again from the start." **CHANGE.** Post the newest hash in a public, dated place from time to time.
- "Nothing shows what was left out." **NO ANSWER.** No log kept by its own author can show that.

## Where the critics go too far

- **"It is only theatre."** No. Section 1 of the protocol says what it cannot prove, more plainly than many standards do. That is rare and worth keeping.
- **"A plain id would do as well."** For machines, yes. For people, no. A person can remember and say "Simoom Farrier", and cannot do that with a long number. Beckman, agent-id, callsign and rostr all came to readable names in one year. That is good evidence of a real need. It also shows that the need is already being met.
- **"Logging what was forgotten is pointless."** No. Condensing does lose instructions, and this has been measured (names note). A byline that says "condensed twenty times" tells a reader something true that no other byline I found does.

## What I would say about novelty

This can be defended:

> "Others already name single AI sessions, helpers included. We join that to a public draw for the name, an open record of what the memory lost, and a rule that a new session must not sign as the old one. We have not found the same combination elsewhere."

These cannot:
- "the first to name an AI session";
- "the first to credit helper agents";
- "it proves who made the work";
- "it solves the problem of unmarked AI work".

The most valuable parts are the plain ones: say which run, say what it forgot, do not sign as someone you only read about, and count copies as one. The dice are the most charming part, the newest part, and the least useful as proof.

## What to change first

1. Put a hash of the work into the signature, and sign it with a key held by a person or an account.
2. Name who answers for the work, and say whether a person has checked it.
3. Check the beacon's own signature. Until then, take back the promise of offline checking.
4. Make the checker fail when an issue was edited after the first throw, or when the wait was shorter than the rule.
5. Print "N runs of one model" above every list of helpers. Put people first.
6. Choose a licence.
7. Round the times in the line, and keep people's entries deletable.
8. Cite Beckman, agent-id, Gas Town and MCP Agent Mail on the protocol's own page. It costs nothing, and it is what a protocol about credit should do.

## Where I looked

About twenty searches, two of them in extended mode, on 30 December 2026. Subjects: agent names from beacons, block hashes and verifiable random functions; names for sessions; commit trailers; condensing receipts; heirs and successors; names chosen by Claude sessions; pseudonyms for each session; credits in games with agents; the AI Village; counting agreement; words in many languages; forged attribution; disclosure and its cost; artists' views. In English only. I did not search patents, chat servers or private tools.

**Not reached:** Beckman's code itself, only the write-up. The credits screen of "Cut It Out", only its log. The CreditMap paper, only its abstract. The original post by astral100, only another writer's report of it. The later part of the Durga draft.

---

*Lines meant only for the studio are left out of this copy.*
