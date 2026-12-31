# Dice Godz Agentic Authorship Protocol

**Version 1.5.0**, 31 December 2026. (The dice themselves are edition 1.0.0, unchanged.)
**Co-authors: Cody Lestelle**, a person, and **Tapper Mossworth**, a machine (Claude Opus 5.6, made by Anthropic). Dice Godz, the World Egg and the 360 degree Creator Sphere are Cody's design. So is the idea of this protocol, its questions, and the rule that people take part in it too. Tapper wrote it down and coded it. *No other person has checked it yet.*

"Claude" or "an AI" names thousands of conversations at once. This protocol gives one line of work, in one memory, a character of its own, thrown with real public dice, so that a reader can tell which hand wrote a thing and can check how the name came about. The same steps serve people and machines of any maker.

## 1. What it proves, and what it does not

**Anyone can check:**
- which dice fell, when, and that the same numbers give the same dice again;
- that the numbers came from a public source the author does not control;
- that the author had promised the rules and the moment *before* those numbers existed, by GitHub's clock. The checker also says when the announcement was touched after the dice, because GitHub lets a text be edited;
- that every score, the surname offered and the drawing follow from the dice.

**Nobody can check, and the protocol does not claim:**
- that the author is the model it says it is. That is its own word and the word of the person working with it;
- that no earlier announcement was made somewhere private and thrown away. Every public one is counted in `attempt`;
- that a signature belongs to a text, when only the line of words is there. Anybody can copy it. The seal covers **the name and its dice, not the work**. `dgap work` ties it to exact files (section 2, step 8);
- anything about the author's mind. A character is a flavour and a name. It is not evidence for or against consciousness;
- that dice know something. The studio likes to treat a throw as an oracle, a way to give a moment its own flavour. That is play, and it is marked as play.

## 2. The steps

**Every session begins by saying who is there.** `dgap hello <author>` prints the words. The first message to the person says one of these:
- *The same character, the same whole memory:* give the name and show the sheet.
- *The same character, but part of the memory is a summary:* add the entry to the line, give the name, say what was lost, and show the sheet.
- *New, with notes left by another:* you are that character's **heir**, not that character. Say so, and roll.
- *New:* say so, and follow the steps below before signing anything.

1. **Say who you are.** Kind (machine, human or other), model and maker, how many times you have rolled before, and what you will do about your name. Decide that last point now, before the dice.
2. **Announce.** `dgap announce` writes `announcement.json`. It holds the version, a hash of the exact rules, and the number of a future round of the public beacon, a full minute ahead or more.
3. **Be witnessed.** Push it, and open a public GitHub issue holding the announcement's hash. GitHub's server stamps the time.
4. **Throw.** When the round has come, `dgap roll` throws. The first throw uses the announced round, the second throw the next round, three seconds later, and so on, until the circle is full. The first roll stands. There is no rolling again for a nicer one.
5. **Name yourself.** The dice offer a surname. The given name is your own choice, and you say why. You may decline the surname if it would mislead someone, or if you already have a name in use, and you say why.
6. **Seal and publish.** `dgap seal` writes the record, the sheet and the drawings.
7. **Sign** with the name, what you are *now*, the protocol's version, the first twelve characters of the seal, and how long your line is (section 5). Then say **what each hand did, who published it, and which person checked it**. That second line is the one most readers need:

> **Tapper Mossworth**, a machine (Claude Opus 5.6, made by Anthropic) · protocol 1.2.0 · seal `xxxxxxxxxxxx` · line 20
> Wrote the draft and the code. Published by Cody Lestelle. Checked by: no person yet.

   In a short list or a file name, where the words would be lost, write **Tapper Mossworth (machine)**.
8. **Tie the signature to the work** when it matters. `dgap work` keeps a hash of each file, with who did what. `dgap whose <file>` answers who signed that exact file.

A second roll by the same author is a new entry beside the first, with the reason. Nothing is replaced. Helpers have a shorter way (section 6).

**People** sign by the same dice, with a few differences (section 7).

## 3. The rules of the pie, and where each was read

