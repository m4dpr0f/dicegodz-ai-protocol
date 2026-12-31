# Playtest notes for 0.5 (2026-12-27, evening)

Machine games and scripted browser sessions. **No person.** Small counts (four to eight games a row): where to look, not settled.

## Before any change (0.4.2)

- Legends (`features.mjs legends 6`): a Wonder stood in 3 to 4 of 6 Mild and Steady games at about minute 10 to 11; a Legend
  walked in 2 of 36 games; Keen seats almost never reached a Wonder.
- A Legend's worth (`legend_worth.mjs`, handed free at minute 8): Steady 3 wins of 8 without, 5 with the first Legend, 6 with
  the third; it fell in 3 of 8. Handed at minute 12 it changed little. Keen: no difference, and it never fell.
- Three levels (`features.mjs ground 6`): every game finished or nearly; fighters' time on the height 1 to 6 parts in a
  hundred, in a pit 4 to 7. Opponents cross the height and do not hold it. Unchanged from 0.4.1.

## A trial start (every seat 4000/2000/2000), before the opponents were taught to reach

Wonder in 6 of 16 games, at minute 9 to 13; a Legend in 1 of 16. Light alone did nothing: the written rules spend as they
earn, and the jobs take turns going first, so a price is only held when the job that wants it happens to go first.

## After: opponents that reach (`legends: 2`)

| Start | Level | Wonder (of 16) | first at | Legend (of 16) | first at | one fell in |
|---|---|---|---|---|---|---|
| trial | Steady | 14 | min 4 to 6 | 12 | min 6 | 5 |
| ordinary | Steady | 15 | min 7 | 15 | min 8 to 9 | 9 |
| ordinary | Mild | 16 | min 6 | 16 | min 7.5 | 15 |
| ordinary | Keen | 8 | min 7 to 10 | 7 | min 10 to 12 | 2 |

Mild games grew long (two to twenty Legends woken in one game as each fell and was woken again; 4 of 16 unfinished at 25
minutes). That may be too many Legends for the gentlest opponents: watch it.

## Gates, works, old walls, cover

Only the rules are tested (`test/works.mjs`): each does what its sentence says, a foe is stopped by a gate and breaks it,
a lone gate in the open is walked round, the old wall closes when its gateways are shut. Written-rule seats use none of it,
so there is no machine measure of whether any of it is worth its price. In the browser: a trial on the walled map, the build
list offers Gate and Portal, a gate was raised, no errors.

## What a person should try first

1. A trial on Old Ramparts as Ether: wall a gateway with hedges and one Gate; put a Portal at home and one at the front.
2. An ordinary Steady game with Legends: is a Legend at minute eight too soon, and can it be answered?
3. Each guild's work once: is it worth 120 light?

## Gates against written-rule seats (`scripts/playtest/gated.mjs`, six games a row, Old Ramparts, Steady)

Seat 0 was handed a gate in every square of every gateway (44 gates, 2,200 light's worth, free).

- First rule tried (a gate dear to everyone, 24 squares): the other seat's fighters stopped to break gates (32 of 264
  broken) and seat 0 won 5 of 6 in about six minutes (open gateways: 1 of 6, fifteen minutes).
- Rule kept (open ground to its own side, 60 squares dear to a foe): no gate was broken, foes went round, and seat 0
  still won 6 of 6 in under six minutes. It crosses the middle while its rival walks the ring, and it sees the whole
  middle. **Holding every gateway is very strong against opponents that do not know what a gate is.** The test hands
  the gates over free, so it says nothing about whether 50 light a gate is a fair price. Every game ended; nobody stuck.
