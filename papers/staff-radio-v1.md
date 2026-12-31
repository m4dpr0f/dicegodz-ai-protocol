# Radio law, range, and an antenna in a stick

By Antenna Pitchoar, a machine helper of Tapper Mossworth, 2026-12-30. No lawyer, no radio engineer and no test lab has read this. Nothing here was measured by us: no radio was switched on.

**How to read it.** *Read* = I read the page or the rule text itself. *Summary* = I saw only a search summary, so check it before printing it. *Sum* = worked out in `radio-sums.mjs` beside this file (`node radio-sums.mjs` prints every sum again). *Guess* = mine.

## The short answer

1. **A half-wave antenna fits easily.** It is about 16 to 17 cm long and thin as a wire. It lies along the stick, near the top.
2. **The popular mesh settings do not fit the plain reading of the US rule.** At full power, a radio that stays on one channel must be at least 500 kHz wide. The old Meshtastic default is 250 kHz. This became a public row in autumn 2026, and Meshtastic changed its US default. Any Reticulum staff for the US must start at 500 kHz.
3. **You may build up to five for yourself.** You may not sell one, or a kit of one, without an equipment authorization. Giving them away is unclear, so treat it as selling.
4. **A promise we can keep:** *from one staff to the next, a few streets in town, a few hundred metres in woods, one to two kilometres over open ground or a beach.* Farther happens, mostly from hills. Never print "10 km".
5. **Hand-held and head-leaned needs an exposure check.** A cap on talking time (2% of any half hour) brings it well under the line where a full SAR test is asked for. A lab must agree.
6. **Keep the radio out of the stave children hit with.** Make it a head that comes off for Halfball.
7. **It is not a phone and not an emergency device.** Say so on the stick.

## 1. The law

### United States, 902 to 928 MHz

| Rule | What it says | Source |
|---|---|---|
| 47 CFR 15.247(a)(2) | Digital modulation: 6 dB bandwidth **at least 500 kHz** | Read: https://www.ecfr.gov/current/title-47/section-15.247 |
| 15.247(b)(3), (b)(4) | Up to 1 W into the antenna; less if the antenna has more than 6 dBi gain | same |
| 15.247(e) | No more than 8 dBm in any 3 kHz | same |
| 15.247(a)(1)(i) | Hopping radios: 50 channels or more if narrower than 250 kHz, else 25 or more; no more than 0.4 s on one channel in 20 s (or 10 s) | same |
| 15.247(f) | "Hybrid" radios that hop and use digital modulation: 0.4 s a channel, and the 8 dBm line | same |
| 15.249 | Any modulation, no smallest bandwidth, but only 50 mV/m at 3 m. *Sum:* 0.75 mW radiated | Read: https://www.ecfr.gov/current/title-47/section-15.249 |
| 15.203 | The antenna must be fixed on, or use an unusual connector. An ordinary antenna jack is prohibited | Read: https://www.ecfr.gov/current/title-47/section-15.203 |
| 15.204(c) | Only the antenna it was approved with, or the same type with equal or less gain | Read: https://www.law.cornell.edu/cfr/text/47/15.204 |
| 15.5 | It must cause no harmful interference, must accept any it gets, and must stop if told to | Read: https://www.ecfr.gov/current/title-47/section-15.5 |
| 15.103 | Lists digital devices let off the technical rules (test gear, appliances, cars and so on). **It gives a radio staff nothing** | Read: https://www.law.cornell.edu/cfr/text/47/15.103 |

**The bandwidth trouble.** Common LoRa mesh settings are 62.5, 125 or 250 kHz wide on one fixed channel. They do not hop, and they are not 500 kHz wide.
- Hackaday, 17 September 2026, set out the problem and said the FCC had made no public statement about it. Read: https://hackaday.com/2026/09/17/fcc-ism-rules-may-shatter-lora-mesh-communities/
- Meshtastic's own page on version 2.8 says the rule sets a 500 kHz minimum for full power, that Long Fast falls short, and that a new US radio now starts on Long Turbo (500 kHz). Read: https://meshtastic.org/blog/lets-talk-about-2-8/
- Some people in the MeshCore thread disagree that the rule applies. Read: https://github.com/meshcore-dev/MeshCore/issues/945
- The hybrid door is real. A Semtech note repeats FCC guidance that a hybrid radio need not be 500 kHz wide and has no smallest number of channels, but it must truly hop and leave each channel in 0.4 s. Read: https://www.dessy.ru/include/images/ware/pdf/a/AN1200.43_SX1272_LoRaWAN_FCC_Guidance_V1.0.pdf (a copy held by a parts seller, dated February 2018).
- *Sum:* a 200-character message at the slow settings takes 1.5 to 3.7 s, so a slow message could not stay inside 0.4 s without being cut into pieces that hop.