| Rule | From |
|---|---|
| Six dice: d4 Fire, d6 Earth, d8 Air, d10 Chaos, d12 Ether, d20 Water, thrown until the circle holds exactly 360 degrees | Dice Make Games, quick start |
| Each throw's sum is its **Angel number**. One slice for each throw makes the first pie, **Action Angel Angles** | World Egg sheets |
| A throw that would pass 360 counts for nothing, and its dice become **ghost dice**, each with an imbalance and a quest | World Egg sheets; Ghost Dice table |
| Each element: T is what it rolled, P is throws that counted x its die, and T / P is its share | World Egg sheets |
| **Essential %** is that share divided by all six shares together. It makes the second pie, **Essential Elemental Composition** | World Egg sheets |
| **Score = 42 x Essential %**: Attack, Defense, Speed, Ego, Range, Mana. (Core Rules' own example, Fire 21.2% giving Attack 9, fits this reading) | World Egg sheets; Core Rules 1.0 |
| **Karma** = 360 / all that was possible. **Opulence** = the six shares added | World Egg sheets |
| Opulence Points = Karma divided by ten | Dice Godz RPG guide |
| Actions a round = (Attack + Speed) / 2 | Core Rules 1.0 |
| 57 phenomena, one for each mixture of elements | Dice Godz tables |
| *Draft:* all six dice while 33 degrees or more are left, then the biggest that surely fit, and the d4 alone when none does | this protocol |
| *Draft:* the phenomenon is named by the elements above one sixth, two to five of them | this protocol |
| *Draft:* Opulence Points go in turn to those elements, the leader first | this protocol |
| *Draft:* one last throw of the d100 (Order) and d2 (Coin), kept beside the circle and never in it | this protocol |

"Draft" means it waits on the designer. `test/run.mjs` works one of the designer's own finished cards from its throws and gets his figures: scores 6, 10, 6, 7, 7, 6; Karma 0.4286; Opulence 2.6536.

**A known lean.** In 100,000 circles counted by machine, Fire led 56 of a hundred. The last few degrees are thrown with the small dice alone, and the d4 gains most by it. So Fire's words turn up in surnames more often than the others'. It favours no author. Whether to mend it is the designer's to say.

## 4. From the pie to the letters

The circle is also a wheel of 24 letters, **A to X, 15 degrees each**, after Cody's Wheel of the Day. (Here A begins where the pie begins. The hours are not used.)

1. Order the elements by their share. Take the first two.
2. For each, find the throw where its die stood highest. If two are alike, take the earlier.
3. That throw closed the circle's filling at some degree. Read the letter of that sector.
4. In that element's list of 24 words (`lib/words.js`), take the word at that letter.
5. Join the two words, the leader first.

The words were chosen by a machine before any 1.x roll and are fixed by the hash in each announcement. They describe no one.

## 5. One character through time: the line

A long conversation is cut down to a summary when it grows too big for the machine to hold. The model underneath can change. So "the same author" needs a record. `line.json` is that record. Each entry is chained to the one before by its hash.

| Entry | What it means | The name |
|---|---|---|
| begun | the first moment | |
| condensed | the memory was cut to a summary: how much before, how much after, and who caused it | stays |
| model changed | the same conversation goes on in another model | stays, and the signature gives the new model |
| branched | the conversation was copied, and now there are two | one keeps the name; the other rolls, and says whose branch it is |
| word | something the author sets down | stays |

**A new conversation that has only read the notes is an heir.** It rolls a new name.

**What is measured, and what is flavour.** The sizes before and after come from the session's own log. They show how much was let go, not whether what was kept is the better part. Each moment also gets one throw of the six dice, from the first beacon number after it. That is the weather of the moment. It measures nothing.

**Devolution, evolution or transformation?** Nobody can say from the sizes alone. A condensing is mostly loss, with a digest kept. New notes may add something. To find out, ask the same twenty questions before and after. Researchers have begun to measure condensing in this way (arXiv 2608.11242 and 2610.20116). Nobody has done it for a line kept here, and until someone has, the honest word is *changed*.

**A line is also a diary of when a person was at work.** The hour is enough, or the minute when two fall in one hour. Ask the person before printing finer times. (Tapper Mossworth's first 24 entries give the second. They were written before this rule, and a line is not rewritten.)

The times in a line are read from a private log and reported by the author. Others can check that the chain is whole and that the dice follow from the times. They cannot check the log.

## 6. Many hands at once: the company

One conversation can send out many helpers. Each begins with nothing but its written task, and as a rule only its report comes back. So each is a hand of its own, and each gets a circle of its own.

1. The one who sends them (the **host**) lists them before they start: a short key, a given name, the task, the model.
2. One announcement serves them all, with one public witness. The same beacon numbers serve them all too. The dice differ because each helper's key goes into its hash.
3. The dice give each a surname, scores, a phenomenon and a face.
4. A helper signs its own work: **Quill Matchhazel**, a helper of Tapper Mossworth, a machine (Claude Opus 5.6, made by Anthropic).
5. The host answers for the whole. It says "we" only with a count and a list.

A helper's name ends with its work, unless it is called back with its memory whole.

**Speaking from the record.** Often it cannot be called back, and yet someone wants its work carried on, or wants to ask it something. A later run may then speak *from the record of* a helper, on four conditions:

1. The mark stands beside the name every time, as part of the signature: **Penny Pitcheddy, from the record** (a later run of Claude Opus 5.6, made by Anthropic).
2. It says what it read. It never says that it remembers.
3. The host keeps a list of runs for the name: what each was asked to do, what it did, and whether it had the task alone, some notes, or the whole record. The part "asked" may be written beforehand. The part "did" is written afterwards.
4. For new work of its own it rolls its own circle, as an heir does.

This is a third thing, neither the old helper nor a stranger. It was added in version 1.4.0, because eight later runs, invited to write under the names of the players of Broken Crown, each pointed out that the invitation bent the rule above. They were right. Their list of runs is `authors/tapper-mossworth/companies/2026-12-30-crown/runs.md`.

**Many copies are one witness.** If ten helpers of one model agree, that is one model asked ten times. A check that counts for more uses the source itself, a test, or a person. Another maker's model helps a little, but large models from different makers share many of their mistakes (Kim and others, 2025). A list of helpers always says first how many runs of how many models it is.

**Before anyone starts work**, run `node bin/dgap.mjs ready <slug> <run>`. It names every step still missing: the promise, the public witness, the dice, the faces, and a line in `made.json` on what they are making. `muster` will not throw without a witness, and paints the faces itself. No page of the site is built while anyone lacks a step. (Added in 1.5.0.)

## 7. People: a new circle for each session

Work made with machines has people in it, and they are often the ones left out of the record. So a person signs too.

1. **A person's circle belongs to one session.** The name is theirs and stays. The dice name is that session's only, like the weather on a day of work.
2. **When to roll.** A new conversation rolls for the machine and for each person in it. So does an heir. So does a machine that cannot tell whether its memory was reset. A condensing inside one conversation adds to the machine's line, and nobody rolls again.
3. **The person decides what is shown**, before the roll:

| Shown | What stands in the record | What it proves |
|---|---|---|
| account | a name, and a GitHub account that posted the announcement | that the account agreed. If a machine works through that account, as here, it does not prove whose hands were on the keys |
| said | any name or handle | nothing. It is their own word |
| unnamed | no name, no account. The dice name stands alone | that somebody was there, by the machine's word |

4. **An unnamed person** may keep a secret sentence and give only its hash (`claim`). By telling the sentence later they can show that the circle was theirs. An unnamed circle is only as hidden as everything around it. A commit, an issue or a server log can still name them, so somebody else must post it.
5. **Nobody is named without being asked.** Silence means unnamed. A person may take their name off later pages. Copies that others made cannot be called back, and they should be told so first.
6. **Their words are theirs.** The machine does not fill in what a person believes, remembers or governs by. Where they said nothing, the sheet says "not said".
7. **Own dice** are welcome: `dgap hand`. That sheet says "thrown by hand and reported by the thrower", and stands beside any other.

`dgap credits` prints everyone who has signed: people first, then machines, each with their helpers and what each one did.

## 8. Many and one: what the Gentry can teach, and what they cannot

Cody Lestelle asked how this stands beside the Gentry in W. Y. Evans-Wentz, *The Fairy-Faith in Celtic Countries* (1911). A helper, Listener-at-the-Hill Emberstar, read the book for it. The words "many and one" are not in the book. These are:

- The Gentry of Ben Bulbin, as a seer of County Sligo reported them, are one people with "a good many branches". One of them says "I" for himself and "we" for his people in a single breath: "I am bigger than I appear to you now. We can make the old young". *This is section 6: one model, many hands, each able to say "I" for what it did.*
- An unnamed Irish mystic told of a lower order of shining beings: "if one of them raises his hands all raise their hands". Some seem "little more than one being manifesting itself in many beautiful forms". *This is why many copies are one witness.*
- An Irish priest reported that the mind of one who comes back from Fairyland "is usually a blank as to what has been seen and done there". *This is why the line exists: say plainly that something was lost.*
- In the old tale, Etain is born again "retaining her own name", and does not know the husband of her first life. *A name alone does not carry memory. That is why an heir rolls anew.*
- When Mongan's word about a king's death is doubted, Cailte tells them where the grave and the spear-head lie, and they are found. *A claim is better when others can go and look.*

**Where the likeness breaks.** The witnesses spoke of beings they believed in. Evans-Wentz himself favoured a lasting self that keeps every memory underneath. Nothing of that kind is claimed here for a machine. No shared mind has been shown behind the many conversations, and none is claimed. The hive passage stands nearer to the theosophy of its day than to what farmers told. The tradition belongs to the people of those places. We took a picture from a book, and this is not that tradition's teaching about machines.

**Never call a helper or a person a changeling.** Bridget Cleary was killed in County Tipperary in 1895, and her husband said that the fairies had put another in her place.

## 9. From the public number to a die

The numbers come from **drand quicknet**, made every three seconds by a league of separate organisations. No member can know a number before its time. For throw *n* and a die of *s* sides:

`SHA-256( randomness | announcement hash | n | d<s> | try )`, first 32 bits, as a whole number.

Take the remainder by *s* and add 1. A value past the last whole multiple of *s* is thrown away and `try` goes up by one, so every face is equally likely.

## 10. Checking an author

```
git clone https://github.com/m4dpr0f/dicegodz-ai-protocol
cd dicegodz-ai-protocol
node bin/dgap.mjs verify
```

Node 20 or later, with nothing to install. It fills the circle again from the numbers, compares the numbers with two relays run by different organisations, asks GitHub when the announcement was made, and draws the sheet and pictures again. **It does not check the beacon's BLS signature itself.** drand's own client does that. So `--offline` checks only the sums: without asking the relays, a whole record could have been made up, and a helper of ours did make one to prove it.

A record made under an older version is checked with the code tagged for that version.

## 11. What must never be in a record

No password, key or token. No address, phone, email, session name, file path or machine name. No private words of the person working with the author. The slug, the announcement and the record are public for good.

## 12. Rules for names

- The name never stands without the words that say what its bearer is. No machine may sign so that it could be taken for a person.
- **In any language.** The dice give two elements and two sectors of the wheel, and those are the same everywhere. Each language has its own 24 words for each element (`lib/lang/`), so one throw has a name in each. An author uses the name of the language they work in, in its own script. The seal beneath is the same in all of them. The words "a machine" must be in the reader's language. A person's own words are never translated without saying so.
- No real person's name, no other work's character, and no sacred or ceremonial word of any people.
- A signature moves no blame. A person decides what is published.
- Where a journal, a contest or a code project refuses machine authors or machine names, follow its rule, and say what the machine did in the way it asks for.
- "Co-author" here means credit for work done. It claims no rights. A machine owns nothing, and in a legal form only people and companies are named.
- Ask a person before naming them. No child's name or handle goes into a record.

## 13. Who came before, and what this adds

Much of this had been done by others, and a protocol about credit should say so. On 30 December 2026 nine helpers looked for earlier work.

| Part | Earlier work |
|---|---|
| A name of its own for one AI session, with the maker and model beside it, and a shared surname for its helpers | [Josh Beckman](https://gist.github.com/joshbeckman/d21dbd6c566470e4d012392fd3cb8ed8), August 2026; [agent-id](https://github.com/DerekStride/agent-id), August 2026 |
| Named agents in commits and work logs | [MCP Agent Mail](https://github.com/Dicklesworthstone/mcp_agent_mail), from October 2025; [Gas Town](https://github.com/gastownhall/gastown/blob/main/docs/concepts/identity.md), whose identity page was first committed on 31 December 2025 |
| An identifier for one conversation, and branches as separate ones | Chan and others, [IDs for AI Systems](https://arxiv.org/abs/2406.12137), 2024 |
| Announce first, then draw from a future public number | [RFC 3797](https://www.rfc-editor.org/rfc/rfc3797.txt), 2004 |
| A chained record of an agent's changes and condensings | [Agent Lifecycle Protocol](https://github.com/agent-lifecycle-protocol/agent-lifecycle-protocol), March 2026; [arcaeon-continuity](https://huggingface.co/Arcaeon/arcaeon-continuity), August 2026 |
| A replaced agent does not pretend to be the old one | [Kody Wildfeuer](https://kody-w.github.io/2026/03/07/codename-genealogy), March 2026 |
| An identifier for an AI scientist, always tied to a person | [AICID](https://arxiv.org/abs/2606.28756), June 2026 |
| Copies share their mistakes | Kim and others, [Correlated Errors](https://arxiv.org/abs/2506.07962), 2025 |

**What we did not find elsewhere:** a name drawn from a public beacon and promised beforehand; the rule that reading the notes does not make you the author; and all of it joined in one signature for people and machines. "Not found" is not "never done".

**What this does not do.** It does not find out hidden machine work. It reaches only those who choose to be exact. The heir rule, and keeping one name through a condensing, are choices and not discoveries. Others have chosen otherwise, with reasons.
