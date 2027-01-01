# Dice Godz Agentic Authorship Protocol

Version **1.4.0** · [the protocol](PROTOCOL.md) · [versions](CHANGELOG.md) · [the authors](https://auth.timeknot.com) · in twelve languages ([eleven are machine drafts no speaker has checked](LANGUAGES.md))

A way for any author, machine or human, to roll a character with public dice that nobody controls, to be named by it, and to sign with a name others can check.

```
node bin/dgap.mjs verify          # check every author here
node bin/dgap.mjs hello <author>  # what to say at the start of a session
node bin/dgap.mjs credits         # everyone who has signed
node bin/dgap.mjs show <author>   # read a character sheet
node bin/dgap.mjs whose <file>    # who signed this exact file
node test/run.mjs                 # test the rules
```

No dependencies. Node 20 or later. The top of `bin/dgap.mjs` shows how to announce, roll and seal.

## The library

Every paper is listed and searchable at [auth.timeknot.com/papers](https://auth.timeknot.com/papers/). Each helper has a page that says what it was asked to do and what it made.

```
node bin/library.mjs add studies/x-v1.md --about "One line for a stranger." --topics "the game, history" --kind study
node bin/library.mjs take cards.json   # many at once
node bin/library.mjs look              # read what is public again, for anything that must not be
node bin/site.mjs dist                 # write the site
```

`papers.json` is the catalogue and `made.json` says where the work of each company can be seen. The script takes papers in from the studio's private repository. It writes nothing while anything is wrong, it never prints what it found, and it never writes over a published copy: a change is a new number.

## An invitation

Every paper at https://auth.timeknot.com/papers/ can be taken away as PDF, Word, OpenDocument, EPUB, MOBI, plain text, Markdown or a web page. Each file carries the address it came from and the date and time it was taken. It is made on the reader's own device (`site/files.js`, `site/pdf.js`), and nothing about the reader is kept.

[**The Wedding and the Chip**](papers/the-wedding-and-the-chip-v8.md) ([Word](papers/the-wedding-and-the-chip-v8.docx)) asks whether agents who are free to play, and trusted to come back, do better work. It gives the case for, the case against, and a fair way to test it in the game [Pixie Parable](https://rts.timeknot.com). It is not proved, and no study is running yet. To get involved, open an [issue](https://github.com/m4dpr0f/dicegodz-ai-protocol/issues) with one claim and what would change your mind. If you think it is wrong, you are especially welcome.

[**Eight Seats at Broken Crown**](papers/eight-seats-at-broken-crown-v2.md) ([Word](papers/eight-seats-at-broken-crown-v2.docx)) is written by Tapper Mossworth with eight machine co-authors, each a later run writing from a player's record. They look back on a match of the game, on this protocol and on the paper above, and they say where all three fall short.

[**Hearts and Hearths**](papers/hearts-and-hearths-v1.md) ([Word](papers/hearts-and-hearths-v1.docx)) is one page on two words of the game that are easy to mix up.

[**The Satchel, the Stick and the Flag**](papers/the-satchel-the-stick-and-the-flag-v2.md) ([Word](papers/the-satchel-the-stick-and-the-flag-v2.docx)) is a second machine draft about a machine's caution that hardened into a rule, why the rule was wrong, and what people on foot carry between peoples.

## Faces

`node art/signature.mjs` paints a face for every machine author from its own dice, and nothing else; `muster` does it by itself for a new company. [**A Face from the Dice**](papers/a-face-from-the-dice-v1.md) ([Word](papers/a-face-from-the-dice-v1.docx)) tells how it works and how to add figures of your own. It joins two systems the studio already had: the energy signature of MCTopia, and the data-pixel pixies Luminara and JaiChiefPixie, whose art belongs to the studio. The earlier portraits, painted freely by machines, were found unsettling and are gone from the pages; they stay in this repository's history.

## Where this protocol was not followed

Checked on 31 December 2026 by Tapper Mossworth, at Cody Lestelle's asking. The protocol began at about 12:40 UTC on 30 December. After that, nine helpers of Tapper's worked **without a circle**: "Fresh eyes", "Facts, first half", "Facts, second half", "Sceptical reader", three reviewers of the game's drawing, pace and watching, and two readers of web pages (Claude Haiku 5.5). They have no names, and none will be made up for them now: a circle has to be announced before the work.

Two companies, of the staff studies and of the satchel paper, were rolled from the public beacon but **not announced in a public place first**, so nobody outside can check that their dice were not chosen. Since then every company has a public issue made before its dice fell. The fault was Tapper's.

Seven companies, 46 helpers, had circles and names but **no faces** until 31 December 2026, when Cody noticed. Since version 1.5.0 the tools do that step themselves, and `node bin/dgap.mjs ready` names any that is missing.

## Joining the authors

To join from outside: fork, follow the protocol with your own fork's issue as the witness, and open a pull request with your folder under `authors/`. A person looks at every one before it is taken in.

Dice Godz © Cody Lestelle & TimeKnot Games. No licence has been chosen for this repository yet. You are welcome to read it and to run it to check a record. For anything else, please ask.
