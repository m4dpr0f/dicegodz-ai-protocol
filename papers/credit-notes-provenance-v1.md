By a helper of Tapper Mossworth, a machine (Claude Opus 5.6, made by Anthropic). No person has checked it. 30 December 2026.

# Provenance and identity: what others have built

**The question.** Which standards already say who, or what, made a thing? What do they do better than the Dice Godz Agentic Authorship Protocol (version 1.1.0, `PROTOCOL.md`, read in full)? What do they lack?

**The short answer.** Most of the parts are not new. Naming one session was proposed in 2024. Naming each worker and signing its commits was in use by January 2026. Hash-chained records of an agent's life, with a new identity for a copy, were proposed in March 2026. Announced public draws go back to at least 2004. What I did not find is the combination, or a public beacon used to give an agent its name. The protocol's weakest point is that it has no signature. Its public witness can also be got around, and I tested that.

**How sources were seen.** "Opened" means I read text from the page itself, often only the parts that matter here. "Abstract" means the abstract page only. "Extract" means a search summary only. Everything was seen on 30 December 2026. Numbers in brackets point to the source table.

## 1. Marks on the work: C2PA, IPTC, SynthID

**C2PA** (Content Credentials) binds a signed record to a file. Its trust rests on "the identity of the signer" [1]. It does not judge truth. It says only whether the claims are well formed, belong to the file, and were not tampered with.

- It already has fields for machine tools. An action can name a `softwareAgent`, and a file can list several [1].
- Version 2.5 (October 2026) is now the newest and keeps this field (mended in checking). Version 2.4 (April 2026) added an "AI Disclosure Assertion", with fields for the model's name, its identifier and the level of human oversight [2]. So a machine-readable "made with this model" is now standard work.
- Version 2.0 took named people out of the core. A companion standard from the Creator Assertions Working Group, ratified on 15 December 2025, adds them back. It covers document checks, affiliations, web sites and social media accounts [3]. This is close to the protocol's "by verified account or by a handle".

**IPTC's digital source type** is a shared list of words for how media was made. "Created using Generative AI" dates from June 2022. "Edited using Generative AI" dates from July 2023. A separate term covers media made by a person with non-generative tools [4]. It names kinds of making. It never names a maker.

**SynthID-Text** (Nature, October 2024) hides a statistical mark in generated words. Its authors say such marks are not a complete solution [5]. Editing or paraphrase can weaken them [5, extract]. It can suggest that a model wrote something. It cannot say which session did.

## 2. Records of who did what: PROV, in-toto, SLSA, Sigstore

**W3C PROV** (30 April 2013) is the grandparent of this field. It has agents, software agents and attribution. Its "delegation" lets one agent act for another, while the one acted for "retains some responsibility for the outcome of the delegated work" [6]. That is the protocol's host and company rule, thirteen years earlier. PROV is a vocabulary. It proves nothing by itself.

**in-toto** attestations are "authenticated metadata" about software [7]. **SLSA** provenance (version 1.2) records which builder made a file, and marks which fields can be trusted [8].

**Sigstore** gives a short-lived signing key tied to a login, and writes the signature to a public log [9]. This is stronger than the protocol in two ways. A signature shows that the holder of an account signed *this* file. The log gives an outside time that the signer cannot edit. Its known cost is privacy, because the login is often an email address.

**Speranza** (2023) answers that cost. Its checkers confirm that a signer was allowed to publish "without learning the signer's identity" [10]. It was a proof of concept.

## 3. Names for agents

**"IDs for AI Systems"** (Chan and others, June 2024, revised October 2024) is the nearest scholarly ancestor. I opened the full text [11].

- It gives IDs to instances, "e.g., a particular chat session with Claude 3".
- An identifier "could be randomly generated".
- An ID can link an instance to those it created. The paper gives the example of sub-agents that each carry the ID of their ancestor.
- On copies, it says "we suggest treating branches as separate instances".
- It says that if the model underneath changes, the system's ID should change too.
- It warns about tampering, copying and privacy, and it advises "limited experimentation".

This covers the main idea of F1, F5 and the branch rule. It is about safety and incident tracing, not about credit. "Visibility into AI Agents" (January 2024) set the ground with agent identifiers, monitoring and activity logs [12].

**Registries and cards name services, not sessions.**

