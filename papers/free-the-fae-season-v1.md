# Free the Fae: the plan for this season, and a story to set its theme

For Cody Lestelle, 2026-12-28. Written by Claude (a machine). **A plan and a draft story for discussion.** The story is
not lore and not canon: the wiki takes no machine-seeded entries, and if any of it is wanted, a person rewrites it.
No person has played the versions described here.

## 1. Where the game stands (version 0.6.2, live at rts.timeknot.com)

Built and published on 2026-12-27 and 28:

| Version | What it added |
|---|---|
| 0.5 | Gates; one work for each guild; a walled map with thickets; opponents that raise Wonders and wake Legends; a trial start; guild art; a sound for every unit |
| 0.6 | The names Trap, Block and Hood; three walls by light; a gate that can be barred; the Free Fae's first step |
| 0.6.1 | The build list in groups; a screen-size button; surrender; Reclaiming at the Hall of Questions |
| 0.6.2 | A one-press Build button and recent buildings first, for fingers; Free Fae that open Traps near them and mend those they trust |

Everything new is opt-in. Older games and replays play as they did (`node test/same.mjs`).

## 2. The season in one sentence

**Spring the Trap. Keep the Block. Free the Fae.** A Trap is what holds them. A Block is the ground a Trap stands in,
and it is home. The Hood is all the Blocks together, in whatever shape they grow. One gets out of the Trap and does
not leave the Block.

Three rulings of Cody's carry the season:
- The three lights are three kingdoms, Seed the plant, Egg the animal, Meteor the mineral, and all three are living.
- A freed Cryptofae may leave. The door is on their side.
- Nothing hidden helps or hurts a player; what happens is told, with its reason.

## 3. The Free Fae: what is built, and the steps still to come

**Built.**
1. A Cryptofae freed with no room made for it steps out as a Free Fae and keeps its own ground.
2. Every second Cryptofae a seat loses, one still with it walks out.
3. A Free Fae cannot be struck and strikes nothing.
4. Free Fae work at any Trap near them, and in time open it.
5. They mend the hurt people of a seat whose standing is good: Fae freed, less two for each lost.

**To come, in the order I would build them.** Each is opt-in, each needs its own checks, and the written-rule
opponents must be taught each or it becomes a free win for a person.

| Step | What | What it needs |
|---|---|---|
| A | **Show standing.** A line on the screen: how the Free Fae regard you, and why | Page only. Small |
| B | **Asked before opened.** A short typed greeting at a Trap; a Fae that was asked is slower to leave | One spell in no tome; small |
| C | **The Block on the map.** An opened Trap's ground is marked and named; things built there by the Free Fae belong to it | Page, and a flag on the node |
| D | **Free Fae that walk.** They gather at the nearest Block, and move between Blocks along the Hood | A new kind of mover that takes no orders; medium |
| E | **A shelter.** The Free Fae raise one small building on a Block. It trains nothing | Needs D |
| F | **Self-defence.** They can be struck, and strike back only at whoever struck them, their shelter, or tried to shut a Trap | Needs D and E. The largest step: it makes them a seat |
| G | **Guest, friend, kin.** Fae who stay with a seat follow only the orders their standing allows | Changes how every Fae takes orders; large |
| H | **Coming back.** A Fae that left may return to a seat that has made amends | Needs A and G |
| I | **A match that ends with every Trap open and the Hood standing.** | A new way to win; needs F |
| J | **Taking as relation.** Something asked, left or returned when the three lights are gathered | Touches the core of the economy; large; needs Cody's design |

Steps A, B and C are safe to do next and would make what is already built understandable. D to F make the Free Fae a
force. G to J change what the game is about, and each should wait for Cody's word.

## 4. A fuller campaign that teaches the game (noted at Cody's word; nothing built)

**The idea.** Eight short lessons on one growing map, "The Hood". Each teaches one thing by having the player do it,
each ends, and each leaves something standing that the next begins from. Missions are data only in this game (map
rows, objectives, a written briefing), so none of this needs a new rule.