**Three ways that look lawful for a US staff** (my reading):
- **Wide:** 500 kHz, one channel, normal power. Simplest. Use this.
- **Hopping or hybrid:** narrow, but both ends must hop together. More software. I did not find that Reticulum's LoRa radio does this.
- **Whisper (15.249):** under a thousandth of a watt, any bandwidth. *Sum:* roughly 60 to 200 m in town. Enough for a lane, a yard or a classroom.

**Reticulum's own manual** shows its LoRa radio set to 125 kHz on one frequency as the example. The bandwidth is a setting, so change it for the US. Read: https://github.com/markqvist/Reticulum/blob/master/docs/source/interfaces.rst

**The band may change.** A company, NextNav, has asked the FCC to rearrange 902 to 928 MHz. It was undecided in an article of 2 October 2026. Read: https://broadbandbreakfast.com/dozens-of-groups-urge-top-trump-officials-to-oppose-nextnav-plan.md

### What one may build, give, or sell (US)

| Doing | Allowed? | Why |
|---|---|---|
| Build one to five for your own use, from loose parts | **Yes**, no authorization. You must still try to meet the power and bandwidth rules | 15.23, read: https://www.ecfr.gov/current/title-47/section-15.23 |
| Build one from a kit | **Not under 15.23.** It says "not constructed from a kit". A kit is any set of parts that makes a radio when put together by instructions, even if parts are missing | 15.3(p), read: https://www.ecfr.gov/current/title-47/section-15.3 |
| Publish the drawings and code | Yes, in my reading: a drawing is not a device | No ruling found |
| Give staves away | **Unclear. Treat as no.** "Marketing" is defined as sale, lease and the like, which a gift is not. But 15.23 covers *personal use* only, and the statute also forbids shipping or using devices that break the rules | 2.803, read: https://www.ecfr.gov/current/title-47/section-2.803 ; 47 USC 302a(b), read: https://www.law.cornell.edu/uscode/text/47/302a |
| Sell staves or radio kits | **No**, not before certification of the radio part | 2.803(b), 15.201(b) |
| Take conditional orders (crowdfunding) | Only with a prominent notice that delivery depends on approval; none delivered before it | 2.803(d)(2)(i) |
| Show one at a fair | Yes, with the FCC's set notice, or "Prototype. Not for Sale." if it is a prototype of an approved device | 2.803(d)(2)(iii); running it is a separate rule: 2.805, https://www.law.cornell.edu/cfr/text/47/2.805 |
| Sell online later | Marketplaces must show the FCC ID, from 1 March and 1 June 2027 | 2.803(c) |