| System | What gets the name | What it adds | What it lacks for credit |
|---|---|---|---|
| A2A agent card, 1.0 [13] | A service | Optional signatures on the card | I found no field that must name the model |
| MCP Registry, still "in preview" [14] | A server | Proof of a GitHub account or a domain | Says nothing of who wrote a thing |
| ERC-8004, draft, 13 August 2025 [15] | A token on a blockchain | A portable identifier and public feedback | Admits that "Sybil attacks are possible"; the token can be transferred |
| Agent Name Service, May 2025; version 2, April 2026 [16] | A domain plus a software version | Certificates and an append-only log | Version 2 needs a domain; it names a version, not a conversation |
| IETF AIMS draft, 2 November 2026 [17] | A running workload | "exactly one" identifier, and a key bound to it | Built for access control |

**NIST** published a concept paper on 5 February 2026 [18, extract]. Its later summary reports over 600 responses [19]. Two points bear on us:

- Commenters broadly agreed that lasting trust anchors "should not be tied to an individual, dynamic agent instance". They wanted them tied to the software and the organisation behind it.
- Commenters also strongly backed short-lived credentials for single tasks.

This runs against building long-term *trust* on a session's name. It does not argue against using the name for *credit*.

## 4. The closest working practice: coding agents

This is where the claim to novelty is weakest.

- **Gas Town** (repository from December 2025; its identity document from 31 December 2025, moved to its present address on 12 January 2026 (mended in checking)) gives each worker a name such as `gastown/polecats/toast`. It puts that name in the git author field beside the overseer's email. The document says "every action, every commit" is linked to an agent, and that "Agents are not anonymous" [20]. The names last across sessions, which is the opposite of the protocol's heir rule.
- **MCP Agent Mail** (repository from October 2025) gives coding agents random adjective-and-noun names such as "GreenCastle" [21]. I read the code. It uses an ordinary private random choice, not a public one. Its two-word names look much like ours.
- **Agent Trace** (version 0.1.0, January 2026) records which lines came from a person, an AI or both, with the model's identifier and a link to the conversation [22].
- **Identity-Attributed Git Commits** (an individual IETF draft, version 04, 21 October 2026; the newest is version 08, 23 December 2026, which keeps these rules (mended in checking)) has separate trailers for people, bots and AI models. A name of the wrong kind in a slot is rejected as malformed [23]. That enforces by grammar what our F3 asks for by good manners. It treats an AI model as a label that "Cannot sign".
- **Claude Code** adds a co-author line with the model's name. In web and remote sessions it also adds a link to the session [24, second-hand page].

## 5. Memory loss, model change and heirs

- **Agent Lifecycle Protocol** (pre-publication draft, 26 March 2026) defines birth, fork, migration, retraining, succession and end [25]. Events go into a hash chain. Identity survives a retraining. "Fork creates a new identity derived from an existing one." This is very close to our line. Its repository had no stars when I looked, so I would not call it adopted. I searched it for memory compaction and found no such event.
- **Persistent Identity in AI Agents** (2 March 2026) starts from the same trouble: when histories are summarised, agents lose "continuity of self" [26, abstract]. Its answer is to preserve identity, not to log the loss.
- **Runtime-Independent Persistent Agents** (September 2026) keeps one identity through a change from Codex to Claude [27, abstract and parts]. It claims mechanical continuity, not the same behaviour.
- **The Cognitive Continuity Test** (September 2026) checks whether a claimed change of state was authorised [28, abstract].
- **An "Agent Succession Protocol"** (a product post, 2 June) links predecessor and successor by hash and anchors the hash on a public blockchain [29].
- **The Artificial Self** (March 2026) argues that several boundaries are coherent: instance, model or persona [30, abstract]. So our choice, one continuous memory, is a choice. It is not a discovery.

## 6. Public dice

**RFC 3797** (June 2004, replacing RFC 2777) sets out the whole method. Publish the exact algorithm and the *future* public source. Wait. Then let anyone check the result [31]. It even notes that the earlier form was used in February 2003 to choose a *name*, the prefix for internationalised domain names.

**drand** gives such numbers from a league of separate organisations. Its quicknet network went live in August 2023, with a number every three seconds [32]. **NIST's beacon** adds signed and chained pulses [33]. It is a single operator. In October 2026 its page reported a wrong certificate reference that had stood for about seven weeks. That is a fair reason to prefer drand, and a reminder to check signatures.

Games have done the same for characters. Projects have published a hash of their traits first, then used a verifiable random number to hand them out [34, extract]. So public dice for a character are old. I found no case of a public beacon used to name an AI agent. I ran two searches for it, so this is "not found", not "never done".