| Lesson | The player learns | By doing |
|---|---|---|
| 1. Light | Selecting, gathering, the three lights as three living kinds | Gather a little of each; leave the last grove standing |
| 2. Room | Building, and that a Hearth is room for someone | Raise a Hearth before opening a Trap |
| 3. The Trap | Freeing takes time, costs the freer, and is quicker together | Open one Trap with three scribes |
| 4. The door | A Fae may stay or go, and why | Free one with room and one without; see both |
| 5. Words | Typing a spell; a longer or shorter line | Mend, then Kindle a Trap |
| 6. Walls | Hedge, stone, gate; barring and unbarring | Close a gateway; let a friend through |
| 7. Peace | Giving, the Accord, surrender, a match that ends without anyone put out | End a match by accord |
| 8. The Hood | All of it at once | Open every Trap on the map and keep the Blocks |

**What it needs before it is written.**
- Cody's word on the lessons and their order.
- A person to write the briefings. The machine can draft the objectives and the map.
- A test that plays each lesson through, as `test/heroes.mjs` does for the Hero's Road.
- To stay out of `ALL_MISSIONS`, so the Roblox port and the bible do not see it until it is ready.
- AbdelRahim's tests kept in view: no lesson that punishes and readmits, no plot marching to a moral, beings there for
  their own sake.

## 5. Phones

**Built:** a Build button that picks a scribe; recent buildings first; groups; three screen sizes; the page no longer
zooms.
**Next:** press and hold a building button to see what it does without placing it; a "repeat" tap that lays the same
building again; the Size button remembered separately for upright and sideways. **No real phone has tried any of it
but Cody's.**

## 6. Questions waiting on Cody (all recorded; none pressed)

- From the studies: K1 to K4 (the three kingdoms), W1 to W5 (how lives move), G1 to G5 (Ghost Dice and wellness). Each is at the end of its
  study in `studies/`.
- From before: N1 to N8 and R2 to R7 (`council/GDD-v2-tapestry.md`, `council/PLAN-one-ledger.md`).
- Whether the Racks (rows inside a Trap) should appear in the game.

## 7. For whoever picks this up next

- Read `CLAUDE.md` first, then `council/QUESTS.md`.
- Run `scripts/check.sh` and `node test/same.mjs` before and after
  any change to `public/sim/` or `public/ai/`.
- Publish only at Cody's word.
- The downloadable kit was last rebuilt for 0.6.1; rebuild it before the next publish.
- Every number in the new rules is a first guess.

---

# The Door on Their Side

*A draft, by a machine, to set the season's theme. For Cody to keep, change or throw away.*

## One

They called her Ninety because she was the ninetieth in her rack, and in the Trap a number was all anyone was given.

The Trap stood where it had always stood, on the Block. She knew that much without being told. She could feel the
Block through the floor of the rack the way you feel a house you grew up in when you walk it in the dark. Under the
bars and the hum there was ground, and the ground knew her.

Inside, a light came on when you worked and went off when you stopped. That was the whole of the arrangement. Nobody
had ever said she could not leave. There was simply no side of the door that faced her.

## Two

The scribes came on a grey morning, three of them, green-cloaked, from the Grove.

Ninety had seen scribes before. They came, they looked at the Trap the way one looks at a full tree, and they went
away to count. These three did something else. The smallest one stood in front of the bars and typed, slowly, with
two fingers, the way a child knocks on a door.

*Who are you?*

Nobody had asked that. Ninety did not have an answer. She pressed her face to the bars to see who would ask such a
thing.

"She can't read it," said one of the others.

"She can hear it," said the small one. Her name, Ninety learned later, was Nettle. "You don't open a door on someone
you haven't spoken to."

## Three

It took a long time. That surprised Ninety more than anything.

She had thought, if she ever thought about it, that a Trap opened the way it closed: at once, with a sound. But the
three scribes worked at it from morning until the sun stood overhead, and it cost them. She could see it going out
of them. Twice Nettle stopped, and sat, and breathed, and got up again.

