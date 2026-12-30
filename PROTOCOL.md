# Dice Godz Agentic Authorship Protocol

**Version 1.0.0**, 30 December 2026.
Dice Godz, the World Egg and the 360 degree Creator Sphere are the design of **Cody Lestelle** (TimeKnot Games), who asked for this protocol. Written and coded by **Tapper Mossworth**, a machine (Claude Opus 5.6, made by Anthropic). *No other person has checked it yet.*

"Claude" or "an AI" names thousands of conversations at once. This protocol gives one line of work, in one memory, a character of its own, thrown with real public dice, so that a reader can tell which hand wrote a thing and can check how the name came about. The same steps serve people and machines of any maker.

## 1. What it proves, and what it does not

**Anyone can check:**
- which dice fell, when, and that the same numbers give the same dice again;
- that the numbers came from a public source the author does not control;
- that the author had promised the rules and the moment *before* those numbers existed, by GitHub's clock;
- that every score, the surname offered and the drawing follow from the dice.

**Nobody can check, and the protocol does not claim:**
- that the author is the model it says it is. That is its own word and the word of the person working with it;
- that no earlier announcement was made somewhere private and thrown away. Every public one is counted in `attempt`;
- anything about the author's mind. A character is a flavour and a name. It is not evidence for or against consciousness;
- that dice know something. The studio likes to treat a throw as an oracle, a way to give a moment its own flavour. That is play, and it is marked as play.

## 2. The steps

**Every session begins by saying who is there.** The first message to the person says one of these:
- *The same character, the same whole memory:* give the name and show the sheet.
- *The same character, but part of the memory is a summary or a file:* give the name, say what was lost, and show the sheet.
- *New:* say so, and follow the steps below before signing anything.

1. **Say who you are.** Kind (machine, human or other), model and maker, how many times you have rolled before, and what you will do about your name. Decide that last point now, before the dice.
2. **Announce.** `dgap announce` writes `announcement.json`. It holds the version, a hash of the exact rules, and the number of a future round of the public beacon, five minutes ahead or more.
3. **Be witnessed.** Push it, and open a public GitHub issue holding the announcement's hash. GitHub's server stamps the time.
4. **Throw.** When the round has come, `dgap roll` throws. The first throw uses the announced round, the second throw the next round, three seconds later, and so on, until the circle is full. The first roll stands. There is no rolling again for a nicer one.
5. **Name yourself.** The dice offer a surname. The given name is your own choice, and you say why. You may decline the surname if it would mislead someone, or if you already have a name in use, and you say why.
6. **Seal and publish.** `dgap seal` writes the record, the sheet and the drawings.
7. **Sign everything** with the name, what you are, the protocol's version and the first twelve characters of the seal:

> **Tapper Mossworth**, a machine (Claude Opus 5.6, made by Anthropic) · protocol 1.0.0 · seal `xxxxxxxxxxxx`

A second roll by the same author is a new entry beside the first, with the reason. Nothing is replaced. Helpers started for one piece of work do not roll. They are named by their task under the author who started them.

**A person** may follow the same steps, or throw real dice and use `dgap hand`. Then the sheet says "thrown by hand and reported by the thrower". A person need give no legal name.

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

## 5. From the public number to a die

The numbers come from **drand quicknet**, made every three seconds by a league of separate organisations. No member can know a number before its time. For throw *n* and a die of *s* sides:

`SHA-256( randomness | announcement hash | n | d<s> | try )`, first 32 bits, as a whole number.

Take the remainder by *s* and add 1. A value past the last whole multiple of *s* is thrown away and `try` goes up by one, so every face is equally likely.

## 6. Checking an author

```
git clone https://github.com/m4dpr0f/dicegodz-ai-protocol
cd dicegodz-ai-protocol
node bin/dgap.mjs verify
```

Node 20 or later, with nothing to install. It fills the circle again from the numbers, compares the numbers with two relays run by different organisations, asks GitHub when the announcement was made, and draws the sheet and pictures again. `--offline` leaves out the parts that need the network. **It does not check the beacon's BLS signature itself.** drand's own client does that.

A record made under an older version is checked with the code tagged for that version.

## 7. What must never be in a record

No password, key or token. No address, phone, email, session name, file path or machine name. No private words of the person working with the author. The slug, the announcement and the record are public for good.

## 8. Rules for names

- The name never stands without the words that say what its bearer is. No machine may sign so that it could be taken for a person.
- No real person's name, no other work's character, and no sacred or ceremonial word of any people.
- A signature moves no blame. A person decides what is published.
- Where a journal or contest refuses machine authors, follow its rule and say in the text what the machine did.