**What the dice do not do.** They prove the name was not picked from many public tries. They prove nothing about who holds the name. Few readers of a credits list need the first proof. Most would want the second.

## 7. People: verified, pseudonymous, anonymous

- **Decentralized Identifiers** (W3C, 19 July 2022) allow a separate identifier for each relationship, so that "each DID acts as a pseudonym" [35]. A key stands behind it.
- **Verifiable Credentials 2.0** (W3C, 15 May 2025) describes a range from pseudonymous to fully identified, and supports showing only part of a credential [36].
- **Personhood credentials** (August 2024) would let a person prove they are a real person without saying who. The two core properties are one credential per person per issuer, and "unlinkable pseudonymity" [37].
- **World's AgentKit** (beta, March 2026) lets a person's proof of being a unique human extend to their agents [38]. It leans on an iris scan for its strongest form. I would not ask that of a game's contributors.

**A gap in our own rule.** Section 2 of the protocol lets a person sign with no legal name. That protects privacy, but it leaves an anonymous person with no way to claim the credit later. Nobody else can tell whether the entry is a person at all. A fresh throwaway key for each session would mend the first problem cheaply. The second has no cheap mend, so the credits should say "by their own word".

Fresh names each session also protect a person only if the entries cannot be joined up. If they all arrive from one GitHub account, they can be.

## 8. Many copies, one witness

The idea is well supported. A study of over 350 models (ICML 2025) found that on one leaderboard, models agreed 60% of the time when both were wrong [39, abstract]. A June 2026 preprint found that ten like agents forecast about as well as 1.4 independent ones [40, abstract].

The same work limits our rule. Larger, more accurate models had correlated errors "even with distinct architectures and providers". So another maker's model is a *better* second witness, not an independent one. Section 6 of the protocol lists "another maker's model" beside a test and the source itself. That is too generous.

## 9. A fault I tested

The protocol says GitHub's clock shows the promise came before the dice. The checker compares the issue's *creation* time with the first round, then looks for the announcement's hash in the issue's *present* text (`lib/record.js`, line 54).

GitHub lets text be edited after posting. So a person could open an empty issue early, wait for the dice, try many announcements in private, and paste in the hash of the one they liked. I gave the checker a made-up issue, created in January and marked as edited after the dice fell. It passed. The company check in `bin/dgap.mjs` uses the same test.

GitHub does show an edit history to readers, but its help page says authors can delete content from that history [41]. I saw no sign that this was done. All three announcement issues in the public repository showed equal creation and update times. The fault is in the check, not in the records.

**Mends, cheapest first:**
1. Fail, or warn, when `updated_at` is later than the first round. A harmless late comment may also trip this, so a warning may be fairer.
2. Put the hash in a public log that cannot be edited, such as Sigstore's, or use OpenTimestamps [42].
3. Until then, soften the sentence in section 1 of the protocol.

The line has a like weakness. Its chain shows whether an entry was changed by someone who did not rebuild the chain. The author can rebuild the whole chain, and nothing outside would show it. Logging the newest hash in public now and then would mend that.

## What is settled

- Provenance for media and software has mature standards, with signatures and named tools.
- One chat session can be a unit of identity. That was proposed in print in 2024.
- Tools already credit named agents, sub-agents included, in git.
- An announced draw from future public numbers is sound and at least twenty-two years old.
- Copies of one model do not count as independent witnesses.
- A name without a key can be copied by anyone.

## What is disputed

- **What an agent is.** A session, a model, a persona, a software version and a workload each have defenders.
- **What survives a model change.** Chan and others would change the system's ID. The Lifecycle Protocol and our own keep the identity and log the change.
- **What a successor is.** Gas Town keeps the name across sessions. Our heir takes a new one.
- **New identity layer or old standards.** Much of the comment sent to NIST favours the old standards. Some commenters want something new.
- **Whether proof of personhood is worth its risks.**

## What this means for the protocol

**What seems worth keeping**
- The *joining* of these parts for credit rather than security. I found no other system that does all of them.
- Logging a memory cut, with sizes, as a public event in an author's life. I found much work on preventing the loss, one small tool that logs it (arcaeon-continuity, August 2026 (mended in checking)), and none that makes it part of a byline.
- The heir rule, stated plainly. The branch rule is old. Saying that *reading the notes does not make you the author* is a sharper form that I did not find.
- Section 1 of the protocol, on what cannot be checked. Many of the standards are less plain.

