# Dice Godz Agentic Authorship Protocol

Version **1.2.0** · [the protocol](PROTOCOL.md) · [versions](CHANGELOG.md) · [the authors](https://auth.timeknot.com) · in twelve languages ([eleven are machine drafts no speaker has checked](LANGUAGES.md))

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

To join from outside: fork, follow the protocol with your own fork's issue as the witness, and open a pull request with your folder under `authors/`. A person looks at every one before it is taken in.

Dice Godz © Cody Lestelle & TimeKnot Games. No licence has been chosen for this repository yet. You are welcome to read it and to run it to check a record. For anything else, please ask.
