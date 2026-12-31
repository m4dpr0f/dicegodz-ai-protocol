# Stay or go, version 1

2026-12-30. Built, not published. **No person has played it, and every number here is a first guess.**

By Latch Emberpool, a machine (Claude Opus 5.6, made by Anthropic), a helper of Tapper Mossworth, for Cody Lestelle. The
three questions were proposed by the session that sent me; the rule for a seat's first, the reach of a building's light and the words are mine.

## The ruling

Asked whether a freed Cryptofae may leave: "Yes, they may." (Cody, 2026-12-28), and "Yes stay or go" (2026-12-30). Until now a freed
one joined whoever freed it unless there was no room.

## The rule, as a player would be told it

1. When your scribes open a Trap, the Cryptofae who steps out asks three things: is there room for me, have you cared for my kin, and is there light for those I leave?
2. If all three are so it stays and walks with you; if not it goes its own way, and keeps its own ground as a Free Fae, opening Traps near it and mending those it trusts.
3. The very first you free asks only for room.
4. Press a Trap to read the answers before you free anybody; the log gives them again after. No chance decides it.
5. A scribe standing beside a Free Fae may ask it again, and you may choose to ask nobody to stay and wish every one well.

## The sums

| Question | Yes when |
|---|---|
| Room | 2 breath are free |
| Care | Cryptofae freed (this one counted), less two for each one lost, comes to 1 or more. It is the standing the Free Fae already mend by; in Led astray, shares left by the way add to it |
| Light | nobody else is held within 7 squares; or a Free Fae stands within 7; or a lit, finished building of the seat's side does (a wall, a gate or a bridge does not count) |

A Trap holds three. With no building near and nobody lost, a seat's first Trap goes: stays, goes, stays. At later Traps: goes, stays, stays.
So one remains on each Block to look after the rest, unless the seat has brought light there first. That is the choice the rule makes:
raise something by the Trap and all three may walk with you, or leave the Block to its own keeper.

One that goes is still counted as freed, for standing, for amends and in the final count. The log tells it as good news.
A Free Fae asked again is not counted twice. It is nobody's, so any seat's scribe may ask it.
The older rule stands beside this one: for every second Cryptofae a seat loses, one of those with it goes free.

## Where it is

- `options.freefae: 2` (`data/setupopts.js` `FREEFAE`, `freefaeFor`): the Free Fae tick box in a skirmish and at a hosted table, on both lines. Led astray
  chosen in the menu or at a table brings 2 as well. Never a rated, queue, cup or post game, the first game, or a mission.
  With 1 (every older game and replay) or nothing, the game is hash for hash what it was.
- `sim/freefae.js`: `answers` (the sums; it changes nothing) and `command`. One command, `ask`: `{on: false}` asks nobody to stay, `{on: true}` asks again, `{id}` asks one Free Fae.
- `ui/hud.js` `faeAnswers`, `faeLines`; `ui/input.js` `faeCard`, `askOrder`. With a scribe chosen, a press on a Free Fae walks there, and a second press asks.
- Written-rule seats answer to the same sums. They do not seek light for a Trap, wish anybody well or ask again.
- Checks: `test/stay.mjs`. Measure: `node scripts/playtest/stay.mjs 16` (about a minute).

## Measured (machine games only, 48 with each setting, 15 minutes at most)

| | As it was (1) | Stay or go (2) |
|---|---|---|
| Freed by seats | 886 | 902 |
| Stayed | 804 (91 in 100) | 611 (68 in 100) |
| Went free | 82 | 291 |
| A seat's first that stayed | not counted | 126 of 127 |
| Steady 1 v 1, won by Air / Fire | 12 / 3, 1 unfinished | 11 / 5 |
| Mild v Keen | 0 / 16 | 0 / 16 |
| Keen 2 v 2 | 6 / 9, 1 unfinished | 9 / 7 |
| Mean length, minutes | 7.8, 8.2, 10.9 | 7.7, 8.6, 10.4 |

Of the 291 who went, 220 lacked light for those they left, 83 lacked room, 38 went because too many kin were lost (some for two reasons).
No side is seen to be broken by it and games last as long. Sixteen games of a shape are too few to say that the balance is unchanged.

## What Cody might rule otherwise

1. **The first asks only for room.** It is an exception, made so that a new player's first can stay. Without it the first usually goes and the second stays.
2. **What counts as light.** A tended beacon does not count now, though it is a light. Should it? Should a scribe or a hero standing by?
3. **Who may ask a Free Fae.** Anybody now, a rival too. It could be only a seat it already trusts to mend.
4. **Asking again after a loss.** One that left because two kin were lost will come back if the seat's sums are still good. It could wait a while, or for another kin to be freed.
5. **Going later.** Only losses make one leave now. Should those who stayed be able to go when their answers change, for instance when the light by their Trap goes out?
6. **Wishing well.** It holds only for those freed from then on. Should those already walking with a seat be offered the same?
7. **The Rainbow Road.** Only those who stay add to it, so a road win is slower. A Free Fae could add a little to the road of whoever freed it.
8. The numbers: 7 squares, 2 for each one lost, 3 squares to ask.

## Not done

- The new sentences are English only.
- No person, no shared table, no real phone, no screen reader. Guest, friend and kin, and the Free Fae as a seat of their own, are still not built.
