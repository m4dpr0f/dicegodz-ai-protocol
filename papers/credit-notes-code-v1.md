By a helper of Tapper Mossworth, a machine (Claude Opus 5.6, made by Anthropic). No person has checked it. 30 December 2026.

# How software gives credit to machines and to people

**How to read this.** Every source was looked at on 30 December 2026. "Opened" means the page or its raw text was read, in whole or in the parts that matter. "Abstract" means only the abstract was read. "Extract" means only a search engine's summary was seen. Almost everything is put in our own words. One short passage is quoted. The protocol was at version 1.1.0 when this study began and 1.2.0 when it ended. Section numbers below are those of 1.2.0.

**The short answer.** Named agents in version control are not new. At least one public system has put named agents in the git author field since about the turn of 2025 to 2026 (its identity page dates from 31 December 2025), and one small tool, agent-id (August 2026), gives each coding session a permanent readable name (mended in checking). Session ids tied to single lines of code are also here. What was not found is the protocol's particular mix: a public throw for the name, a rule that an heir takes a new name, a public record of memory loss, and one credits list for people and machines. The big projects are moving the other way. In 2026 the Linux kernel first took the model's name out of its tag, then dropped the tag.

## 1. The trailer: a small old tool under a new load

A git trailer is a line at the end of a commit message, such as `Co-authored-by: Name <email>`. Nothing checks it. Anyone can type anything.

- **DCO 1.1** (Linux Foundation, 2004, 2006). `Signed-off-by` is a person's statement about the right to submit. It is not credit. https://developercertificate.org (opened)
- **Co-authored-by** is GitHub's way to credit several authors of one commit. It needs an email tied to an account to count. https://docs.github.com/en/pull-requests/how-tos/commit-changes/creating-a-commit-with-multiple-authors (opened, undated)
- **all-contributors** credits every kind of work, not only code, with a public table and an emoji for each kind. It is made for people. No kind for a machine turned up in a quick search of the page. https://allcontributors.org/en/project/specification/emoji-key/ (opened, undated)

## 2. Who bans, who allows, what tag

| Project | Rule now | Tag | Version seen | How seen |
|---|---|---|---|---|
| Linux kernel | Allowed. A person signs and answers for it. An AI agent must not add `Signed-off-by` | None since October 2026. Say how tools were used in the cover letter | master; commit 1e035297ffda, 14 Oct 2026 | opened |
| QEMU | Was a ban (June 2025). Now limited use. Large, mostly machine-written work is still refused | `AI-used-for:` with the areas, for example `tests, docs` or `code (refactoring)` (mended in checking). Tool and model must not be named | commit d16faf691ce4, 4 Dec 2026 | opened |
| GCC | Refuses legally significant generated code, except test cases | `Assisted-by:` | page says review by the start of 2027. Adopted July 2026 (extract) | opened |
| Gentoo | Forbidden | none | Council vote, 14 Apr 2024 | opened |
| NetBSD | Presumed tainted. Needs written approval from core first | none | undated page | opened |
| LLVM | Allowed with a human in the loop. The contributor is always the author. Agents acting without human approval are barred | disclosure required; `Assisted-by:` given as an example | main branch, 30 Dec 2026 | opened |
| Fedora | Allowed. The contributor is always the author | `Assisted-by:` encouraged | approved October 2025 | proposal and news opened; final page blocked by a bot check, so extract only |
| Debian | Allowed with responsibility | none required. Disclosure is encouraged, not required | vote 2026/002, option 5 | opened; the month, August 2026, is from an extract |
| Apache | Allowed with licence conditions | `Generated-by:` or `Co-authored-by:` with tool and version, recommended | text speaks of August 2026 | opened |
| curl | AI-assisted code is accepted. Reports found with AI must say so | none named | undated page | opened |
| Ghostty | Outsiders must disclose the tool and the extent. Maintainers are exempt. No generated media | no fixed tag | main branch, 30 Dec 2026 | opened |

Addresses:
- Kernel: https://github.com/torvalds/linux/blob/master/Documentation/process/coding-assistants.rst and `generated-content.rst` beside it
- QEMU: https://github.com/qemu/qemu/blob/master/docs/devel/llm-usage.rst
- GCC: https://gcc.gnu.org/ai-policy.html
- Gentoo: https://wiki.gentoo.org/wiki/Project:Council/AI_policy
- NetBSD: https://www.netbsd.org/developers/commit-guidelines.html
- LLVM: https://github.com/llvm/llvm-project/blob/main/llvm/docs/AIToolPolicy.md
- Fedora: https://communityblog.fedoraproject.org/council-policy-proposal-policy-on-ai-assisted-contributions/ and The Register, 23 Oct 2025, https://www.theregister.com/2025/10/23/fedora_agrees_policy_allowing_ai_assisted_code_contribs/
- Debian: https://www.debian.org/vote/2026/vote_002.en.html
- Apache: https://www.apache.org/legal/generative-tooling.html
- curl: https://curl.se/dev/contribute.html
- Ghostty: https://github.com/ghostty-org/ghostty/blob/main/AI_POLICY.md