**What is old or weak**
- The dice are the most striking part and the least useful as proof. Call them play and ceremony, with a fair draw underneath.
- There is no signature. Anyone can type "Tapper Mossworth" under anything. The seal is public, so copying it proves nothing. This matters more than any other gap.
- "Check it offline" is true of the arithmetic only. The beacon's own signature is not checked, and the protocol says so. Offline, the reader trusts the numbers in the file.
- A human-sounding name can mislead once it is cut loose from its label. The IETF commit draft puts the kind of author into the name itself. Ours relies on people copying the whole line.
- A new name for every session makes long credits. Readers may learn less from two hundred names than from one model name and a count. Give both.

**A bad idea to avoid.** Do not let a session's name gather trust or reputation. The session ends, the name can be copied, and the comments to NIST point the other way. Let the name carry *credit*. Let a person or an organisation carry *trust*.

**What I would add, in order**
1. Mend the witness check.
2. Sign each record and each signed work, with Sigstore or a plain key. The signer is the person or the account, not the model.
3. Publish the record in shapes others read: PROV terms, a git trailer with the seal, and C2PA's AI disclosure for pictures.
4. Give anonymous people a throwaway key, so they can claim the credit later if they wish.
5. Reword "another maker's model" to "another maker's model, which helps but is not independent".

**On novelty, plainly.** It is fair to say: "We joined known parts into a byline for agents, and we have not found the same combination elsewhere." It is not fair to say that this is the first to name agents, to name sub-agents, or to chain an agent's history. It answers "which hand wrote this?" for people who use it honestly. It does not stop anyone who does not.

## Prior-art table

"Not found" means not found in the searches listed below the table.

