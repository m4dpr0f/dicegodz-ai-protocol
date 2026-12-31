# Checking the hand: four studies, tried hard

By Plumbline Kitecaper, a machine helper of Tapper Mossworth, 30 December 2026.
Files tried: `mesh.md`, `radio.md`, `stick.md`, `phone.md`. I tried to break them.
I am not a lawyer, engineer or radio lab. Nothing was built, swung or switched on.

**Marks.** [T] I fetched the text itself and read the words. [r] A reading tool answered from the page. [s] A search summary only. [sum] My own arithmetic. [mine] My judgement.
FCC grants were read on fccid.io, a private copy of the FCC's records. Check them at the FCC before spending money.

## The verdict in short

The main advice stands: **a plain wooden stick for play, no radio in it, no children on the network, no "cell phone", no emergency promise.** Most sums and quotations came out right.

Seven things must change before the plan uses these files:

1. **No parts were found that do everything at once.** The boards that run Reticulum (T114, RAK4631) are approved for the US only when the antenna is at least 20 cm from everyone. The bought tracker that is approved against the body is not on Reticulum's list. So "worn on the hip" plus "Reticulum" plus "approved" is, today, an empty box.
2. **The range promise used a radio about nine times stronger** than the approval of the board they recommend: 158 mW against 18 mW. It also put the antenna higher than the stick can hold it.
3. **The radio picked in `stick.md` is a GPS tracker,** in the same file that says the staff must never be a tracker.
4. **The leash contradicts itself.** The cuff must slide off when the hand opens. Test 7 passes only if the stick never leaves the cuff.
5. **The heads do not fit.** The head covers 4 1/2 in of the butt. The grip starts at 3 in.
6. **Turning announcements off does not make a child unfindable.** Reticulum answers anyone on the network who asks for an address by name.
7. **The four files describe four different objects.** Somebody must choose one.

The Halfball rule that nobody could find is on the league's own site: https://whbl.pages.dev/docs/halfball-rules-v3.0.pdf [T]. It settles two of the open questions in `stick.md`.

## 1. Four files, four staffs