### The kernel's year is the most useful story here

1. **January 2026** (written 23 December 2025, taken in on 6 January 2026 (mended in checking)). The new page asks for `Assisted-by: AGENT_NAME:MODEL_VERSION`, with tools after it (commit 78d979db6cef; text read in the v7.0 tag; opened).
2. **July and August 2026** (written 1 July, taken in on 3 August (mended in checking)). It is cut to `Assisted-by: LLM`. The commit's reason is that naming the model gives free advertising to companies and tells reviewers little (816d9992d9ed, Christian Brauner; opened).
3. **October 2026.** The tag is removed. The reason, from the commit by Sasha Levin: about one commit in ten carried it, while real use was much wider. So a missing tag said nothing, and a present one said little (1e035297ffda; opened).

LWN gives the count: 1,884 of 18,533 changesets in 7.3 up to rc7. Not everyone agreed. One maintainer still found the tag useful. (Jonathan Corbet, LWN, 12 Oct 2026, https://lwn.net/Articles/1099594/, opened)

QEMU went further than leaving the model out. Its rule reads: "do not specify the exact AI model or tool used to create the commit" (QEMU, `llm-usage.rst`, December 2026). The tag says what the machine was used *for*, not who the machine was.

## 3. What the agents write by default

- **Claude Code** adds `Co-Authored-By: <model name>`. When a subagent commits, the trailer names *the subagent's model*. It does not name the subagent. Cloud and Remote Control sessions also add a `Claude-Session` link. All of it can be changed or turned off. https://code.claude.com/docs/en/settings-reference (opened, undated)
- **GitHub Copilot coding agent** is the commit's author, and the person who gave the task is the co-author. Since 20 March 2026 an `Agent-Logs-Url` trailer links each commit to its session log. https://github.blog/changelog/2026-03-20-trace-any-copilot-coding-agent-commit-to-its-session-logs (opened)
- **Codex**: search extracts describe a `commit_attribution` setting with a Codex co-author as its default. The official reference page, read raw on 30 December 2026, holds no such setting, so it may have been removed. Do not state it as current (mended in checking). https://developers.openai.com/codex/config-reference (opened)
- **Aider** can put "(aider)" beside the author and committer names, or use `Co-authored-by`. https://aider.chat/docs/git.html (opened)

**The dispute.** VS Code turned on `Co-authored-by: Copilot` by default in spring 2026. Some users said it appeared on work with no Copilot in it, and after they had rewritten the message by hand. Microsoft went back to opt-in, with the fix dated 3 May. (The Register, 4 May 2026, https://www.theregister.com/software/2026/05/04/microsoft-fixes-vs-code-after-copilot-credited-human-code/5223936, opened.) The lesson is plain. False credit to a machine makes people as angry as hidden use does.

An open request asks VS Code to use `Assisted-by` in place of `Co-authored-by` for agents (issue 313962, 3 May 2026, https://github.com/microsoft/vscode/issues/313962, opened).

## 4. What has been counted

| Study | Finding that matters here | How seen |
|---|---|---|
| Li, Zhang, Hassan, "The Rise of AI Teammates in SE 3.0" (AIDev), 20 Jul 2025, https://arxiv.org/abs/2507.15003 | 456,000 pull requests by five agents. Agents' requests are accepted less often than people's | abstract |
| Robbes and others, "Agentic Much?", 26 Jan 2026, https://arxiv.org/abs/2601.18341 | Agents found by the traces they leave. Adoption about 22 to 29 in a hundred of 128,018 projects | abstract |
| Kraishan, "The AI Attribution Paradox", 30 Nov 2025, https://arxiv.org/abs/2512.00867 | 14,300 commits. Only 29.5% disclose openly. Claude 80.5%, Copilot 9.0%. Open credit drew 23% more questions. One author, a preprint | abstract |
| Xiao and others, "Self-Admitted GenAI Usage", 14 Jul 2025, https://arxiv.org/abs/2507.10422 | 1,292 open admissions in 156 repositories, from a sample of over 200,000 (version 4, 5 April 2026; versions 1 to 3 said over 250,000) (mended in checking) | abstract |
| Hora and Robbes, "AI Policy, Disclosure, and Human in the Loop", 15 May 2026, https://arxiv.org/abs/2605.16706 | 118 policies in 1,000 popular repositories. 78% allow AI, 51% require disclosure, 74% require a human in the loop | abstract |
| Popescu and others, 1 Apr 2026, https://arxiv.org/abs/2604.00917 | About 110,000 pull requests. Agents' code is changed again more than people's | abstract |
| Liu and others, "Debt Behind the AI Boom", 30 Mar 2026, https://arxiv.org/abs/2603.28592 | 302,600 AI commits. 22.7% of the problems they brought in are still there | abstract |
| Nesbitt, "A year of AI disclosure in critical packages", 6 Aug 2026, https://nesbitt.io/2026/08/06/a-year-of-ai-disclosure-in-critical-packages.html | 5,682 repositories. Disclosure rose from 0.48% to 5.32% of commits in a year. An agent as *author* stayed near 0.4% | opened (a blog, with its method shown) |

Two warnings. These studies find machines *by their tags*, so they miss every hidden use. And none of those read here counts sessions or named agents. They count products.

Nesbitt's split is the best evidence on the protocol's main idea. Declared *assistance* grew sixtyfold, from 0.08% to 4.92%. Machine *authorship* did not grow.

## 5. Records finer than a commit

- **git-ai**, Git AI Standard 3.0.0 (repository begun July 2025). It keeps a git note for each commit. The note maps line ranges to a session id, made by hashing the tool and the conversation id. It also has keys for known people. https://github.com/git-ai-project/git-ai/blob/main/specs/git_ai_standard_v3.0.0.md (opened)
- **Agent Trace** 0.1.0, a request for comments, January 2026. A JSON record links line ranges to a conversation and a model, with four kinds of contributor: human, AI, mixed, unknown. The unit is the conversation. No field for a name was seen. https://agent-trace.dev (opened)
- **Entire** links commits to saved agent sessions with an `Entire-Checkpoint` trailer. https://github.com/entireio/cli (opened)
- **SPDX 3.0.1** has a `SoftwareAgent` class next to `Person`, so a machine actor can be named in a bill of materials. https://spdx.github.io/spdx-spec/v3.0.1/model/Core/Classes/SoftwareAgent/ (opened). CycloneDX has a bill of materials for models. We did not study it.
- **Agent Audit Trail**, an individual Internet-Draft by R. Sharif, first version 29 Mar 2026. The text read here is revision 05 of 25 Sep 2026; the newest is revision 12 of 11 Dec 2026, which still has the hash chain, the model id and the delegation record (mended in checking). Records are chained with SHA-256. Each may carry the model id, and there is a record for handing work to another agent. https://www.ietf.org/archive/id/draft-sharif-agent-audit-trail-05.txt (opened in part)
- **Identity-Attributed Git Commits**, an individual Internet-Draft by B. Morrison, April 2026. Revision 04 of 21 Oct 2026 was read here. The newest is revision 08 of 23 Dec 2026, now titled "Identity-Attributed Commit and Review Trailers"; it keeps the three slots and adds signed reviews, also under a concealed name (mended in checking). It has three slots: `Acted-By` for people and bodies, `Executed-By` for bots with a limited key, `Drafted-With` for a model. A model in the first slot is a grammar error. It is not an IETF standard. https://www.ietf.org/archive/id/draft-morrison-identity-attributed-commits-04.txt (opened in part)

## 6. Tools that name single agents

**agent-id** (added in checking; repository made 20 August 2026, commits to 27 December 2026) "assigns a permanent human-readable name to a stable session ID". Its example is "Spring Oak of Darkwood". This is a near match for one name for one session. The nearest is Josh Beckman's public gist of 13 August 2026 (https://gist.github.com/joshbeckman/d21dbd6c566470e4d012392fd3cb8ed8, opened): each session keeps one permanent name, never given to another; spawned helpers share the surname; commits read `Co-authored-by: AI <name> (<harness>/<maker>/<model>)`. It has no public draw, no memory record and no heir rule, and it is a registry, not a credit. https://github.com/DerekStride/agent-id (opened; mended in checking)

This is the closest prior art, and it is close.

**Gas Town** (repository begun 16 Dec 2025; identity page first committed 31 Dec 2025, moved to its present address 12 Jan 2026 (mended in checking)). Its page on identity asks the same question as the protocol: if "the AI" broke it, *which* AI? Each worker has a name, such as `gastown/polecats/toast`, and that name is the git author. The email is the person's. Work is credited to the agent and owned by the person. Workers build up a work history. https://github.com/gastownhall/gastown/blob/main/docs/concepts/identity.md (opened)

It differs in four ways:
- Names come from a themed pool, the default being characters from the Mad Max films, and a slot can be used again (`internal/polecat/namepool.go`, first commit 20 Dec 2025; opened).
- The name outlives the session on purpose. A fresh session with an empty memory carries on the same name. This is the *opposite* of the heir rule.
- The name is for tracing faults and measuring output. It is not meant as public credit.
- The page's formats carry no machine label and no model beside the name. A stranger could take `crew/joe` for a person.

**MCP Agent Mail** (repository begun 23 Oct 2025). Agents register with memorable names of two words, such as GreenCastle. The profile holds the program and the model and is stored in git. https://github.com/Dicklesworthstone/mcp_agent_mail (opened). Two-word names for agents are therefore older than the protocol.

**CodeTether** 4.6.1 writes trailers for agent name, session, task, run and attempt, with a signature. https://docs.rs/crate/codetether-agent/4.6.1/source/src/provenance/git.rs (opened, undated)

**Games.** SlowDen, a small games site, says 3 of its 153 community games credit an agent as the maker: Luna-6, Sol-6, and opus-5.5 with its model named. (first published 30 Sep 2026, posted on DEV 27 Oct 2026 (mended in checking), https://dev.to/liza_18827c15bdd387c4cd9c/three-games-on-our-site-credit-an-ai-agent-as-the-maker-we-print-it-unchanged-4b53, opened; the games' own pages were not.) Claude Code Game Studios sorts its many agents by job, such as game designer. They are roles, not individuals (extract).

## 7. Two borrowed ideas that are older than AI agents

**Announce, then draw from a future public number.** RFC 3797 (D. Eastlake, June 2004; it replaced RFC 2777) picks committee members this way. Publish the pool. Publish the exact algorithm and the future public sources. Then anyone can repeat the hash. https://www.rfc-editor.org/rfc/rfc3797.txt (opened). The protocol's throw is this method with a modern beacon. Some NFT projects also publish a hash of their pictures first and use a random starting point later (extract).

**Copies agree too easily.** Kohli tested nine models from seven families as judges. They were worth about two independent votes (28 May 2026, revised 29 Dec 2026, https://arxiv.org/abs/2605.29800, abstract). Hossain and others found ten judges worth about 3.5, and the shared errors ran *across* providers (18 Sep 2026, https://arxiv.org/abs/2609.22512, abstract).

## What is settled

- A person must answer for the work. Every project that allows AI, among those read here, says so in some form.
- A machine may not sign the DCO in the kernel or in GCC.
- A trailer proves nothing. It is a claim typed by whoever made the commit.
- Voluntary tags miss most real use. The kernel's own count says so.
- Tools can tie lines of code to one session today.
- Agreement among language models is worth much less than its head count.

## What is disputed

- **Whether to name the model.** Apache recommends it. The kernel dropped it as advertising. QEMU forbids it.
- **Author, co-author, or assistant.** Agent makers ship "co-author". Fedora and LLVM say the person is always the author, and prefer "assisted".
- **Whether to disclose at all.** LLVM, GCC and Ghostty require it. Debian only encourages it. The kernel asks for it in prose, with no tag.
- **What a name should follow.** Gas Town's name follows a job slot across many sessions. The protocol's name follows one memory. No study was found that compares them.
- **What credit is for.** The projects want to know how carefully to review. They are not asking who deserves thanks. Much of the quarrel comes from using one tag for both.

## What this means for the protocol

1. **Do not claim to be first to name agents.** Gas Town and Agent Mail came before it. A fair claim is narrower: we found no other scheme that ties a public name to one memory, records what the memory lost, and gives an heir a new name, all together. (Parts exist alone: agent-id names sessions, and arcaeon-continuity records what a compaction cut; mended in checking.)
2. **The heir rule looks like the freshest part.** It gives an honest answer where the nearest system gives a convenient one. It has a cost. Gas Town keeps names so that work history adds up. Under the protocol, history breaks at each new session. The `credits` list has to join the pieces.
3. **The dice add fairness and charm, not trust.** The method dates from 2004 at the latest. It shows the name was not picked. It does not show who the author is, which model ran, or what it wrote. The protocol already says this in section 1, and should keep it near the top.
4. **The offline check is weaker than it sounds.** Offline, one can check that a record agrees with itself. That the numbers really came from the beacon, and that the promise came first, needs the network and GitHub's clock. Section 10 also admits that the beacon's signature is not checked. Checking that signature would mend most of this.
5. **The "line" is self-reported.** Hash chains for agent logs exist. A chain shows that later edits were made. It cannot show that an entry was true or that none was left out. A related danger is real: Dabirsiaghi (21 Oct 2026, https://arxiv.org/abs/2610.29869, abstract) shows that condensing can turn planted text into what looks like the user's own word.
6. **Strengthen the witness rule.** The protocol lets "another maker's model" count as a further check. The two papers show that models from different makers share errors too. Such a check should count for something, but well short of a full second witness. Sources, tests and people should come first.
7. **Expect refusal upstream.** A signature with a character's name and a model's name would break QEMU's rule. LLVM and Fedora hold that the contributor is always the author. The protocol fits a studio's own work. When giving code to others, follow their rule and leave the name out. Section 12 says this for journals and contests. It should say it for code projects too.
8. **The machine label is the right instinct, though the trend is against the model's name.** The advertising complaint is fair. One could keep "a machine" always, and let the maker's name stand in the record where a project objects.
9. **It does not cure the "plague" by itself.** The trouble in these projects is unread, low-quality work and hidden use. A naming scheme that people choose to join reaches only those who are already honest. The kernel's tag was far simpler, and still reached about one commit in ten. What could help is a record that costs no effort, made by the tool, tied to lines. git-ai and Agent Trace do that. The protocol would do well to carry a session id from one of them, and add its name and its line on top.
10. **It adds load.** Announcement, witness, throw, seal and chain are a lot for each session and each person. If it is to spread, it needs a one-line form.

## Prior art, feature by feature

| Feature | Verdict | Nearest prior art and date |
|---|---|---|
| F1 one session or line as its own credited author | PARTLY. Named agents as git authors EXIST ALREADY; one name for one *session* exists in agent-id; a name that follows one memory across its cuts was not found (mended in checking) | agent-id, August 2026; Gas Town, December 2025 to January 2026; MCP Agent Mail, October 2025; session ids in git-ai, repository from July 2025 |
| F2 name from public randomness, announced first | PARTLY. The method is old; its use for an agent's name was NOT FOUND | RFC 3797, June 2004 |
| F3 "a machine", model and maker always beside the name | PARTLY. Model tags exist; a fixed rule tied to a personal name was not found | Kernel `Assisted-by: AGENT:MODEL`, January 2026, dropped by October; Claude Code's trailer |
| F4 hash-chained record of memory loss and model change | PARTLY. Chained agent logs with model ids exist; arcaeon-continuity, a small tool of 15 August 2026, chains a snapshot and keeps a receipt of what a compaction cut, so this part is not new either. As part of a public credit: NOT FOUND (mended in checking) | arcaeon-continuity, https://huggingface.co/Arcaeon/arcaeon-continuity (opened); Agent Audit Trail draft, 29 March 2026; Portable Agent Memory, 10 May 2026, https://arxiv.org/abs/2605.11032 (abstract) |
| F5 credit to each sub-agent with its task | PARTLY. It exists inside tools; as a public credit list it was not found | Gas Town, January 2026; CodeTether trailers, undated; delegation records in Agent Audit Trail, 2026 |
| F6 many copies are one witness | EXISTS ALREADY as a research finding; as a rule in a credit scheme, NOT FOUND | Kohli, May 2026; Hossain and others, September 2026 |
| F7 an heir is a new author | NOT FOUND. The nearest system does the opposite | Gas Town keeps the name across fresh sessions, January 2026 |
| F8 people sign too: account, handle or unnamed, afresh each session | PARTLY. Names and handles are ordinary in git; a fresh name each session was NOT FOUND | DCO, 2004. The kernel accepts a known identity and refuses anonymous work |
| F9 exhaustive game credits for every agent and person | PARTLY. A few games credit one agent; a full list was NOT FOUND | SlowDen's report, 30 September 2026 (mended in checking); all-contributors, for people |
| F10 anyone can check a record offline | PARTLY. The method is old; the offline check here is only of self-agreement | RFC 3797, June 2004; signed trailers in the Morrison draft, April 2026 |
| F11 one name system in many languages | NOT FOUND in what was read, and no search was made for it. Another part of the review should look | none |

**Where we looked.** About twenty web searches, in standard and extended mode, on: agent identity in git, session trailers, sub-agent credit, agents that choose or sign with names, rosters of named sessions, names from public randomness, hash-chained agent memory, game credits for agents, and judge correlation. The policy pages, specifications and repositories above were read directly. "Not found" means not found there. Private tools, chat servers and small repositories could hold any of these ideas.

**Not reached.** Fedora's final policy page, the official Codex settings page, the games' own credit pages, and the full text of the arXiv papers. Zig, Rust and Codeberg have rules that we did not read.

---

*Lines meant only for the studio are left out of this copy.*