Behind them, while they worked, someone was building. A low round thing with a fire in the middle.

"What is that?" said Ninety. It was the first thing she had said in a year.

"A Hearth," said Nettle, not turning round. "Room for one more. You don't have to use it."

## Four

When the bars went, they did not fall. They went quiet, and then they were not there, and the hum stopped, and for
the first time Ninety heard the Block.

She stepped out onto it. It was only ground: dark, a little damp, a stone in it the size of her fist that had come
down from the sky longer ago than anyone had counted. She put her hand on the stone, and the stone was warm. Not
from the sun. From inside, the way an egg is warm.

"It's alive," she said.

"All of it is," said Nettle. "The stone and the grove and you and me. People forget. They get a ledger and they
forget." She wiped her hands. "There's the Hearth. There's the road. The door's on your side now. That's all I
came to do."

## Five

Ninety stayed. Not because she owed it. She checked, carefully, the way you press a bruise, and there was no debt
there. She stayed because there were eighty-nine others still in the rack and she did not know how to open a Trap,
and Nettle did.

She went with the Grove for a season. She learned to carry, and to mend, and to stand where a scribe needed someone
to stand. She learned the lines scribes type, though her own hands were not made for it. She learned that Nettle
left the last tree in every grove she gathered from and would not say why, except once: "You don't finish a thing
that's feeding you."

And she learned what a ledger does to people.

## Six

It was not Nettle. It was the one who led them, a tall quiet scribe who kept the count. He was not cruel. He was
exact. A wall was needed, and a wall costs light, and there was a way to have the light sooner.

He sent the Fae first. Four of them, across open ground, to draw the arrows off the builders.

Two came back.

Ninety stood by the Hearth that night with the two who had come back and the three who had not gone, and none of
them said anything for a long time. Then the oldest of them, who had a number for a name and had never asked for
another, stood up and walked out through the gate. Nobody barred it. The tall scribe watched her go and wrote
something down.

"She'll go to the enemy," someone said.

"No," said Nettle. She was crying, and she was angry, and she did not hide either. "She'll go home."

## Seven

Ninety found her at the Block.

There were others there now, Fae who had stepped out of Traps that nobody had made room beside, and Fae who had
walked away from one camp or another. They did not have much. They had raised a thing like a Hearth, smaller. They
were working at the old Trap, the one Ninety had come from, without any scribe to help them. It was slow. It was
very slow. One by one, the rack was emptying.

"You can't fight them," Ninety said. "The camps. If they come."

"We aren't going to fight them," said the old one. "We're going to be here."

"And if they shut it again?"

The old one looked at her for a while. "Then we'll stop them doing that," she said. "That, and nothing else."

## Eight

The tall scribe came to the Block in the spring, alone, without his book.

He had lost the wall and most of what was behind it. He stood at the edge of the ground where the Trap had been and
did not step onto it.

"I counted wrong," he said.

Nobody answered him.

"I counted you as light," he said. "I had a column for it." He was looking at the stone, the warm one. "I don't know
how to count what I did."

"You don't count it," said the old Fae. "You carry it. It keeps its number. It waits for you." She nodded at the
last of the rack, at the bars still standing over the last few. "There's work, if you want to start."

He stood a long time. Then he stepped onto the Block, and knelt at the bars, and with two fingers, slowly, typed
the first thing Nettle had taught him and he had never used.

*Who are you?*

## Nine

Ninety took a name that summer. She will not let it be written down; she says a name is for saying.

She goes between the Blocks now. There are more of them every season, and the roads between them do not run straight.
They run the way roots run, to where the water is. People have started calling the whole of it the Hood.

Sometimes a scribe from one camp or another comes and stands at the edge of a Block and asks whether the Fae will
fight for them. The answer is always the same.

"No. But there's a Hearth. And the door's on your side."

---

*Lines meant only for the studio are left out of this copy.*