**What a ready-approved module buys** (15.212, read: https://www.ecfr.gov/current/title-47/section-15.212). The radio part is already certified. The stick then needs a label ("Contains FCC ID: ...") and a check of its own electronics. It buys this **only if** you keep the module's own antenna type, power, settings and distance from the body. Loading other settings may step outside its approval (my reading; ask a lab).

**The catch for a staff.** At least one popular module, the RAK4630, was filed as meeting the exposure rule at *more than 20 cm* from people. Summary only: https://fcc.report/FCC-ID/2AF6BRAK4630/5016372.pdf . A maker who asked how to use it closer was told to ask a test lab. Read: https://forum.rakwireless.com/t/remove-20cm-restriction-from-rak4630-fcc-grant/11151 . A staff is held in the hand, so this limit bites. Its Australian and European papers exist too: https://docs.rakwireless.com/certification/product-compliance-certification/wisblock/rak4630-rak4631/ (read; I did not open the certificates).

### Exposure: is SAR testing needed?

SAR is the measure of radio energy taken up by the body.

- Something used within 20 cm of the body is a **portable device**. A staff is one. Read, 2.1093(b): https://www.ecfr.gov/current/title-47/section-2.1093
- Limits for the public: 1.6 W/kg over any 1 g (head and body), 4 W/kg over any 10 g (hands, wrists, feet, ankles, outer ears), averaged over up to 30 minutes. Read, 1.1310: https://www.ecfr.gov/current/title-47/section-1.1310
- **There is an exemption by power and distance.** At or under 1 mW average, nothing more is asked. Above that a formula applies. Read, 1.1307(b)(3): https://www.ecfr.gov/current/title-47/section-1.1307 ; formula and example table read in the FCC's guide KDB 447498 D04, a 2021 interim edition kept at https://bh.hallikainen.org/DonaldEveristLibrary/Papers/FCC%20OET%20RF%20Exposure%20Procedures%2011-29-21.pdf . The guide may since have been replaced; the formula is also in the rule.
- *Sum*, at 915 MHz (the script reproduces the FCC's own example row):

| Antenna to skin | Average power allowed with no SAR evaluation | Share of time a 22 dBm (158 mW) radio may talk |
|---|---|---|
| 5 mm | 8 mW | 5% |
| 10 mm | 23 mW | 14% |
| 20 mm | 63 mW | 40% |
| 50 mm | 242 mW | always |

**So:** build a wall of at least 5 mm round the antenna, 10 mm better, and have the firmware itself refuse to talk more than 2% of any half hour. That is 3 mW on average at 22 dBm, under half the limit. The averaging must be a built-in property of the device, not advice in a booklet (2.1093(d)(4)). Reticulum's radio setting already offers an airtime limit as a share of the clock (same manual), which is a start; a lab will want it locked. Relaying other people's messages counts. A phone paired by Bluetooth, or any second radio in the stick, must be added in. The exemption is only from the evaluation, never from the limit. **Ask a lab to put this in writing before any child is handed one.**

An FCC order of 17 November 2026 changes some words of 2.1093. The parts I read change what the section cites as its legal ground, are partly "delayed indefinitely", and say 1.1307(b) stays unchanged. I did not read all of it: https://www.federalregister.gov/documents/2026/11/17/2026-23385/modernizing-the-commissions-national-environmental-policy-act-rules

### Europe, 868 MHz

- 868.0 to 868.6 MHz: 25 mW e.r.p., on the air at most 1% of the time (36 s an hour). 868.7 to 869.2: 25 mW, 0.1%. **869.4 to 869.65: 500 mW, 10% (360 s an hour)**; mesh radios live there. "Polite" listening before talking can stand in place of the time limit. Read: ERC/DEC/(01)04, https://docdb.cept.org/download/2369 , and EN 300 220-2 V3.2.1 (2018), https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.02.01_60/en_30022002v030201p.pdf . The table came out of the PDF jumbled, and newer editions exist (a 2025 final draft, summary). Check the current one.
- 869.4 to 869.65 is only 250 kHz wide, so **the US 500 kHz setting is not lawful there**. A staff needs a setting for each region.
- Selling: a maker can declare conformity itself when harmonised standards are followed, and newer cybersecurity standards (EN 18031) may apply. Summary only.

### Australia (Brisbane)

Radiocommunications (Low Interference Potential Devices) Class Licence 2025, in force from 1 October 2025. I read its text: https://www.legislation.gov.au/F2025L01047/asmade/2025-09-05/text/original/word

- **915 to 928 MHz only.** The lower half of the US band is not allowed.
- **Digital modulation: 1 W EIRP, at most 25 mW in any 3 kHz** (table 8, item 6; clause 43). **It sets no smallest bandwidth.** *Sum:* a 250 kHz signal may use the full watt. So the 250 kHz settings look fine in Brisbane, where they do not in the US.
- Hopping: 1 W EIRP, at least 20 frequencies (item 1; clause 39). Anything else: 3 mW (table 1, item 20). 433.05 to 434.79 MHz: 25 mW.
- No protection from other users. An added outside antenna, other than the one supplied, may break the licence (notes 1 and 4).
- It needs no separate personal licence: it is a licence for a class of devices (summary; the ACMA's own page refused me).
- **Making and supplying** fall under the Radiocommunications Equipment (General) Rules 2021. I read the October 2025 text in part: https://www.legislation.gov.au/F2021L00661/2025-10-01/2025-10-01/text/original/epub/OEBPS/document_1/document_1.html . Even using or holding a device needs it to meet the standards (sections 10 and 11). Its list of exemptions has none for a home-made one-off. A November 2026 ACMA proposal speaks of an exemption for a "singular finished device" (summary; the file refused me). **Ask the ACMA before building there.**

### Amateur radio

A US amateur licence allows more power and freer bandwidth, but 97.113(a)(4) forbids "messages encoded for the purpose of obscuring their meaning", and (a)(2) forbids messages for pay. Read: https://www.ecfr.gov/current/title-47/section-97.113 . Reticulum seals its messages by design, so **the amateur road does not suit it**. It suits open demonstrations by a licensed person.

### What approval costs, roughly

These are sellers' and advisers' figures, not official ones. Get quotes.

| Way | Figure | Source |
|---|---|---|
| Ready-approved module inside, tests for the rest | $2,500 to $5,500; whole small product $3,000 to $10,000 | Read: https://markready.pages.dev/learn/fcc-certification-cost (no author named) |
| Ready-approved module and battery, whole product | "about three thousand to eight thousand dollars" | Read: John Teel, January 2026, https://predictabledesigns.com/certification-costs-what-it-really-takes/ |
| Our own LoRa radio design | $8,000 to $20,000, 6 to 12 weeks | MarkReady, same |
| SAR | exemption report $500 to $2,000; testing $3,000 to $30,000 | MarkReady, same |
| Custom radio and custom battery, worst case | "well over fifty thousand dollars" | Teel, same |

## 2. The physics (sums)

**Antenna.** At 868 MHz a half wave is 17.3 cm and a quarter 8.6 cm. At 915 it is 16.4 and 8.2 cm. Inside wood it must be cut 5 to 20% shorter (guess; tune it with an analyser). One antenna can be cut to serve both bands passably. It takes about a seventh of a 120 cm stick. **Use a half wave, not a quarter wave.** A quarter wave needs a metal body to push against, and in a staff that would be the player's hand, which changes all the time.

**Loss in empty air** at 915 MHz: 71.7 dB at 100 m, 91.7 at 1 km, 111.7 at 10 km.

**Link budget** at 22 dBm with plain antennas: 150 dB at the slow wide setting (SF11, 500 kHz), 140 dB at the fast one (SF7, 500 kHz). These agree with Meshtastic's table (150 and 140). Read: https://meshtastic.org/docs/overview/radio-settings . Empty air alone would allow hundreds of kilometres. **Air is not what stops us. The ground, trees, walls and bodies are.**

**Horizon** (4.12 times the sum of the square roots of the heights):

| From / to | Horizon |
|---|---|
| 1.0 m / 1.0 m | 8 km |
| 1.5 m / 1.5 m | 10 km |
| 2.5 m / 2.5 m | 13 km |
| on a 100 m hill / 1.5 m | 46 km |
| two 100 m hills | 82 km |

**Fresnel, the real limit.** Radio needs a fat, clear tube of air, not a thin line. At 1 km the tube is 9 m in radius half way, and about 5.4 m of it should be clear. Antennas at 1.5 m keep that only to about 75 m; at 2.5 m, to about 210 m. After that the ground eats the signal quickly.

**Range reckoned** with the slow wide setting, keeping back 25 dB for two bodies, fading and a poor antenna (guess):

| Place | Slow wide setting | Fast wide setting |
|---|---|---|
| Open flat field, 1.5 m each | 2.0 km | about 1.1 km |
| One raised overhead to 2.5 m | 2.6 km | |
| Both raised | 3.3 km | |
| Town | 215 m to 1.3 km | 120 to 600 m |
| Woods | about 470 m | |

(Fast in the field: 10 dB less is 1.8 times shorter where loss grows with the fourth power of distance.)

## 3. What people have measured

| Place | Result | Set-up | Source |
|---|---|---|---|
| Town, blocked | up to **1 km** | antennas at 1.5 m, 20 dBm, SF7 to SF12, 868 MHz | Read: https://arxiv.org/pdf/1909.08300 |
| Dense forest | up to **1 km** | same | same |
| Coast, clear view | over **4 km** | same, at SF12 | same |
| Town, dense | up to **200 m** | LoRa on the move | Summary (Ferreira and others, 2020): https://core.ac.uk/download/362231729.pdf |
| Forest | up to **250 m** | same | same |
| From vehicles | up to 2 km | same | same |
| Built-up area | about **100 m** | very cautious setting | Read: Bor and others, 2016, https://eprints.lancs.ac.uk/id/eprint/81674/13/lora_scalability_r338.pdf |
| Rural | 2.6 km | same | same |
| River mouth | at high tide, nodes 0.3 or 1 m up reached only about **650 m**; nodes 2 m up always did better | 14 dBm, other end at 4 to 6.8 m | Read: https://pmc.ncbi.nlm.nih.gov/articles/PMC7411957 |
| Over sea, hill to hill | 22.6 km, almost no loss; a blocked 28 km path failed at 868 MHz | ends 56 and 133 m above the sea | Read: https://pmc.ncbi.nlm.nih.gov/articles/PMC6163321 |
| New York, hand-held | answered from about 4 km | one lucky contact in a crowded mesh, perhaps through others | Read: https://spectrum.ieee.org/build-iot-apps-with-meshtastic |
| World record, ground | 354 km | one end on a 90 m tower | Read: https://meshtastic.org/docs/overview/range-tests/ |

"Up to" is the best seen, not what to expect. I found no controlled test of two people *holding* radios at 915 MHz. **We should make that test ourselves first.**

### Words we may print

> "One staff reaches the next across a few streets, a wood's edge, or an open beach. Hold it high. From a hill it goes much farther. Other staves can pass your words along."

Not: "10 km range", "works anywhere", "never fails", "stay safe with".

## 4. What a stick does to an antenna

| Thing | Effect | How sure |
|---|---|---|
| **Hand round the antenna** | Hand-held microphones near 915 MHz: about 11 dB below a dipole on average, about 35 dB below in the worst direction (through the person). An old patent says 5 to 20 dB for a covered phone antenna | Fits read in ECC Report 286, https://docdb.cept.org/download/1361 ; patent is summary. Not staves |
| **Body between the two** | Turn round, or raise the staff over the head | follows from the same report |
| **Wet wood** | A centimetre of soaked wood absorbs under 1 dB; the greater harm is going off tune | Sum on guessed wood values. Papers agree wood changes strongly with moisture (summary: https://bioresources.cnr.ncsu.edu/?p=6548 ). **Seal it and test it wet** |
| **Aluminium tube** | Kills it. An inch tube passes nothing below 8 GHz; an antenna loses 14 dB for every centimetre it sits inside | Sure: textbook |
| **Carbon fibre** | Treat it as metal. Measured 7,000 to 13,000 S/m in a weave, at VHF. *Sum:* 1 mm of unbroken sheet blocks 60 dB or more; real tubes vary | Conductivity read: Patil and Arnold, https://par.nsf.gov/servlets/purl/10340526 |
| **Meteor-iron band** | A shut metal ring near the antenna detunes it. Keep metal a hand's width (8 cm) away | guess, a rule of thumb |

Good housings: wood, bamboo, glass fibre, most plastics, real horn. The novel's three stuffs work together well here: seed-wood shaft, **horn (pale, no metal) over the antenna**, iron only at the foot.

**In use:**
- **Planted in the ground:** best everyday pose. The antenna is at the top, clear of hand and body, and stays still. If it were in the foot it would be lost: damp soil takes some 37 dB a metre (sum on guessed soil).
- **Raised overhead:** from 1.5 to 2.5 m gains 4.4 dB from height, about 1.3 times the range in the open, 1.7 times if both do it. It also clears the head. This gesture is honest physics, and a lovely one for the game.
- **Leaned on a bus stop:** 1 cm from a metal sheet the field falls about 8 dB, and the mismatch adds more. The far side is in shadow. A hand's width of air brings it back. Glass alone is fairly kind.
- **Carried level on the shoulder:** it radiates least off its ends and is crossed to an upright one. Expect a clear loss (not worked out).
- **Batting:** see below.
- **Lightning:** a raised or planted staff in a storm is a danger whatever is inside it. Say so on the card.

**Where to put it.** Radio, battery and antenna in a **head that comes off**: the antenna's middle at least 10 cm above where the top hand goes, a wall of 5 to 10 mm around it, foam behind it, nothing metal beside it. For Halfball the head is taken off and the stave is only a stave, no thicker than an inch, as the rule asks. That keeps a battery and glass out of a child's swing, and agrees with the older design in which "the core is the part you cannot wield" (`CORE_INTEGRATORS_v1.md`).

## 5. How long a message takes, and how many staves in a park

A 200-character message, with a light mesh wrapper (222 bytes) and with my reckoning of Reticulum's sealed form (about 419 bytes, two radio frames). LXMF, its message format, adds 111 bytes before sealing (read: https://github.com/markqvist/LXMF ); the rest is my own count, so the Reticulum helper should correct it.

| Setting | Raw speed | Light | Reticulum-sized |
|---|---|---|---|
| **A** SF11, 500 kHz, slow and far | 1.3 kbit/s | 1.5 s | 2.8 s |
| **B** SF7, 500 kHz, fast and nearer | 21.9 kbit/s | 0.09 s | 0.17 s |
| SF11, 250 kHz (old default; not US) | 1.1 kbit/s | 1.9 s | 3.7 s |

**Staves on one channel, all in hearing of each other.** Assumed: each sends six such messages an hour; the air is kept to 10% busy, so about 82 in 100 get through the first time if they talk at random. "Sent 3 times" means two others pass it on.

| | Sent once | Sent 3 times | Sent 6 times |
|---|---|---|---|
| **A**, Reticulum-sized | 21 staves | 7 | 3 |
| **B**, Reticulum-sized | 351 | 117 | 58 |

Real radios listen first and do somewhat better. Position beacons and greetings do worse than nothing: they eat the air. Real meshes agree: Meshtastic advises leaving its slow default above 60 nodes (read: https://meshtastic.org/blog/why-your-mesh-should-switch-from-longfast/ ), and Bor's model found 64 nodes, sending 20 bytes every 17 minutes, on ordinary settings.

**So:** use B in a park or a school and A on a hill. No live scores to everyone, no constant beacons, relays few and chosen.

**Voice?** Not on A: 1.3 kbit/s is less than most speech codes need. On B one talk could just fit, and would fill much of the channel for everyone. Say "letters, not calls".

## 6. Cellular, 911, and why this must never be sold for emergencies

- The 911 duty is on **phone carriers**: they must pass on every wireless 911 call, whether or not the caller has a plan. Read, 47 CFR 9.10(b): https://www.ecfr.gov/current/title-47/section-9.10
- A mesh staff has no carrier, no 911 centre at the far end, no operator, no known place, and no promise that anyone is in reach. A dropped message looks just like a quiet friend.
- **An old phone with no plan is a better emergency tool than our staff.** The 911 rule covers its calls, if it is charged, in coverage, and new enough for the networks still running.
- Meshtastic says of itself that its devices "should be considered experimental" and are untested by UL or the FCC. Read: https://meshtastic.org/docs/legal/
- A staff with a real cellular radio is another product. US carriers commonly ask for PTCRB approval as well as the FCC's. Published figures run from almost nothing with an approved module to hundreds of thousands (summary: https://www.emnify.com/blog/ptcrb ). **The people's phone we can afford is a staff beside a phone, not a staff that is one.** The phrase "cell phone" should not be used for it.

**Words for the stick and the box:**

> "This is not a phone. It cannot call 911 or any help line. Messages may be late or lost. In danger, use a phone and tell a grown-up."

No red button. No "SOS". No feature that lets a guardian believe a silent child is a safe one.

## 7. What to do first

1. **Range walk**, two grown-ups, two bought boards whose papers cover the region, 500 kHz, settings A and B: a street, a park, woods, a shore. Held, planted, raised, leaned. Write down what got through out of 50 at each stop. It replaces most of the guesses above.
2. **Antenna in a dowel**: half wave, dry then soaked, bare then with a hand at 0, 5 and 10 cm. A small antenna analyser is enough.
3. **One paid hour with a test lab**, with three questions: may our 2% cap count for exposure; does an approved module keep its approval in this head at 500 kHz; is giving twenty to a school "marketing"?
4. For Halfball, consider **whisper mode** (15.249, 0.75 mW radiated): it reaches across a lane, sits under the 1 mW line where no exposure evaluation is asked, and has no bandwidth quarrel. It still needs certification before sale.

**For the game (opt-in, and only if wanted):** true and simple rules are short reach between staves; farther when raised or on a height; woods and walls shorten it; open water carries it only if you stand tall; every relay costs air, so a crowded field goes quiet. No chance is needed. These are choices, not strength.

## 8. What I could not find, or did not settle

- Any FCC statement on LoRa meshes at 125 or 250 kHz, or on giving home-made radios away.
- The certificate conditions of any module, read first-hand; most importantly whether it covers 500 kHz at the power we want, close to a body.
- Whether Reticulum's radio firmware can hop. (Its manual shows no such setting where I looked.)
- A controlled range test between two held radios at 915 MHz.
- Measured figures for wet dowel or horn at 900 MHz.
- Australia: whether a home-made one-off may lawfully be used. The ACMA's pages refused me.
- Europe: the current edition of EN 300 220-2, and the rule for home builders and kits.
- Canada, New Zealand, Hawaii's own terrain and other places: not looked at.
- A SAR price from a lab for this kind of device.
