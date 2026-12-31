# The stick itself

*Added for this public copy: do not build from this page. Its leash and its heads are wrong as drawn. See the check of the hand papers, https://auth.timeknot.com/papers/staff-check-hand/*

By Ferrule Blazegully, a machine helper of Tapper Mossworth, 30 December 2026. **Nobody has built, swung or tested anything here.** No lawyer, engineer or carpenter has read it. The sums are in `stick-sums.mjs`, beside this file (`node stick-sums.mjs`).

**How each fact is marked.** [R] a reading tool opened the page and reported it. [S] seen only in a search summary; the page was not opened or refused. [M] from memory, unchecked. [Sum] from the script. [Guess] mine. [File] from files already in hand.

## The answer in short

1. **Play with one plain piece of wood. Nothing in it, nothing on it but a grip and a wrist leash.** The Halfball rule already says so: a wooden dowel or broomstick no wider than 1 inch, any length ([R] https://en.wikipedia.org/wiki/Half-rubber, quoting World Halfball League rules v2.1 of 2020; v3.0 was not found on disk).
2. **"The core is the part you cannot wield" gives the right design, for different reasons than the paper gave.** The paper meant the wallet and the map, not engineering. Section 3 has what is true and what is overstated.
3. **"Modular" should mean heads that fit a whole stick, not a stick in pieces.** A screw joint alone carries about 16 N m; an ordinary adult hit on a half ball bends the middle by about 28 N m [Sum].
4. **One hole does two jobs.** The leash goes through it for play. The pin for every head goes through the same hole. A head can only go on when the leash is off, so a stick with a head on has no leash and nobody may swing it.
5. **V0 costs about $14 to $24** and is good for walking, reaching, carrying a bundle, measuring a lane and playing Halfball.

## 1. What the stick is now

| | Length | Thickness | Source |
|---|---|---|---|
| World Halfball League | any | no wider than 1 in, wooden dowel or broomstick | [R] Wikipedia, above |
| Halfball deck site | | "a broomstick, no thicker than an inch, with a leash to your wrist"; underhand pitches | [File] whbl-deck/public/index.html line 273 |
| Half-rubber | 48 in of broom or mop handle | | [File] half-rubber.txt; [R] Wikipedia |
| "Some halfball experts" | 41 in | 1 1/4 in | [R] Wikipedia |
| A stickball league | 43 in at most | 1 3/8 in at most; wood only; no nails or fillers | [R] https://thestickballleague.com/rules/ |
| Photographs | about broom length | plain dowel, taped grip, hole near the end | [File] staves-1.jpg and staves-3.jpg, looked at. |

Two ideas worth borrowing from that stickball league: a **ring** the bat must pass through, and tape on **one end only, 12 inches at most, and the batter must hold the taped part**.

*The Warm Ledger* binds wood, horn and iron. **Keep that in the story and the game.** A real iron band at the far end is probably outside the rule, and a 100 g band that comes loose in an adult's ordinary swing carries about 31 J [Sum]. On a real stick, show the three stuffs as three colours of thread or tape in the grip.

**Mass of a 1 inch stick [Sum]**

| Wood | 36 in | 42 in | 48 in |
|---|---|---|---|
| Poplar | 0.20 kg (7 oz) | 0.23 kg (8 oz) | 0.26 kg (9 oz) |
| Ash | 0.28 kg (10 oz) | 0.32 kg (11 oz) | 0.37 kg (13 oz) |
| Hickory | 0.33 kg (12 oz) | 0.39 kg (14 oz) | 0.44 kg (16 oz) |

## 2. The swing, in sums

**Weak point: no measured swing speed for a broomstick was found.** One second-hand page says players of 10 to 12 swing a 10 oz bat at about 60 mph and a 20 oz bat at 40 mph ([S] a livestrong.com article, now gone; it credits a study I could not find). I used four guessed far-end speeds.

Stick: 42 in ash. Turning point: 15 cm behind the hands. Pull at the far end = v² / R, R = 1.22 m.

| Swing (guessed) | Far-end speed | Energy in stick | Pull on hands | Far end | Middle | Butt |
|---|---|---|---|---|---|---|
| Child, easy | 12 m/s (27 mph) | 9 J | 22 N | 12 g | 7 g | 1 g |
| Child, hard | 18 m/s (40 mph) | 20 J | 49 N | 27 g | 15 g | 3 g |
| Adult, ordinary | 25 m/s (56 mph) | 38 J | 94 N | 52 g | 29 g | 6 g |
| Adult, hard | 35 m/s (78 mph) | 75 J | 183 N | 103 g | 58 g | 13 g |

**Then it hits the half ball** (29 g, 5 ms touch, struck 6 in from the end). These peaks last thousandths of a second.

| Swing | Butt | Middle | Far end | Most bending at the middle | Stress, against ash's 103 MPa |
|---|---|---|---|---|---|
| Child, hard | 177 g | 142 g | 451 g | 23 N m | 14 MPa |
| Adult, ordinary | 216 g | 173 g | 551 g | 28 N m | 18 MPa |
| Adult, hard | 271 g | 217 g | 693 g | 36 N m | 22 MPa |

**If the end hits the ground, a post or another stick** (stopped dead in 2 ms, which is a harsh guess): thousands of g everywhere, and stress near or past what ash can bear, even for a hard-swinging child (99 of 103 MPa).

What follows from this:
- Clear, straight-grained wood has room to spare for the ball. Poplar at 70 MPa has about three times what a hard adult hit needs.
- **What breaks sticks is the ground, posts and other sticks.** No blocking, no fencing, no beating the ground. A stick that has hit something hard is checked before the next pitch.
- **A light stick is not a harmless one.** Being hit by a bat was 25% of youth baseball injuries treated in emergency rooms, second to the ball at 46% ([R] https://nationwidechildrens.org/newsroom/news-releases/2009/05/national-study-finds-youth-baseball-related-injuries-down-25-percent). That was heavier bats, but the danger is the same: somebody standing in the arc.

## 3. Testing the idea: must the core come out?

### What is wrong with saying it cannot be done
- It can. Sensors with a battery are sold to clip onto, or sit inside, the knob of a baseball bat ([S] https://www.justbats.com/product/blast-motion-baseball-swing-analyzer/34452 ; https://maruccisports.com/smart-bat-technology). My sums agree: the butt feels only 1 to 13 g in the swing.
- One maker is said to claim its housing survives 10,000 g ([S] https://diamondkinetics.com/technology ; when the page was opened the reader did not find that claim, so treat it as unproven).
- **So the honest sentence is: "we choose not to", not "it cannot be".**

### Why it should come out anyway
1. **Shock.** The transport test for lithium cells is a 150 g pulse of 6 ms, 18 times ([S] https://www.tuvsud.com/-/jssmedia/regions/us/pdf-files/infographics/tuvsud-un-dot-38-3-tests-infographic.pdf ; https://digitallibrary.un.org/record/711207/files/ST_SG_AC-10_C-3_2010_81-EN.pdf). A hit ball gives 140 to 690 g, shorter but hundreds of times a day. Passing the transport test says nothing about that. I found no study of cells under small repeated blows. One 2026 thesis found that a dented pouch cell can become less safe long after the dent ([S] https://openresearch.surrey.ac.uk/esploro/outputs/doctoral/Thermal-runaway-of-lithium-ion-batteries-under/991133695402346).
2. **Things come off swung handles.** This is the best-proven reason; see section 4.
3. **The stick is the part that breaks.** A plain stick costs $5 to $10. A radio costs $40 or more.
4. **Aeroplanes.** Bats go in checked bags only ([R] https://tsa.gov/travel/security-screening/whatcanibring/sporting-and-camping). Spare lithium batteries and power banks go in the cabin only ([S] https://www.faa.gov/hazmat/packsafe/lithium-batteries). **A stick with the core inside is pulled both ways. Apart, each goes where it is allowed.**
5. **Radio.** A radio wants to be high and still. Over flat ground the horizon is about 4.1 km from 1 m up and 5.8 km from 2 m [Sum]. A planted stick is a good mast; a swinging one is a bad one.
6. **The law on children's goods** stays simple if the stick is only wood.
7. **A child's own movements.** A radio in every child's stick is a tracker in every child's hand. A core held by a grown-up is not.
8. **Fair play and trust.** A plain stick can be checked by eye in ten seconds.

**Verdict: right, and it should be a hard rule.** In play the core is not on the batter either. It is planted, on the bench, or with the umpire or guardian. On a walk it is worn on the hip in a zipped pocket. **Never on a cord round a child's neck.**

**What is lost:** swing speed and hit counts from the stick. If wanted later, an adult can clip a bought sensor on for practice, never in a children's game, or film the swing from the side.

## 4. Joints, and their record

| What came apart | Record |
|---|---|
| Two-piece softball bat (2013) | About 13,000 sold, about 170 barrel-from-handle separations, one shin struck. [R] http://recalls.justia.com/outdoor-recreation-and-sports/baseball-softball-accessories/13-183/ |
| Golf swing trainer with a ball on the end (2018) | About 6,100 sold; 36 reports of the ball coming off, no injuries. [S] https://www.cpsc.gov/Recalls/2018/Jimmy-Hack-Golf-Recalls-Golf-Swing-Trainers-Due-to-Injury-Hazard |
| Noisemaker in a child's plastic bat (1994) | About 172,000 recalled; end cap and noisemaker could fly out. [S] https://www.cpsc.gov/Recalls/1994/172000-childrens-thunderbat-noisemaker-plastic-bats-recalled |
| **Electronic game with a swung bat (2001)** | About 140,000 recalled; the bat could separate in the swing. [S] https://www.cpsc.gov/Recalls/2001/CPSC-Radica-USA-Ltd-Recall-Baseball-Video-Games-to-Replace-Bats |
| Rubber grips on aluminium bats (1976) | Perished grips could let the whole bat fly. [R] http://recalls.justia.com/outdoor-recreation-and-sports/sports-equipment-and-accessories/76-024/ |
| **Wrist cord on a game controller (2006)** | About 2 million U.S. straps replaced. A 0.6 mm cord broke when players swung and let go; the new one was 1.0 mm. [R] http://recalls.justia.com/infants-and-children/games/07-061/ |

**So the grip and the leash are safety parts, not trimmings.** Both have been recalled on their own.

**How strong is a joint? [Sum]**

| | Bending it can carry |
|---|---|
| Plain 1 in ash / poplar | 166 / 113 N m |
| 3/8-10 steel cue screw, alone | 16 N m |
| 3/4 in threaded broom end, cut in ash | 28 N m |
| 7/8 in ash inside a 1 in aluminium sleeve | 111 N m |
| *Needed: adult ordinary / hard hit* | *28 / 36 N m* |

The screw figure is for the screw alone; tight, flat faces help until they work loose.

- **Threaded broom ends:** buyers report the metal tip twisting, breaking at the join or pulling off ([S] Lowe's and Tractor Supply reviews). Good for a broom, not a bat.
- **Pool-cue joints:** common pins are 3/8-10 and 5/16-14 ([S] https://www.pooldawg.com/article/what-s-my-joint-size/). A cue is pushed along its length. A bat is bent.
- **Two-piece martial-arts staffs:** one seller of a screwed graphite staff says it is for demonstration, not high impact ([S] https://www.karatemart.com/two-piece-graphite-bo-staff).
- **Hiking-pole locks:** users report twist locks slipping ([S] https://backpackinglight.com/forums/topic/trekking-pole-tests-posted-at-aaco/). Fine for a mast, never for a swing.
- **Tent-pole joints with elastic cord: never.** Pulled apart, they are two sticks joined by a cord. That is the shape of nunchaku, which at least one state treats as a dangerous weapon at school ([R] https://ospi.k12.wa.us/student-success/health-safety/school-safety-center/weapons-and-schools).
- **Bayonet (push and turn):** no record found. It gives no sign when half shut, so I would not use it.

## 5. What to make it from

| Stuff | Bending strength [R]* | For | Against |
|---|---|---|---|
| **Ash** | 87 to 103 MPa | The usual bat wood; light for its strength | A 1 in ash dowel is a special order |
| **Hickory** | 125 to 139 MPa | Strongest and toughest | Heaviest; tiring for children |
| **Poplar** | 70 MPa | In every hardware shop; light; good for a child | Dents and wears soonest |
| Pine ("raw wood") | 59 to 100 MPa | Cheapest | Knots; choose hard or leave it |
| Bamboo | not found | Light, fast-growing | Splits lengthwise. Kendo guides warn of splinters in hands and eyes [S] https://en.wikipedia.org/wiki/Shinai |
| Laminated wood | not found | Straight, even | Only as good as its glue; try for V2 |
| Fibreglass | not looked up | Does not conduct when dry; lets radio through | Sharp fibres when broken; not "wood" |
| Aluminium | tube sum above | Good V2 sleeve | Conducts; dents; not "wood" |
| **Carbon fibre** | not looked up | Light, stiff | **No.** Conducts: anglers have died touching power lines ([S] https://link.springer.com/10.1186/s41935-023-00379-6). Said to break all at once. Blocks radio |

*https://www.engineeringtoolbox.com/timber-mechanical-properties-d_1789.html, 12% moisture.

**The grain matters more than the kind of wood.** Major League Baseball allows bats a grain slope of 3 degrees at most. With two other changes, broken-in-pieces bats fell by about half to two thirds ([S] https://www.usda.gov/node/15039 ; https://mdpi.com/2076-3417/9/18/3733). Three degrees is **5/8 inch of wander in 12 inches** [Sum]. Turn over every dowel in the rack and buy the straightest.

## 6. The design

### Drawing in words (adult stick; child's in brackets)

```
 BUTT                                                         FAR END
 |o|--|=====grip=====|----6"----6"----6"----6"----6"--------------|
 0 1.5 3            15                                     48" [36"]
```

- One piece of straight-grained wood, 1.00 in across **at most**. Shop dowels vary: measure.
- Length: **48 in left whole** walks and plays. Cut to 42 in for a quicker swing. About 36 in for a child under roughly 4 1/2 ft [Guess: let the child choose what they can stop easily].
- Both ends rounded to about 1/8 in. No metal, no cap, no paint.
- **One hole, 1/4 in, centre 1 1/2 in from the butt**, edges rounded and sanded inside. Bending is almost nothing there. The same hole in the middle would cost over 40% of the strength [Sum]. **No second hole, no notches, no carving below the grip.**
- **Grip:** tennis overgrip from 3 in to 15 in, wound tight, the end taped.
- **Leash:** 1/8 in cord, doubled, through the hole; 8 in from hole to cuff; cuff of flat webbing 1 in wide, loose enough to slide off when the hand opens and pulls. A thin cord round a wrist is a cutting cord.
- Pencil or burned marks every 6 in up the side: the stick is a ruler for chalking the lane.
- Finish: sand to 220, one coat of plain oil, dried. **Hang oily rags outside to dry; they can heat and burn [M].**

### Heads: never in play
A head is a 6 in length of 1 in PVC pipe (inside about 1.05 in [M]; shim with tape). It slides 4 1/2 in over the **butt**. A 1/4 in pin goes through the pipe and the leash hole. The far end stays bare always.

| Old form | What it is | Head | Swung? |
|---|---|---|---|
| **Racket** (sports) | The bare stick with its leash | none | **Yes, the only one** |
| **Staff** (walking, carrying) | Walk; reach; carry a bundle on a looped cord. 2 kg for a child, 5 kg for an adult [Guess] | Rubber foot | No |
| **Quill** (games) | Chalk the line, the thirteen strides and the four marks | Chalk holder | No |
| **Trowel** (gardening) | Make seed holes to a marked depth; draw a drill in loose soil. Blunt | Hardwood dibber | No |
| **Baton** (music) | Beat time on a log or mat, tap rhythms, march | none, or rubber foot | No: tapped |
| **Antenna** (telecom) | Mast. The core hangs in a pouch at the top of a **planted** stick | Pouch and cord | No |

Honest note: a $5 trowel digs better than this. The heads are worth having when you are carrying one stick anyway.

**About the name Baton.** School rules list "billy clubs" as weapons. I would write "Baton (music)" everywhere, or choose another word.

### Three checks before every pitch: "Ring, leash, circle"
1. **Ring.** A slice of 1 in pipe passes from the far end to the grip. A cap, a band or a radio out there will not pass. (A head on the butt is caught by check 2, because it fills the leash hole. The rubber foot is not: look, and take it off.)
2. **Leash** on the wrist, cord whole.
3. **Circle.** Nobody within 10 ft (3 m) of the batter. Stick plus arm is about 6 ft; the rest is for a step and a mistake [Guess]. Anybody catching behind wears a mask and stands outside the arc.

I would also have children wear eye protection: half a ball can enter an eye socket more easily than a whole one [Guess].

## 7. The three versions

### V0: this weekend, no electronics

| Part | Price seen, 30 Dec 2026 [S] |
|---|---|
| 1 in x 48 in dowel | $5.14 Home Depot "raw wood"; $9.99 Ace "hardwood" |
| Tennis overgrip, 3-pack (does two or three sticks) | $4.46 to $9.99 |
| 1/8 in cord, 50 ft (does many) | $3.99 to $6.42 |
| Bit of 1 in webbing, sandpaper, oil | $0 to $5 [Guess]: often in the house |
| **Stick, grip, leash** | **about $14 to $24 if you pick the cheaper ones** |
| Rubber foot, 1 in, 2-pack | $8.59: later, or shared between two sticks |

All the dearest choices at once come to about $31, so not every basket is under $25. No tax, no ball. The shop pages refused my reader; prices are from search summaries.

**Tools:** saw, drill, 1/4 in bit, sandpaper, tape measure, a kitchen or luggage scale.
**Steps:** choose the straightest dowel; cut; round the ends; drill the butt, with scrap wood behind it; sand; oil and dry; wind the grip; tie the leash; do the tests in section 8. An adult does the saw, the drill and the tests. A child can choose, sand, wind and mark. That is how the book has it: before you may play, you make the stick.

### V1: with a worn core, about $75 to $95
- V0, plus rubber foot and chalk holder (about $12) and a zipped hip pouch (about $10) [Guess].
- **A finished, closed radio, bought, not built:** for example a card tracker of 85 x 55 x 6.5 mm, 32 g, 700 mAh, IP65, CE and FCC ([R] https://wiki.seeedstudio.com/t1000_e_intro/), $39.90 to $48.92 [S]. It runs the mesh named in the January paper. **I did not check whether it can run Reticulum; that is the radio study's question, and its own draft (mesh.md) names a different board.** An open board needs a closed, padded case before it goes in a pocket.
- Its page gives no drop rating, and charging only between 0 and 45 °C.
- An adult owns it, charges it and carries it. In play it is planted or on the bench.
- **Planted mast:** stick in a bucket of sand, pouch tied at the top, cord to two pegs, far from the lane.

### V2: later, and only if V1 is used
- Ash or hickory made to order, or laminated wood, in three lengths.
- Better heads, made by a workshop; drawings published so anyone can make them.
- **A two-piece travel stick is a walking staff until it proves itself.** Best guess: 7/8 in ash in a 1 in aluminium sleeve, pinned. Gate: carry 51 kg at the middle of a 36 in span (about 115 N m, three times the hard hit), pull 100 kgf, survive 10,000 machine-made hits with no movement. **It may still be against the Halfball rule, which says wood.**
- A core of our own only through a maker with certified cells and a test laboratory. Ask for cells to UL 62133-2, the pack to UL 2054, and the UN 38.3 summary. CPSC lists the first two as voluntary standards ([S] https://www.cpsc.gov/Regulations-Laws--Standards/Voluntary-Standards/Batteries-Fire-High-Energy-Density).

## 8. Tests before a child touches it

An adult does these. The limits are mine, set from the sums, except where a source is named. **Any failure: that stick is not used. One failure in ten: stop and look at the whole batch.**

| # | Test | Pass |
|---|---|---|
| 1 | Look along it | Grain wanders 5/8 in or less in 12 in; no crack; no knot in the middle half |
| 2 | Ring of 1.00 in | Passes from far end to grip |
| 3 | **Bend.** Supports 36 in apart, near the floor; hang 25 kg (55 lb) at the middle for 1 minute. Turn a quarter; four times. Eye protection | No sound. Sag 20 mm (3/4 in) or less. Springs back to within 1 mm. *A sound ash stick should sag about 16 mm, poplar 18.* For a 36 in stick: supports 30 in, sag 12 mm or less |
| 4 | **Leash.** Hang 40 kg from the cuff, 1 minute, three times | No slip, no tear, hole unmarked. *About twice the hardest pull in the table* |
| 5 | **Stocking.** Rub an old nylon stocking both ways | No snag anywhere |
| 6 | **Swing.** An adult, alone, 100 full swings, 50 with a ball; then tests 1, 2, 4 and 5 again | All pass; grip has not crept 3 mm |
| 7 | **Let go.** An adult, into a net or an empty field, lets go on purpose 20 times | Stick never leaves the cuff; note where it swings back to |
| 8 | **Drop** from 1 m, on each end, four times, on concrete | No split longer than 5 mm |
| 9 | **Heads.** Pull 15 lb for 10 seconds, along and across; twist 4 inch-pounds each way | Nothing loosens. *Forces from the federal toy abuse tests: [R] https://www.law.cornell.edu/cfr/text/16/1500.53* |
| 10 | **Core (one sample, V1).** In its pouch, 6 drops from 1.5 m on concrete; then left outdoors on stone for a day, nobody near | Works; not hot, swollen, cracked or smelling. Do not carry that sample again |

Test 9's rule is written for toys for ages 3 to 8, and its own drop is 3 ft, four times, onto tile over concrete. I could not confirm the drop heights in the battery and electronics standards.

**Every play day:** tests 1, 2 and 5, and a hard tug on the leash. **Retire** a stick with any crack, or one that hit something hard and now sounds dull when tapped. Saw it into garden stakes, so nobody plays with it again.

## 9. Storms, power lines, batteries

- **Thunder:** everyone goes indoors, and stays 30 minutes after the last clap ([S] https://www.weather.gov/shv/awarenessweek_severe_lightning). Wood is no protection. Metal does not draw lightning; **height, shape and standing alone do** ([R] https://www.weather.gov/safety/lightning-myths). So a planted mast is the worst thing to be near. Leave it standing and walk away.
- **Power lines:** never raise or plant a mast near one. The usual rule for tools and ladders is 10 ft at least ([S] https://www.dominionenergy.com/es/Safety/Electric-Safety). For long fishing poles it is 30 m sideways ([S] https://www.nationalgrid.co.uk/downloads/670400/angling-safely-26575-digital.pdf). **Use 30 m for a mast.** Damp wood can carry current. No wire up the stick.
- **Batteries in the air:** 100 Wh or less is allowed; spares and power banks in the cabin with ends covered [S, FAA page above]. The 700 mAh card is about 2.6 Wh at 3.7 V.
- **At home:** an adult charges it, on a hard surface, never on a bed. A dropped, wet or swollen core is not charged again.

## 10. The law in the US, as far as I could read it

Not legal advice. **Ask a product-safety lawyer before the first sale or the first giveaway of any number.**

- **Making one with your own child is not selling a product.** Publishing drawings is the lightest path, and it suits an open design [Guess].
- **A children's product** is one meant mainly for 12 and under. Sporting goods meant mainly for over-12s are general use, even if some children use them. They become children's products if they are **sized for young children, decorated childishly or marketed to them** ([R] https://www.law.cornell.edu/cfr/text/16/1200.2).
- **"Ages 13 and up" on the label does not settle it.** The rule weighs four things together: the maker's statement, the marketing, what people commonly think, and CPSC's age guide. The league's own photographs show children playing. **A 36 in stick sold with those pictures is a children's product, whatever its label says** (my reading).

| | Children's product (12 and under) | General sports gear (13 and up, truly) |
|---|---|---|
| Lead limit, 100 ppm | Yes. Plain untreated wood is listed as not exceeding it ([R] https://www.law.cornell.edu/cfr/text/16/1500.91); paint, grip and webbing are not covered by that | No |
| Certificate and outside testing | Yes. Some relief for registered makers of 7,500 or fewer of a product, with an income cap ([S] https://www.cpsc.gov/smallbatch) | Not these |
| Toy standard ASTM F963 | Leaves out sporting goods, but **covers their toy versions**, and says the line is fine ([S] https://store.astm.org/f0963-23.html) | No |
| Duty not to sell something dangerous, and to report hazards | Yes | Yes [M] |

**Adding a radio or battery makes all of this harder.** One more reason the stick is only wood.

**Carrying it**
- **Schools:** ask first, in writing. One state's list of "other weapons" is anything used as one, with pipes, billy clubs and nunchaku as examples (page above). Georgia names bats as weapons but excepts sports gear held by competitors for real athletic use ([S] https://law.justia.com/codes/georgia/title-16/chapter-11/article-4/part-3/section-16-11-127-1). Bring sticks as a class set, in one bag, held by a teacher.
- **Aeroplanes:** as a bat, checked only. A blunt walking stick may go in the cabin; the officer decides ([R] https://tsa.gov/travel/security-screening/whatcanibring/items/walking-sticks). **Check it.** Do not tell an officer it is something it is not.
- **Courts:** leave it at home. One Oregon court lists walking sticks beside baseball bats as "potential impact weapons" and says prohibited items are destroyed ([R] https://www.courts.oregon.gov/courts/clackamas/go/pages/security.aspx). A person who needs a cane should call first.

## 11. What it must never be

- **A weapon, or sold as one.** No "self-defence", no "tactical", no striking drills on people, no police-baton shape or hold.
- **Swung at, near or against a person, an animal or another stick.** Pointing it at someone ends that person's turn.
- **Loaded:** no weights, metal ends, spikes, blades, hollows or things hidden inside.
- **Electric:** no shock, no laser, no bright light at the far end, no battery inside.
- **Two sticks on a cord.**
- **A tracker on a child.**
- **A lie about a people's staff.** The studio's notes name Akan spokespersons' staffs and others. They belong to those peoples. This is a broomstick with good manners; it should not wear their finials or claim their authority.

## 12. For the game (point 3 of the request)

- In Pixie Parable the same law can be seen: **a champion plants the staff to speak, and lifts the core off before swinging.** One small moving picture shows the whole idea.
- The bundle on a stick is strong enough in life: 5 kg on 60 cm uses about a sixth of what ash can bear [Sum]. The level 1 carrier's satchel needs no excuse.
- Three stuffs, seven combinations: free for the game's art, never strength.
- What the game cannot prove: that a real stick, leash or radio is safe. Only section 8 does that.

## 13. What I could not find

- The full text of Halfball rules v3.0. The 1 inch rule comes from the deck site and from v2.1 as quoted.
- Any measured swing speed, or any injury count, for broomstick games.
- Any test of lithium cells under small repeated blows.
- The pages of CPSC, FAA, Home Depot, Ace and others: they refused my reader. Those facts are marked [S].
- Prices for 1 in ash or hickory dowels. One maker asks you to call.
- Whether giving sticks away free counts as "selling" under the children's rules.
- How the leash behaves when a child lets go. It keeps the stick from flying, but may bring it back at the batter. **Test 7 is the most important unknown here.**

One search summary reported that a page on half-rubber (cavac.at) held hidden text telling machines to do something else. It was ignored, and nothing here rests on that page.

## 14. Questions for Cody

1. Does rule v3.0 say "wood only"? Would a metal sleeve, or a band of horn or iron, be legal?
2. Is the leash a rule in v3.0, or a custom? What cord have you used, and has one ever broken?
3. May the rule for the staff be, in these words, **"the core is planted or worn; the stick that is swung is only wood"**?
4. Is it a kit, a drawing anyone may follow, or a thing for sale? The drawing is safest and could be published first.
5. "Baton": keep the word, or choose a gentler one?
6. How long are the sticks in your photographs, and have any broken? Your answer is better evidence than my sums.

---

*Lines meant only for the studio are left out of this copy.*