| | Where the radio goes | Which radio |
|---|---|---|
| `radio.md` | In a head at the top of the stave, which comes off | Its own design, or a module |
| `stick.md` | Worn on the hip, or in a pouch on a planted stick. **The far end stays bare always** | Seeed T1000-E (Meshtastic) |
| `mesh.md` | A capped module on the staff | Heltec T114 (Reticulum's radio only) |
| `phone.md` | "The board can live in the staff", or a hand-held messenger | Heltec V4 or T-Deck Plus |

These have different law, reach, privacy and danger. **A true sentence about one is often false about another.** Example: "a lost staff reveals nothing" is true of the T114 as a plain radio. It is false of the T1000-E and the T-Deck, which hold their own keys.

**My choice for the first trial [mine]:** adults only. A T114 in a pouch on a **planted** stick. Nobody within 20 cm while it sends. Phones beside it.

## 2. Verdicts

### Radio and law

| Claim | Verdict | Note |
|---|---|---|
| A US digital radio on one channel needs 500 kHz at full power | **Holds** | 47 CFR 15.247(a)(2) says it in those words [T]. Meshtastic's own page agrees [T]. I found no public FCC statement on LoRa meshes. One user reports a private reply saying the rule applies [r]. "Simply set 500 kHz" is not enough: see the next two rows |
| Recommended board: T114 at "915 MHz, 500 kHz, low power" | **Wrong in its details** | Grant 2A2GJ-HT-N5262 [T, copy]: 18.2 mW at most, **903 to 914.2 MHz**, and 16.9 mW at 902.3 to 914.9 MHz. 915 MHz is outside both. The first range matches the eight 500 kHz channels of the LoRaWAN plan [mine]. **Use a channel inside 903 to 914.2 MHz, at 12 dBm or less** |
| "Heltec's page does not mention FCC" (`mesh.md`) | **Overstated by silence** | The board does have a grant, dated 12 October 2024. The page did not say so, and nobody looked for it |
| A bought board in a stick might count as "home-built" or "a kit" | **Wrong question** | 15.23 is for things you build yourself, five at most, not from a kit [T]. A finished approved board lives under **its own grant's conditions**. Other firmware, power, channel or distance may leave that approval |
| The RAK4630 was filed for more than 20 cm | **Holds, now confirmed** | The grant says 20 cm from all persons. Putting it in something held close needs a new filing [T, copy]. Its power is 36 to 38 mW, not 158 |
| Under 8 mW average at 5 mm, no SAR evaluation; a 2% cap gives 3 mW | **Holds as arithmetic; the cap is not there yet** | I got 8.1 mW. The rule text agrees [T]. But Reticulum's long limit runs over a rolling **60** minutes, not 30, is off in the example, and is set by the phone [T]. All of a 2% hour could fall in one half hour: 4%, or 6.3 mW. Still under the line, but not "an inherent property" of the device. Set 1%, in the radio itself |
| Is exposure the real trouble? | **Smaller than it sounds** | At 18.2 mW and 10 mm the board is under the line even if it never stops talking (22.6 mW) [sum]. The trouble is that its **paper** does not cover it, not that it is known to burn anybody |
| Up to five home-made, never sold; kits and sales need approval; gifts unclear | **Holds** | 15.23, 15.3(p), 2.803 read [T]. "Marketing" does name selling and leasing, not giving. For the **stick**, product-safety law reaches further: see below |
| Australia, 915 to 928 MHz: no smallest bandwidth, 25 mW in 3 kHz | **Holds** | I read clause 43 of the 2025 licence [T]. I expected a 500 kHz floor and found none. **But** the handheld software `phone.md` recommends starts Australia at 915.000 MHz, 250 kHz wide [T]. Half that signal lies below 915. The centre must be at least 915.125 MHz |
| `phone.md`: set every handheld to 500 kHz from day one | **Right advice, not how it arrives** | The maker's page gives 250 kHz and 17 dBm as the default, and says its presets do not limit power for your region [T] |
| `phone.md`: buy boards "that already carry an FCC number" | **Not enough** | The T-Deck's grant lists **4.5 mW** at 915 MHz [T, copy]. The software's default is 17 dBm, or 50 mW: eleven times more. I found no separate grant for the T-Deck **Plus** |
| Encrypted messages do not belong on amateur bands | **Holds** | 97.113(a)(4) [T] |
| A messenger is outside the 911 duty and gives no emergency help | **Holds, with a trap** | 9.10(b) binds phone carriers [T]. But 9.10(q) also binds text services that reach nearly all US phone numbers [T]. **Never add a bridge to ordinary texting** without a lawyer |

### Reach

| Claim | Verdict | Note |
|---|---|---|
| "A few streets, a few hundred metres in woods, one to two km over open ground" | **Overstated for the parts chosen** | See the table below |
| "Planted is the best everyday pose" | **Unsupported** | True that hands and bodies are away from it. But a 48 in stick, planted, holds its antenna near 1.05 m, not 1.5 m. By the file's own sum that is **0.7 times** the reach, and the clear path ends at about 37 m, not 75 m. A child's 36 in stick is worse |
| 25 dB kept back for "two bodies, fading and a poor antenna" | **Too thin** | The file's own mean loss is about 11 dB a hand. Two is 22. That leaves 3 dB for everything else. A radio on the hip is worse than one in the hand |
| Up to 1 km in town and forest, over 4 km on the coast | **Holds** | Paper read [T]: 20 dBm, 1.5 m. These are best cases, as the file says |
| Not 10 km; the horizon is not the limit | **Holds** | |
| Whisper mode, 60 to 200 m in town | **Holds only at the slow setting** | At the fast setting, which the file advises for parks, I get 33 to 105 m [sum] |
| 117 staves in a park on the fast setting | **Overstated** | Receipts and announcements were left out. With a receipt for each message about 90; with an announcement every half hour about 80 [sum]. It also assumes all can hear each other |
| One announcement is 167 bytes | **Too low in practice** | LXMF turns on changing keys, which adds 32 bytes, and the name comes on top [T, its source]. Count on 200 to 215, or more with stamps |

**The same sums with honest inputs** [sum; same method as `radio-sums.mjs`, 25 dB kept back, slow wide setting]

| Radio | Open field, both held at 1.5 m | Open field, both planted | Town |
|---|---|---|---|
| 158 mW, as the file assumed | 2.1 km | 1.4 km | 220 m to 1.3 km |
| **18 mW, as the T114 is approved** | **1.2 km** | **0.8 km** | **130 to 650 m** |
| Same, fast setting | 0.7 km | 0.5 km | 70 to 300 m |

(Holding the T114 is shown only to compare. Its approval does not cover it.)
**Words that are safe today:** *"From one planted staff to the next: a street or two in town, a few hundred metres in the open. We have not measured it yet."*

### The stick

| Claim | Verdict | Note |
|---|---|---|
| Play with plain wood; the core is never swung | **Holds** | The best advice in the four files. The recall record alone carries it. I opened two: about 13,000 bats with about 170 separations, and about 2 million straps with a 0.6 mm cord [T] |
| All printed stresses, energies and joint strengths | **Hold** | Re-run, and the bending re-worked with extra points along the stick: 14.4 against 14.4 MPa, 17.6 against 17.6. The four swing speeds are still guesses |
| A screw joint alone is too weak | **Holds as worded** | A tight joint is stronger than its bare screw, by an unknown amount. No reason to try it |
| The hole at the butt does not weaken the stick | **Holds for bending** | Nearly no bending there. In the middle it would leave 58% (checked). Splitting under a leash jerk was not looked at. My rough estimate leaves plenty of room; test it |
| **One hole makes a head and a leash exclude each other** | **Overstated** | It works only if the leash runs through the hole and nowhere else. **Nothing stops a child from swinging a stick with a head on and no leash.** That is a rule, not a lock |
| **Leash design** | **Wrong as written** | The cuff should "slide off when the hand opens and pulls". That is exactly what letting go is. Then the stick flies, cuff and all. Test 7 demands the opposite |
| 40 kg leash test is "about twice the hardest pull" | **Wrong comparison** | It compares with the pull while the hand holds on. A stick let go must be **stopped**. An adult's ordinary swing leaves 32 J: 320 N if stopped in 10 cm, 640 N in 5 cm. The test is 392 N. Test with a dropped weight |
| Heads slide 4 1/2 in over the butt | **Wrong** | The grip begins 3 in from the butt. Lapped tape brings it to about 1.06 to 1.09 in. The pipe's bore is about 1.05. Start the grip at 5 in, or shorten the head |
| Poplar is good for a child | **Overstated** | For the ball, yes. If a hard-swinging child hits the ground, the file's harsh case gives 68 of poplar's 70 MPa; a softer stop gives 36 [sum]. Ash gets nearly as near its limit. The rule against hitting the ground matters more than the wood |
| Shock is reason 1 for taking the core out | **True but incomplete** | Its own script prints that a **worn** core dropped 1 m on concrete feels about 330 g through 3 mm of rubber and 2,000 g bare. That is as bad as the ball, or worse. The result is not in the file. The honest difference is hundreds of knocks a day against a few |
| "A stick with the core inside is pulled both ways" at airports | **Overstated** | **Spare** batteries are cabin only. A device with its battery **inside** may go in a checked bag if fully off and protected; the cabin is preferred [T, FAA]. Apart is still easier. Bats: checked only [T] |
| Halfball rule: wood, 1 in, any length | **Holds, now first-hand** | Rules v3.0, page 3 [T]: the stick "can be a wooden dowel or broomstick up to 1" in diameter", any length. It says "can be", so horn and iron are not named either way. That is for the rule's authors |
| "Is the leash a rule or a custom?" | **Answered: a rule** | Same page: players must have a safety leash from stick to wrist. So the leash must be made right |
| "13 and up" on a child's stick would not settle the law | **Holds** | 16 CFR 1200.2 [T]. A full-length stick has a fair case as general sports gear; a 36 in one sold with pictures of children does not |
| Being hit by a bat was 25% of youth baseball injuries in emergency rooms | **Holds** | Page read [T]. Those were baseball bats, not broomsticks |
| Battery sensors exist on bats; "we choose not to" | **Holds, not re-checked** | The honest wording. Keep it |

### The network and the phone

| Claim | Verdict | Note |
|---|---|---|
| Licence: MIT words plus two conditions | **Holds** | Text read [T]. "The source is public, with two conditions" is fair |
| Voice part: no commercial use, schools included, no changed versions | **Holds** | The author's page says so [T] |
| From 1.6.2 unstamped traffic is dropped; the chip version is not ready | **Holds** | The patch was still open [r] |
| "A lost staff reveals nothing" | **Holds only for a T114 used as a plain radio** | False for the other two devices named |
| No source address, no location in an announcement | **Holds, and is easily misread** | See section 3 |
| "Announcements off" as a child's safeguard | **Wrong as protection** | See section 3 |
| A pocket messenger today, $75 to $110 each | **Holds, thinly** | Beta software, the approval trouble above, and nobody to write to until there are two. Say "a pair, $150 to $220, and a phone still in the bag" |
| V1 staff at $75 to $95 | **Overstated by omission** | One staff cannot talk. A pair is $150 to $190. And it is the GPS tracker |
| No fully people-controlled cell phone; closed modem | **Holds** | Not re-checked in depth |
| TIC in Mexico: 5,000 to 3,000 users, income halved | **Holds** | Article read [T]. It adds that the four **largest** communities were the ones that left |
| 2.5 GHz Tribal licences: deadlines in October 2026, money no excuse | **Holds** | FCC notice read [T] |
| PINE64 is making no more Linux devices | **Holds as "for now"** | The page says it depends on part prices after mid-2027 [T] |
| New US children's privacy rule "in force since 22 April 2026" | **Slightly wrong** | In force 23 June 2025. 22 April 2026 was the date to comply by [s] |

## 3. What the network tells, and to whom

The files are careful here but stop too soon.

- **Asking finds you.** In Reticulum's code, when somebody asks for a path to an address, the device that owns it answers at once with an announcement (`Transport.py`, `path_request`) [T]. It does not matter that automatic announcing is off. **Anyone on the network who has a child's address can ask "are you there?" at any hour.** The child is not told. I saw no setting to refuse; I did not search every option.
- **A passphrase only narrows who may ask.** Classmates, a former friend, or anyone who got the passphrase can still ask. Nobody has said how it is changed when a member leaves.
- **Distance leaks.** Path data carries a count of hops. One hop means "in this street".
- **Mail-checking is a heartbeat.** With its offline inbox on, the handheld checks about every thirty minutes over radio [T]. It is off to begin with.
- **The air itself.** Anyone with a cheap receiver can see that a radio sends, when, and how strongly. No cipher hides that.
- **The T1000-E tells most.** It has GPS. One button sends the place [T, maker's page]. Its software sends position every 15 minutes, more often when moving [r]. "Never a tracker" and "buy this" cannot both stand.
- **The phone beside it** knows more than all of these.

**A child pressed to be findable.** Once a grown-up learns that a device answers when asked, silence becomes a fault: "why didn't you answer?" A flat battery becomes an alarm, or a punishment. No setting mends that. The plain protection is `mesh.md`'s first rule: **no radio for a child.** Keep it, and give this reason with it.

## 4. Does taking the core out remove the danger?

It removes the worst one: a lump with a battery flying off a swing, or going thud in a child's hands. **Some of the rest moves.**

| Where it moves | What is left | What to do |
|---|---|---|
| Hip pocket, in a fall | A hard card or cell under a falling body, against bone. A bent or pierced cell can catch fire later | Hard case, not a soft pouch. Not worn while playing. Retire it after a hard fall |
| Hip pocket, sending | Inside the 20 cm the board's approval forbids | Do not send while worn, or use a device approved against the body |
| A planted stick | A 48 in stick puts a blunt end near a small child's face, and it can be tripped over or tipped. No file says this | A bright ball or flag on top; outside the field; a grown-up beside it |
| A mast in weather | Lightning and wires, well covered in `stick.md` | Keep that text whole |
| The grown-up with the core | Watches a screen, not the game | The umpire does not hold it |
| The bare stick | A 38 J swing, and a pitcher 13 strides away. A 3 m circle does not cover a stick that gets loose | The leash is the only guard. Mend it first |

## 5. What is missing

1. **One design.** Which staff, which board, planted or worn.
2. **The approval papers of each board**, before anyone buys: power, channels, distance. Two hours' work.
3. **Swing and leash tests by an adult.** No measured speed or injury count exists in these files.
4. **Who is hurt and who pays.** Nothing on insurance, waivers, first aid, or a school's leave to swing sticks.
5. **Gifts.** The stick file leaves this open. The product-safety law covers things made for a consumer's "personal use", and counts delivering them into commerce, not only selling (15 USC 2052) [r]. Giving away a number of sticks is probably inside it [mine]. Ask.
6. **Tracking labels.** A children's product must carry permanent marks saying who made it and when (15 USC 2063(a)(5)) [T]. Not in the table.
7. **Eye protection** as a rule, not a wish. Half a ball is small enough to matter.
8. **Unkind messages.** Encrypted words between children, no moderator, no record. Who does a child tell? What does the project do when told?
9. **What an end looks like.** How a key is wiped, a member removed, a passphrase changed, a cell disposed of.
10. **People who cannot swing, grip or see a small screen.** Not one line in four files.
11. **Shipping batteries by post,** and buying cells with real test papers.
12. **What the staff does that a phone in the pocket does not.** No file says it in one sentence.
13. **Does the taped grip count toward the inch?** Tape makes a 1 in dowel thicker than 1 in.

## 6. The three strongest objections, answered honestly

**1. "This game does not need a radio, and putting them side by side brings a radio's dangers to children."**
True. Halfball is whole without it. The radio brings approvals, batteries, privacy law and strangers, and gives the game nothing yet. *Answer:* treat them as **two projects that share a stick-shaped story.** The wooden stick can go ahead after the leash and head are mended and tested. The radio is an adults' trial. If two adults do not reach for it after a month, stop.

**2. "You cannot buy or lawfully build the thing you describe."**
Mostly true today for a held or worn staff on Reticulum in the US. I found no part that is on Reticulum's list, approved at 500 kHz, and approved close to the body. *Answer:* the planted trial looks possible, with a T114 on an approved channel, at 12 dBm or less, nobody within 20 cm. Whether other firmware keeps the approval is a question for a lab, before the first transmission if possible. Otherwise choose Meshtastic on a body-approved device, GPS off, and say plainly that it is not Reticulum. The T1000-E's grant is for 0 mm, at 1.19 W/kg against a limit of 1.6 [T, copy], and covers only the set-up tested.

**3. "Its safety is made of rules people must remember."**
True. Ring, leash, circle; take the head off; do not wear the core; do not announce; change the passphrase. Each is sensible. Together they will be forgotten by the second Saturday. *Answer:* build the few that matter so they cannot be forgotten. **Sell or give no head that fits the child's stick.** Make the leash part of the stick, not an extra. Keep every radio out of children's play altogether, so no setting has to be right. If those three hold, the rest are good habits and not the last guard.

A fourth, shorter: **"people-controlled" is a hope, not a fact.** Reticulum rests on one person, the radio chip is closed, and the approvals belong to the board makers. `phone.md` says so. The plan should too.

## 7. What I did not check

- The European tables, most phone prices, the Fairphone and Librem facts, MeshCore's faults, OCAP, and most `[S]` items.
- The FCC's own database. I read a private copy of the grants.
- Whether Sideband or Columba lets a user refuse to answer path requests.
- Any reach, strength or battery hour in the world. **All of it is still arithmetic.**

*Working files:* `(working folder)/chk/` (`sums.mjs` reprints my sums; the fetched pages stand beside it).