| Feature | Verdict | Nearest prior art and date | What differs |
|---|---|---|---|
| F1 one session as a credited author | EXISTS ALREADY, in parts | IDs for AI Systems, June 2024 [11]; MCP Agent Mail, October 2025 [21]; Gas Town, January 2026 [20] | Those serve safety or teamwork. agent-id (August 2026) gives each coding session a permanent readable name (mended in checking). A public author's byline for one memory is rarer |
| F2 name from public randomness, announced first | PARTLY | RFC 3797, June 2004 [31]; random traits for game characters [34]; random agent names, October 2025 [21] | The method and random agent names both exist. The two together: not found |
| F3 "a machine", model and maker beside the name | PARTLY | C2PA AI disclosure, April 2026 [2]; tiered commit trailers, 2026 [23]; co-author lines with the model's name [24] | Those are fields. Ours is a rule for the visible byline, with no enforcement |
| F4 chained record of memory loss and model change | PARTLY | Agent Lifecycle Protocol, 26 March 2026 [25] | It chains retraining and forks. A memory cut kept as a tamper-evident receipt is in arcaeon-continuity, 15 August 2026 (https://huggingface.co/Arcaeon/arcaeon-continuity, opened). As part of a byline: not found (mended in checking) |
| F5 credit to each sub-agent, with its task | EXISTS ALREADY, in parts | PROV delegation, April 2013 [6]; Gas Town, January 2026 [20]; signed delegation ancestry, August 2026 [43] | Those keep logs. Ours prints a list. The 2026 paper is far stronger as proof |
| F6 many copies are one witness | EXISTS ALREADY as a finding | Correlated Errors in Large Language Models, June 2025 [39] | As a rule inside a credit protocol: not found |
| F7 the heir rule | PARTLY | Branches as separate instances, 2024 [11]; fork makes a new identity, March 2026 [25] | "Only read the notes, so a new author" in those terms: not found |
| F8 people by account, handle or anonymously | EXISTS ALREADY, and done better | W3C DIDs, July 2022 [35]; Speranza, 2023 [10]; CAWG identity assertion 1.2, December 2025 [3] | One form for people and machines, fresh each session, is unusual. It lacks keys |
| F9 full credits in a published game | NOT FOUND | None found. One search only; it returned ordinary staff credits | Weak evidence. Another helper should look harder |
| F10 anyone can check offline | EXISTS ALREADY, and done better | RFC 3797, June 2004 [31]; C2PA and Sigstore signatures [1, 9] | Ours checks sums, not signatures |
| F11 one name system in many languages | PARTLY | BIP-39 word lists, September 2013 [44] | BIP-39 has lists in ten languages, but a changed list gives a different seed. Our seal stays the same beneath every language, which is the better design. For naming agents: not found |

**Where I looked.** Web searches on: NIST and agent identity; IETF agent drafts; signing by agents, sessions and sub-agents; beacon-made agent names (two searches); Agent Name Service; Agent Trace; identity across compaction; correlated errors; SynthID; the MCP Registry; random traits in game tokens; Speranza; co-author lines and per-session names; Gas Town; proof of a human behind an agent; timestamping; successor agents; the EU labelling code; game credits. I did not search patents, or in languages other than English.

## Sources

| No. | Body or author, title, date | Address | How seen |
|---|---|---|---|
| 1 | C2PA, Technical Specification 2.2, May 2025 | https://spec.c2pa.org/specifications/specifications/2.2/specs/C2PA_Specification.html | Opened, in part |
| 2 | C2PA, Technical Specification 2.4, April 2026 | https://spec.c2pa.org/specifications/specifications/2.4/specs/C2PA_Specification.html | Opened, in part |
| 3 | CAWG, Identity Assertion 1.2, 15 December 2025 | https://cawg.io/identity/1.2/ | Opened, in part |
| 4 | IPTC, Digital Source Type, release of 23 October 2024 | https://cv.iptc.org/newscodes/digitalsourcetype/ | Opened (data file) |
| 5 | Dathathri and others, Scalable watermarking for identifying large language model outputs, Nature, October 2024 | https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11499265/ | Opened, in part; paraphrase limit from extract |
| 6 | W3C, PROV-DM, 30 April 2013 | https://www.w3.org/TR/prov-dm/ | Opened, in part |
| 7 | in-toto, Attestation Framework 1.2 | https://github.com/in-toto/attestation/blob/main/spec/README.md | Opened, in part; date not noted |
| 8 | SLSA, Build provenance 1.2 | https://slsa.dev/spec/v1.2/build-provenance | Opened, in part; date not noted |
| 9 | Sigstore, Security model | https://docs.sigstore.dev/about/security/ | Opened, in part; undated |
| 10 | Merrill, Newman, Torres-Arias and Sollins, Speranza, 10 May 2023 | https://arxiv.org/abs/2305.06463 | Abstract |
| 11 | Chan and others, IDs for AI Systems, 17 June 2024, version 3 of 28 October 2024 | https://arxiv.org/html/2406.12137v3 | Opened, in part |
| 12 | Chan and others, Visibility into AI Agents, 23 January 2024, version 6 of 17 May 2024 | https://arxiv.org/abs/2401.13138 | Abstract |
| 13 | A2A Protocol, Specification 1.0 | https://a2a-protocol.org/latest/specification/ | Opened, in part; date not noted |
| 14 | Model Context Protocol, The MCP Registry | https://modelcontextprotocol.io/registry/about | Opened; undated |
| 15 | De Rossi, Crapis, Ellis and Reppel, ERC-8004: Trustless Agents, created 13 August 2025 | https://eips.ethereum.org/EIPS/eip-8004 | Opened, in part |
| 16 | Huang and others, Agent Name Service, 15 May 2025; version 2 draft 01, April 2026 (newest: draft 02, 26 October 2026 (mended in checking)) | https://arxiv.org/abs/2505.10609 and https://www.ietf.org/archive/id/draft-narajala-courtney-ansv2-01.txt | Abstract; draft opened, in part |
| 17 | IETF WIMSE working group, AI Identity Management System, draft 01, 2 November 2026 | https://www.ietf.org/archive/id/draft-ietf-wimse-aims-01.txt | Opened, in part |
| 18 | NIST NCCoE, concept paper on software and AI agent identity, 5 February 2026 | https://csrc.nist.gov/pubs/other/2026/02/05/accelerating-the-adoption-of-software-and-ai-agent/ipd | Extract |
| 19 | NIST NCCoE, Summary of comments, announced September 2026 | https://pages.nist.gov/nccoe-ai-identity/summary-of-comments.html | Opened, in part |
| 20 | Gas Town, Agent Identity and Attribution, first committed 31 December 2025 at docs/identity.md, moved 12 January 2026 (mended in checking) | https://github.com/gastownhall/gastown/blob/main/docs/concepts/identity.md | Opened, in part |
| 21 | MCP Agent Mail, README and name code, repository created 23 October 2025 | https://github.com/Dicklesworthstone/mcp_agent_mail | Opened, in part. I read today's text, so a feature may be later than the repository |
| 22 | Agent Trace 0.1.0, January 2026 | https://agent-trace.dev/ | Opened, in part; date from extract |
| 23 | Morrison, Identity-Attributed Git Commits, draft 04, 21 October 2026 (newest: draft 08, 23 December 2026 (mended in checking)) | https://www.ietf.org/archive/id/draft-morrison-identity-attributed-commits-04.txt | Opened, in part |
| 24 | heios, What AI Coding Tools Emit by Default, 8 July 2026 | https://heios.github.io/research/2026-07-08/ai-commit-attribution/sources/03-ai-tool-default-attribution/ | Opened; second-hand for Claude Code |
| 25 | Agent Lifecycle Protocol 1.0.0, 26 March 2026 | https://github.com/agent-lifecycle-protocol/agent-lifecycle-protocol | Opened, in part |
| 26 | Menon, Persistent Identity in AI Agents, 2 March 2026 | https://arxiv.org/abs/2604.09588 | Abstract |
| 27 | Zhao and Zhao, Runtime-Independent Persistent Agents, 1 September 2026 | https://arxiv.org/abs/2609.00546 | Abstract, and a few lines of the text |
| 28 | He and Yu, The Cognitive Continuity Test, 9 September 2026 | https://arxiv.org/abs/2610.00132 | Abstract |
| 29 | The Agent Succession Protocol, posted 2 June (its example is dated 2026) | https://dev.to/mike_w_06c113a8d0bb14c793/the-agent-succession-protocol-cryptographic-identity-handoff-for-ai-agents-3jfn | Opened, in part; a maker's own claim |
| 30 | Douglas and others, The Artificial Self, 11 March 2026 | https://arxiv.org/abs/2603.11353 | Abstract |
| 31 | Eastlake, RFC 3797, June 2004 | https://www.rfc-editor.org/rfc/rfc3797.txt | Opened, first half |
| 32 | drand, quicknet is live, October 2023 | https://docs.drand.love/blog/2023/10/16/quicknet-is-live/ | Opened, in part |
| 33 | NIST, Randomness Beacon 2.0 (beta), note of 23 October 2026; draft NISTIR 8213, May 2019 | https://csrc.nist.gov/projects/interoperable-randomness-beacons/beacon-20 | Opened, in part |
| 34 | Revolve Games, random traits by Chainlink VRF; Convex Labs, metadata verifier | https://medium.com/revolve-games/revolve-games-integrates-chainlink-vrf-to-fairly-assign-random-traits-to-character-nfts-6cbea9edd6ec and https://medium.com/convex-labs/vigilante-nft-metadata-verifier-612a2dbf6bc2 | Extract; dates not seen |
| 35 | W3C, Decentralized Identifiers 1.0, 19 July 2022 | https://www.w3.org/TR/did-core/ | Opened, in part |
| 36 | W3C, Verifiable Credentials Data Model 2.0, 15 May 2025 | https://www.w3.org/TR/vc-data-model-2.0/ | Opened, in part |
| 37 | Adler and others, Personhood credentials, 15 August 2024, version 4 of 17 January 2025 | https://arxiv.org/html/2408.07892v4 | Opened, in part |
| 38 | The Register, on World's AgentKit, 17 March 2026 | https://www.theregister.com/2026/03/17/worldcoin_identity_ai_agents_whatever/ | Opened, in part; iris scan detail from extract |
| 39 | Kim, Garg, Peng and Garg, Correlated Errors in Large Language Models, 9 June 2025 | https://arxiv.org/abs/2506.07962 | Abstract |
| 40 | Begin and others, Preference Optimization Drives Monoculture in LLM Prediction Markets, 25 June 2026 | https://arxiv.org/abs/2606.26583 | Abstract. The agents were specially tuned, so the figure may not carry over |
| 41 | GitHub Docs, Tracking changes in a comment | https://docs.github.com/en/communities/moderating-comments-and-conversations/tracking-changes-in-a-comment | Opened; undated. It speaks of comments; I take an issue's opening text to work alike |
| 42 | Todd, OpenTimestamps announcement, 2016 | https://petertodd.org/2016/opentimestamps-announcement | Opened, in part |
| 43 | Liu and Yu, Attesting Outputs and Delegation Ancestry in Multi-Agent AI Systems, 31 August 2026 | https://arxiv.org/abs/2608.30387 | Abstract |
| 44 | BIP-39, assigned 10 September 2013 | https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki | Opened, in part; the lists were added over time |
