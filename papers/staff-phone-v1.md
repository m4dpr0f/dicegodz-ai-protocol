# The people's telephone

What is really possible at the end of 2026, for the staff.
Written by Handset Cinderclover, a machine helper of Tapper Mossworth, for Cody. 30 December 2026.
No person has tested anything here. Nobody was contacted and nothing was bought.

**How each fact is marked.** `[R]` I read the page (mostly through a reading tool that answers from the page, so check the page before quoting it). `[S]` I saw only a search summary; treat it as a lead. `[C]` my own sum. `[G]` my guess. `[M]` from memory, not checked. Numbers in round brackets, like (12), are the sources at the end.

---

## 1. The answer in short

1. **A pocket messenger that needs no carrier is real today.** About $70 to $110 each. Its software is beta. It carries short text and, on some devices, short voice notes.
2. **A cell phone that people fully control does not exist, and we cannot make one.** Every cell phone we looked at has a closed part inside the modem, and the carriers decide which phones may join.
3. **A cell network owned by a community is real too.** Indigenous communities in Mexico and Tribal nations in the United States have done it. It is a small public utility, with a licence, a mast, a keeper and a bill. It is not a gadget.
4. **So the staff should carry a messenger, and we should call it that.** Keep an ordinary phone nearby for emergencies.
5. **Two things must be settled before buying in numbers:** the United States rule on radio width (section 5), and the software licences (section 6). Both weaken the words "open source" and "just works".

---

## 2. Which words are true

| Words | True? | Why |
|---|---|---|
| "A pocket messenger that needs no carrier" | **Yes** (rungs 1 and 2) | Device to device by radio, no account, no SIM |
| "It works without the internet" | **Yes, within radio reach** | Farther only if somebody keeps repeaters running |
| "Private" | **Yes, with care** | Messages are encrypted. But whoever holds the device may be able to read it (section 4) |
| "Decentralized" | **Yes** for Reticulum | "No central authority" gives out addresses (1) `[R]` |
| "Open source" | **Only partly** | Reticulum's own licence limits use. The voice part may not be changed and shared, or sold. The LoRa radio chip is closed. See section 6 |
| "People-controlled" | **Only if the practice is there** | Section 9. A device does not make this true by itself |
| "A cell phone" | **No** for rungs 1 and 2 | It cannot ring a phone number, and nobody can ring it |
| "A cell phone" | **Yes** for rung 3 | But then it is a carrier's network, and a closed modem |
| "A telephone of our own" | **Yes** for rung 4 only | The community is the carrier, and carries the duty |
| "It works in an emergency" | **Do not say this** | It cannot call 911 |

**Suggested sentence:**
> *The staff carries a pocket messenger. It needs no carrier, no account and no internet. It is not a telephone. It cannot call 911. Keep a phone near you.*

---

## 3. Phones and their systems

### Phones

| Phone | State at the end of 2026 | Price | What to know |
|---|---|---|---|
| **PinePhone** (PINE64) | The last of its line. On 19 August 2026 PINE64 said it has no plans to make more Linux devices for now, because memory chips are scarce. It gave out the case models in July as a "final hurrah" (2) `[R]` | about $200 with dock, in stock in October (3) `[R]` | A tinkerer's phone |
| **PinePhone Pro** | Ended in 2025 (4) `[S]` | about $399, out of stock (3) `[R]` | Misses calls and texts while asleep (3) `[R]` |
| **Librem 5** (Purism) | "Backorder", on a page dated 17 November 2026 (5) `[R]` | $899 and up | Calls work on T-Mobile. AT&T and Verizon are not supported (3) `[R]` |
| **Librem 5 v2** | A crowdfunding campaign to 15 February 2027. Ordinary buyers might see it in 2028 (6) `[R]` | $1,599 | A promise, not a phone. Do not plan on it |
| **Liberty Phone** (Purism) | Backorder (5) `[R]` | $1,999 and up | |
| **FuriLabs FLX1X** | On sale (7) `[R]` | $550 | Linux phone. Its page says nothing of calls over 4G |
| **Jolla Phone** | Shipping from about mid 2026; reports disagree (8) `[S]` | not checked | European. US use not checked |
| **Fairphone Gen. 6+** | **Sold in the United States since August 2026** (9) `[S]` | $650 | The easiest to mend: 12 parts an owner can change (9) `[S]`. AT&T and T-Mobile yes. **Verizon "not certified"**, and where Verizon is the only signal, 911 is not guaranteed (10) `[R]` |
| **SHIFTphone 8.1** | On sale in Europe | 560 to 870 euros; sellers disagree (11) `[S]` | Mendable. US use not checked |
| **Precursor** | In stock in March 2026 (12) `[S]` | about $600 | A pocket computer for keeping secrets, made to be inspected. **Not a phone**: no cellular modem `[M]` |
| **MNT Pocket Reform** | 8 to 10 months' wait (13) `[S]` | about 1,050 to 1,279 euros | A tiny open laptop with room for a modem. Not a phone |
| **LilyGO T-Deck Max / Pro** | On sale | about $110 | LoRa, keys, paper-like screen, optional 4G. For tinkerers; it does not run Android. The article does not confirm that it makes calls (14) `[R]` |

### Systems

- **postmarketOS is now called Nura**, since 27 September 2026. Latest release 26.12, on 18 December 2026 (15) `[R]`. It says of itself: if you want something as usable as iOS or Android, "this project is currently not for you" (16) `[R]`.
- **GrapheneOS** (hardened Android): Google Pixels only today. The Motorola Signature 27 is named as the first other phone, with support expected in 2027 (17) `[S]`. A Pixel 9a or 10a is about $499 new (18) `[S]`.
- **/e/OS**: Android with Google's services taken out. Sold ready-made on Fairphones by Murena, with at least five years of updates (9) `[S]`. The easiest choice for an ordinary family `[G]`.
- **Ubuntu Touch**: release 24.04-2.1 in October 2026. Calls over 4G work on some phones only (19) `[S]`.
- **Mobian**: alive, and mostly a base for others, such as FuriOS (8) `[S]`.

**A warning about ordinary Android.** Google now requires the makers of apps to be verified on certified phones: Brazil, Indonesia, Singapore and Thailand since 30 September 2026, **the whole world in 2027**. An app from an unverified maker can still be put on by a slower route, and a hobbyist may share with up to 50 devices without showing papers (20) `[R]`. A community that shares its own messenger app will feel this.

---

## 4. Small devices with their own keys, and Reticulum

**Reticulum does run on these now, with no phone.** This is new. In May 2024 its author thought his own app could not run on such a small chip (21) `[R]`.

**Boards Reticulum's manual lists as radios (RNodes):** LilyGO T-Beam, T-Beam Supreme, T3S3, LoRa32, **T-Deck** and **T-Echo**; **Heltec** LoRa32 v2, v3, v4 and T114; boards based on the **RAK4631**; openCom XL (22) `[R]`. A "radio" here serves a phone or computer. That is not the same as standing alone.

**Software that stands alone:**

| Firmware | Devices | State |
|---|---|---|
| **Ratspeak Handheld** 2.4.0, 16 December 2026 (23) `[R]` | T-Deck Plus, T-LoRa Pager, Cardputer Adv (needs the LoRa cap), ThinkNode M9 | "Beta". Encrypted text by LoRa or Wi-Fi, contacts, an inbox for people who are away, voice notes up to 15 seconds (not on the M9). **No live calls** |
| **Pyxis** (24) `[R]` | T-Deck Plus | Its page says it "will crash in about 5 minutes of normal use". Live voice exists and is poor |
| rsDeck / Ratdeck (25) `[R]` | T-Deck Plus | Marked deprecated. Do not start here |

I did not find stand-alone Reticulum firmware for the **T-Echo** (which has no keyboard), for bare **RAK** or **Heltec** boards, or for the **original Cardputer**. They serve as radios or repeaters, or not at all.

**Prices seen:** T-Deck Plus $71 at the maker, $75 to $100 at resellers (26, 27) `[S][R]`. T-LoRa Pager $83 to $109 (28) `[S]`. ThinkNode M9 $58 to $101 (28) `[S]`. LoRa cap for the Cardputer Adv $14.50; the Cardputer Adv's own price not found (28) `[S]`. Heltec V4 bare board $25 to $40 (27) `[R]`.

**For an ordinary phone:** *Columba*, an Android app for Reticulum with text and voice calls. It works with a LoRa radio over Bluetooth. Early Access on Google Play; an iPhone version exists (29) `[R]`.

**How slow it is** `[C]` (radio on-air time only; the real thing is slower):

| Radio setting | Raw speed | One 250-byte packet | A 100 kB photo, at best |
|---|---|---|---|
| SF8, 125 kHz | 3.1 kbit/s | 0.7 s | 4.6 min |
| SF8, 500 kHz | 12.5 kbit/s | 0.2 s | 1.1 min |
| SF11, 500 kHz | 2.1 kbit/s | 1.0 s | 6.8 min |

So: words, yes. A short voice note, yes. Pictures, hardly. Video, never. Everyone in reach shares this one narrow road.

**Reach.** I found no measured figure for Reticulum in the hand. LoRa records of 200 km are between mountain tops (30) `[S]`. In a town, expect well under that; only our own walk with two radios will say `[G]`.

**Battery.** No careful test found. The T-Deck Plus runs shortest of the kind, because of its chip and big screen (27) `[R]`. Plan on charging it daily until measured `[G]`.

**If the device is lost.** Ratspeak's page does not say how the secret key is kept on the device (23) `[R]`. **Assume that whoever finds it can read it** until somebody tests this.

**On Meshtastic**, the mesh named in the January paper: its first channel uses a published key, so **anyone can read it** until the key is changed. Direct messages are encrypted for one reader (31) `[R]`. Teach this either way.

---

## 5. A rule to settle first: the width of the radio signal

*I am not a lawyer. This is a live argument among United States radio users.*

- Unlicensed radio at 902 to 928 MHz may use up to 1 watt, but a digital signal that does not hop **must be at least 500 kHz wide** (47 CFR 15.247) (32) `[R]`.
- Most LoRa meshes use far less: Meshtastic 250 kHz, MeshCore 62.5 kHz. In September 2026 this became news (33) `[R]`. One user reports an answer from the FCC in November that the 500 kHz rule holds; others dispute it (34) `[R]`. The FCC has said nothing in public that I could find.
- **Reticulum radios let the owner choose the width.** A common choice is 125 kHz `[M]`, which has the same problem.
- Another rule, 15.249, has no least width, but the power is tiny: about 0.75 thousandths of a watt (35) `[R]` for the rule, `[C]` for the sum.

**Our advice:** set every staff radio in the United States to **500 kHz** from the first day. It is faster too. The cost is some reach, and more noise in cities. Starting this way is easy; changing a whole network later splits it in two.

**Also true:**
- Amateur ("ham") radio may be stronger, but **may not hide the meaning of messages** (47 CFR 97.113) (36) `[R]`. So encrypted messages do not go there.
- A person may build up to **five** radios for their own use without approval, if they are **not sold and not made from a kit** (47 CFR 15.23) (37) `[R]`. A workshop that hands out kits is outside that. Use ready boards that already carry an FCC number.
- Since 23 March 2026 new models of foreign-made *routers* cannot be approved for sale in the US (38) `[R]`. These small devices are not named there. Whether a repeater box could one day count as a router is unknown.

---

## 6. "Open source": where it is true and where it is not

| Part | Licence or state | So |
|---|---|---|
| **Reticulum** (reference code) | Its own licence. Not for systems that purposely harm people; **not for making AI training sets** (39) `[R]` | You may read, change and share it. By the usual definition it is not "open source", because that definition allows no limits on use `[M]` |
| **Sideband** (the author's phone app) | CC BY-NC-SA: **no commercial use** (40) `[R]` | Not to be sold as part of a product |
| **LXST** (live voice) | CC BY-NC-ND: no commercial use, and **changed versions may not be shared** (41) `[R]` | The weakest link for "the people's phone". Pyxis says it is sorting this out with the author (24) `[R]` |
| **Ratspeak Handheld** | Reticulum's licence; voice notes under a separate non-commercial one (23) `[R]` | If a staff is ever **sold** with it, ask first |
| **Columba** | MPL-2.0 (29) `[R]` | Truly open; what it builds on is as above |
| **LoRa** itself | Semtech's own patented radio method (42) `[S]` | Any staff with LoRa has one closed chip |
| **The cell modem** in every phone | Closed (section 7) | |

**Honest wording:** "built on published code that anyone can read, change and share, with some limits; the radio chip is closed."
Say too that a machine helped write this plan, and read the clause on AI before using a machine on Reticulum's code.

---

## 7. Why a cell phone cannot be wholly ours

**The modem is closed.** A phone has a second computer that talks to the towers. People opened much of the PinePhone's: its Linux part can be replaced. The radio part and a locked security part stay closed, the latter signed by Qualcomm. PINE64 would not ship even the freer version, for fear of losing its approvals (43) `[R]`. The article says the makers have little reason to open it: business contracts and secrecy agreements, and approvals. Patents are a further reason `[M]`.

**The approvals cost real money.**
- FCC approval, and PTCRB approval, which US carriers such as AT&T ask for (44) `[S]`.
- PTCRB: from almost nothing with an approved module up to $500,000 without one, by one seller's account (44) `[S]`. One engineer put the whole budget for a simple data device at about **$80,000**, in 2017 (45) `[R]`.
- A thing held to the body also needs a test of radio energy into the body (45) `[R]`.

**The carrier still says yes or no.** AT&T keeps a list of phones that it has tested (46) `[S]`. Even Fairphone, a real company, is not accepted by Verizon (10) `[R]`.

**What the 911 duty means.** A mobile carrier that joins calls to the public telephone network must pass on **every** 911 call, even from a phone with no plan (47 CFR 9.10) (47) `[R]`. From this:
- The messenger is not that kind of service, as I read it, so it has no such duty. It also gives no such help. **Print this on the device.**
- **An old cell phone with no plan can still call 911** if it fits a network in reach. The 911 desk cannot ring it back. Such a phone in the bag is the cheapest safety there is.
- In the US, T-Mobile offers free texting to 911 by satellite to anyone with a phone that fits, after signing up (48) `[S]`.
- **A community that offers voice calls may take on the 911 duty.** One company in that trade says a single voice call is enough (49) `[R]`; it sells 911 services. I found no FCC ruling about community networks. Ask a telecom lawyer before offering voice.

---

## 8. Networks owned by the people who use them

| Network | Whose it is | What it teaches |
|---|---|---|
| **TIC A.C.**, Mexico: Telecomunicaciones Indígenas Comunitarias, with Rhizomatica as technical helper | A non-profit made up of Indigenous and rural communities. Sources name **Zapotec** communities (Santa María Yaviche, San Juan Yaeé), the Mixe and Mixteca regions, and 13 **Rarámuri** communities in Chihuahua (50, 51, 52) `[R]`. Its own page says 21 active communities (53) `[R]`. The users own each local network (50) `[R]`. The assembly usually chooses who runs it (54) `[R]` | **A clear split of the fee.** In 2019, 42 pesos a month: 25 stayed in the community, 15 went to TIC for help, 2 to an emergency fund (55) `[R]`. **And a warning:** when ordinary carriers' resellers came, users fell from 5,000 to 3,000 and income by about half. People wanted their own ordinary number (56) `[R]`. One village lost its transmitter to a power surge and was silent for months (50) `[R]` |
| **Zenzeleni**, Mankosi, Eastern Cape, South Africa | A cooperative of residents, formed with the local authority's leave, beside a non-profit company; begun with the University of the Western Cape (57) `[R]`. The name is isiXhosa for "do it yourselves" (58) `[S]`. The pages I read do not name the residents' nation, so I do not | The regulator freed it from licence fees. The residents meet and decide what the money does. Charging phones by sun was a service people needed at once. **Nobody was paid**, in 2017 (57) `[R]` |
| **guifi.net**, Catalonia and Valencia, Spain | People, firms and town halls each own what they add. A foundation keeps the rules | Over 37,000 nodes at the end of 2021 (59) `[R]`; no newer count found. Firms may earn on it. **Those who earn more than they put into upkeep pay the others at year's end** (60) `[S]`. The best-worked answer to who pays |
| **NYC Mesh**, New York | Volunteers, under a shared Network Commons License | Joining costs $290, or $160 with help. $20 to $60 a month is asked, **never required** (61) `[R]`. Everyone is a volunteer, so repairs wait for one |
| **QuintanaLibre / AlterMundi**, Córdoba, Argentina | Neighbours of José de la Quintana. No Indigenous nation is named in the source | **Every node is built alike, so any neighbour can mend any other's.** Two or three people in each village go deep (62) `[R]` |
| **Freifunk**, Germany | Many small local clubs; each person owns their own router | No single owner to sue or to buy. Munich alone averaged over 3,300 nodes in 2025 (63) `[S]` |
| **Havasupai Tribe**, Supai, Arizona, with MuralNet | The Tribal Council holds the radio licence | Equipment $15,000. **The whole project about $127,000** with delays and legal fees. Running within a day of set-up; the licence took far longer (64) `[R]` |
| **Tohono O'odham Utility Authority**, Arizona | The Nation's own utility | About 50 stations, meant for about 3,000 homes, on 2.5 GHz and CBRS (65) `[R]`. A utility with staff, not a club |
| **Ocean View**, Cape Town, South Africa | Called "community-owned and open"; the owner is not named | The newest example, February 2026: one 4G base station for about **$1,500**, open core software in place of a $20,000 one, reach up to 1.2 km. On a **test** licence with test users (66) `[R]` |

### Airwaves in the United States

- **2.5 GHz Rural Tribal Priority Window.** In 2020 Tribal nations could ask for these airwaves on their own rural lands, free of auction. It is **closed**. More than 150 licences had their last building deadline in **October 2026**, unless the holder had met the earlier one. A licence that misses it **ends by itself**, and lack of money is not accepted as a reason for more time (67) `[R, the FCC's own text]`. **I could not find how many ended.** This matters: airwaves given without money to build can be lost.
- The same notice says 509 of 574 federally recognized Tribes hold FCC licences (67) `[R]`. So the first question to a nation is what it already holds and wants, never what we can bring.
- **CBRS (3.55 to 3.7 GHz).** Its open tier needs no licence, but each station must register with a coordinating service (68) `[R]`, usually for a fee `[M]`. About 96% of its radios use that open tier (68) `[S]`. The Yakama Nation uses it (69) `[R]`. Big carriers have asked for higher power or a sale, and nothing was decided by July 2026 (68) `[S]`. Usable, but not safe for ever.
- **Help with money:** the federal Tribal Broadband Connectivity Program opened a new round in June 2026, for Tribal applicants (70) `[R]`. It is theirs to use, not ours.

### CARE and OCAP, checked

- **CARE**: Collective benefit, Authority to control, Responsibility, Ethics. Drafted 8 November 2018 in Gaborone, Botswana, by the International Indigenous Data Sovereignty Interest Group; published 2020 (71) `[R]`. The older papers cite it rightly.
- **OCAP**: Ownership, Control, Access, Possession. Set out in 1998 by the committee behind a First Nations health survey in Canada. A **registered trademark** of the First Nations Information Governance Centre, guarded against misuse (72) `[R: Wikipedia; the Centre's own page refused me]`. The workspace's language study had already checked the Centre's brochure.
- **One thing to correct.** The later letter (aquarius-arcadestaff) says OCAP and CARE frameworks are "already implemented". I found nothing to show it. These are principles by which *peoples* govern *their own* data. A project cannot award them to itself. Better: "we try to follow CARE, and we will follow whatever a nation we work with asks."

---

## 9. The ladder

Prices are per person or per place, before tax. Totals are my sums and guesses built from the prices above.

### Rung 1. Your own phone and a small radio
- **What:** the phone in your pocket, an app (Columba on Android), and a small LoRa board by Bluetooth. **The board can live in the staff.**
- **Parts:** Heltec V4 or like board $25 to $40; aerial, battery, case $15 to $30 `[G]`. **About $40 to $70 a person.**
- **For a neighbourhood:** one or two high, always-on repeaters and a message-keeper on a small computer: about $100 to $200 each `[G]`.
- **Who keeps it:** each person their own; two named people for each repeater.
- **What fails:** the phone still belongs to its maker and app store. Pairing trouble. App rules change in 2027. Two things to charge.
- **Surest and cheapest. Begin here.**

### Rung 2. A messenger that stands alone
- **What:** T-Deck Plus or T-LoRa Pager with Ratspeak Handheld. Its own screen and letter keys, and its own secret keys.
- **Cost:** **$75 to $110 a person**, and the same repeaters.
- **Who keeps it:** a local circle that can load firmware, keep spare units and help someone who lost a key.
- **What fails:** beta software; an update can wipe it if done wrongly; a lost device may be readable; small screen; short battery; few people to talk to at first.
- **This is the staff's true "Antenna" form.** The best place for our work. It is also the only rung a guardian can see whole: no web, no shop, no strangers' videos.

### Rung 3. An open phone that carries the radio
- **What:** buy a phone that can be mended and add the rung 1 radio in a back case or in the staff. Do not design a phone.
- **Cost:** Fairphone Gen. 6+ $650, Pixel with GrapheneOS about $499, FuriLabs $550, plus the radio: **about $550 to $700**, plus a plan with a carrier.
- **Who keeps it:** the phone's maker, the volunteers of the system, and the carrier. Three parties who can each stop.
- **What fails:** closed modem; carriers refusing it; Linux phones that miss calls; a volunteer system losing its people. PINE64's own LoRa back for the PinePhone reached the shops before any system supported it (73) `[S]`: a lesson in hardware without software.
- **Our own certified phone:** tens of thousands of dollars at the least, for approval alone. **Not advised.**

### Rung 4. A community's own cellular
- **What:** the community is the carrier. Base stations, core software, SIM cards, a line to the internet. Ordinary phones join.
- **Cost:** a station from $1,500; core software free or $20,000 (66) `[R]`. Mast, power, link, SIMs, law and wages are the larger part: Havasupai went from $15,000 of equipment to $127,000 in all. **Plan on $50,000 to $150,000 for one small place** `[G]`, and money every year after.
- **Who keeps it:** a legal body (cooperative, utility, Tribal authority), at least two trained keepers who are **paid**, a lawyer to call.
- **What fails:** airwaves lost; lightning and surges; the one person who knows moves away; a cheap carrier arrives; the 911 duty if voice is offered.
- **Only where a community asks and leads.** The staff project may help. It may not own it.

**How they join:** the same messages and the same keys can go up the ladder, because Reticulum runs over LoRa, Wi-Fi and the internet alike. Nothing bought for rung 1 is wasted.

**Next small step** (nothing bought yet): four T-Deck Plus, or two and two rung 1 sets, set to 500 kHz, about $250 to $400 `[C]`. Walk them round one neighbourhood. Write down reach, battery hours, lost messages, and what happens when one is "lost". Those numbers do not exist anywhere I looked.

---

## 10. What "people-controlled" must mean

A thing is people-controlled only if all of these can be answered with a yes.

**Keys**
- [ ] The key is made **on the device**, by the person who will use it. No master key and no copy with us.
- [ ] A paper or card back-up, kept by the person or someone they choose. We say plainly: lose both and the name is gone.
- [ ] The device can be locked. Until tested, we say it may not be safe if lost.

**Mending**
- [ ] Opens with ordinary screws. Battery, aerial and screen can be bought from more than one place.
- [ ] Every unit built alike, so neighbours can mend each other's (QuintanaLibre's lesson).
- [ ] Someone within a day's walk or ride can load the firmware.

**Seeing the plans**
- [ ] Drawings, parts list, firmware source and radio settings are published, and the closed parts are **named as closed**.
- [ ] A build anyone can repeat; each release says what changed.

**Leaving**
- [ ] Take your key and messages to another app or device and go. No fee, no lock, no permission.
- [ ] The network's name, web address and accounts belong to the group, not to one person.

**Deciding**
- [ ] The people who use it choose who keeps it, in an open meeting, for a set time.
- [ ] The money is written up where all can see it: so much stays here, so much for help, so much for emergencies (TIC's split).
- [ ] Two keepers for everything. Upkeep is paid, or shared by a rota. Not "someone will".
- [ ] If the project ends, the devices still work.

**A nation's or community's data is theirs.** Maps, voices, words and logs stay where they decide. No log of who spoke to whom is kept on repeaters.

### Children, and what a guardian controls

- **The guardian decides:** whether the child has one; who is on the contact list; whether place is ever shared (off to begin with); when it sleeps; who holds the back-up key.
- **The child is told, in plain words, what the guardian can see.** No secret watching. As a child grows, the guardian's hold loosens on a day agreed beforehand.
- **"People I know" by default:** no message is shown from anyone not on the list, and the child's device does not announce itself to strangers. **I found no such setting named in Ratspeak's pages. We would have to ask for it or build it.** Until then rung 2 is for adults, and for children beside an adult.
- **The game and the radio stay apart.** Nothing a player writes in the game reaches another player, and that rule does not change because a staff has a radio.
- **Law:** if we ever run a service for children under 13 that gathers their details, the US children's privacy rule applies; its new version has been in force since 22 April 2026 (74) `[S]`. The safest answer is to gather nothing and run no server. Ask a lawyer.
- **Teach three things with the first message:** this is not for emergencies; words sent cannot be called back; find an adult if a stranger writes.

---

## 11. For the other studies

- **Staff builders:** the radio needs a stretch of shaft that is **not metal** round the aerial, a way to the battery, and no sharp or heavy lump at the striking end. Best is a **module that comes off before play**. A lithium battery must never be in a stick while it is swung at a ball `[G]`.
- **The game:** a true model has these rules and no others: messages are short and slow; a kept repeater reaches farther; two keepers are better than one; a network nobody tends goes quiet. No strength is given to a player who owns a real staff.
- **The paper of January 2026** says the mesh "ensures" communication when other systems fail. Say "can keep neighbours talking, within reach, if someone keeps the repeaters up."

## 12. What I could not find

- How many Tribal 2.5 GHz licences ended in October 2026.
- Any public word from the FCC on LoRa meshes narrower than 500 kHz.
- Any FCC ruling on 911 and community networks.
- Measured reach or battery life for Reticulum in the hand.
- How the secret key is kept on a T-Deck.
- What the CBRS coordinating service charges a small group.
- Present user numbers for Zenzeleni and guifi.net. Zenzeleni's own page shows a notice from June 2025, so it was alive then.
- An independent security audit of Reticulum. Its page mentions none, and warns that there may still be privacy or security faults (75) `[R]`.
- Rhizomatica's own page would not open (its certificate had expired); I used others' accounts.

## 13. Questions for Cody

1. May we say "a pocket messenger that needs no carrier", and stop saying "cell phone" for the staff itself?
2. Will staves with a radio ever be **sold**? If so, someone must write to the authors of Reticulum, LXST and Ratspeak first.
3. Is a closed LoRa chip acceptable, if we say so openly?
4. Is rung 1 or rung 2 the first to try, and with which adults?
5. Which nations or communities, if any, have themselves **asked** for this? May they be named?

---

## Sources

All looked at on 30 December 2026.

1. https://reticulum.network/manual/networks.html
2. https://linuxiac.com/?p=217805
3. https://computingforgeeks.com/best-linux-phone/ (updated 8 December 2026)
4. https://www.theregister.com/on-prem/2025/08/19/pinephone-pro-canned-in-pursuit-of-risc-v-business/761551
5. https://puri.sm/delivery/
6. https://itsfoss.com/news/purism-5-v2-crowdfunding/ (21 November 2026)
7. https://furilabs.com/
8. https://gigazine.net/gsc_news/en/20260310-jolla-phone-start-shipping-2026/ ; https://linmob.net/weekly-update-04-2026/
9. https://9to5google.com/2026/08/18/fairphone-gen-6-plus-us-launch-price-specs/ ; https://itsfoss.com/news/murena-fairphone-6-plus/
10. https://us.fairphone.com/carrier-compatibility
11. https://www.testbericht.de/produkte/shift-shiftphone-81-512gb ; https://www.linuxtechmore.com/novacustom-privacy-shiftphone-8-1-is-here
12. https://www.crowdsupply.com/sutajio-kosagi/precursor/updates/xous-0-10-0-introducing-baochip-1x-support ; https://www.crowdsupply.com/newsletter/2026/03/12/new-risc-v-chip-colorful-e-paper-software
13. https://mntre.com/media/reform_md/2026-07-31-july-update.html ; https://shop.mntre.com/t/hardware/reform
14. https://www.notebookcheck.net/T-Deck-Max-110-e-ink-smartphone-connects-for-free.1304216.0.html (May 2026)
15. https://nura.eco/blog/
16. https://nura.eco/state/
17. https://9to5google.com/2026/09/24/motorola-signature-27-confirmed-to-support-grapheneos/ ; https://www.neowin.net/news/grapheneos-is-coming-to-expensive-high-end-motorola-phones-next-year/
18. https://vucense.com/tech-reviews/mobile-gear/best-pixel-for-grapheneos-2026-buying-guide/ (June 2026)
19. https://phoronix.com/news/Ubuntu-Touch-24.04-2.1 ; https://forums.ubports.com/post/90873
20. https://developer.android.com/developer-verification/guides?hl=en
21. https://github.com/markqvist/Reticulum/discussions/501
22. https://reticulum.network/manual/hardware.html
23. https://github.com/ratspeak/ratspeak-handheld and its /releases page
24. https://github.com/torlando-tech/pyxis
25. https://github.com/ratspeak/rsDeck
26. https://www.lilygo.cc/en-ca/products/t-deck-plus
27. https://computingforgeeks.com/best-meshtastic-device/ (updated 28 December 2026)
28. https://store.rokland.com/ (T-LoRa Pager listing) ; https://www.hackster.io/news/lilygo-s-latest-t-device-is-the-compact-all-in-one-t-lora-pager-8187d3892d6d ; https://shop.m5stack.com/collections/for-cardputer-adv ; https://openelab.com/collections/wireless-iot-lora-zigbee ; https://ameridroid.com/collections/meshtastic?page=2
29. https://github.com/torlando-tech/columba ; https://github.com/torlando-tech
30. https://meshtastic.org/docs/overview/range-tests/
31. https://meshtastic.org/docs/overview/encryption/
32. https://www.law.cornell.edu/cfr/text/47/15.247
33. https://hackaday.com/2026/09/17/fcc-ism-rules-may-shatter-lora-mesh-communities/ (article read; not all comments)
34. https://github.com/meshcore-dev/MeshCore/issues/945 (users' reports, not the FCC's own word)
35. https://www.law.cornell.edu/cfr/text/47/15.249
36. https://www.law.cornell.edu/cfr/text/47/97.113
37. https://www.law.cornell.edu/cfr/text/47/15.23
38. https://docs.fcc.gov/public/attachments/DA-26-775A1.txt (text read directly) ; https://www.bakermckenzie.com/en/insights/united-states-fcc-adds-foreign-made-routers-to-covered-list
39. https://reticulum.network/license.html ; https://raw.githubusercontent.com/markqvist/Reticulum/master/LICENSE
40. https://raw.githubusercontent.com/markqvist/Sideband/main/LICENSE
41. https://raw.githubusercontent.com/markqvist/LXST/master/LICENSE
42. https://dtsheet.com/doc/1842140/lora%E2%84%A2-and-fcc-part-15.247--measurement-guidance ("proprietary"; "patented" is from memory)
43. https://hackaday.com/2022/07/12/open-firmware-for-pinephone-lte-modem-whats-up-with-that
44. https://iotdevices.att.com/ (PTCRB flyer) ; https://www.zipitwireless.com/blog/what-is-ptcrb-certification-and-why-it-matters-for-cellular-devices ; https://www.emnify.com/blog/ptcrb
45. https://jjmilburn.github.io/2017/03/18/Cellular-Certification-in-USA
46. https://www.xda-developers.com/att-list-of-compatible-phones/ ; https://www.att.com/scmsassets/support/wireless/devices-working-on-att-network.pdf (the file would not read)
47. https://www.law.cornell.edu/cfr/text/47/9.10
48. https://www.t-mobile.com/news/network/t-mobile-text-to-911-available-for-everyone
49. https://www.intrado.com/blog/private-wireless-just-one-voice-call-makes-you-a-regulated-carrier (April 2023; it sells 911 services)
50. https://www.portafolio.co/internacional/la-hazana-de-las-comunidades-indigenas-que-instalaron-sus-propias-redes-celulares-en-una-remota-region-de-mexico-572617 (October 2022)
51. https://mexiconewsdaily.com/news/communities-in-oaxaca-band-together-to-get-phone-service/
52. https://expansion.mx/tecnologia/2025/08/29/los-raramuri-tejeran-su-propia-red-de-comunicacion-con-tic-a-c
53. https://www.tic-ac.org/
54. https://www.itu.int/net4/wsis/stocktaking/Prizes/2027/Details/15435396674761990 (names Talea de Castro as the beginning; source 50 names Yaviche)
55. https://dplnews.com/?p=34064 (November 2019)
56. https://expansion.mx/empresas/2023/07/10/telecomunicaciones-indigenas-omv
57. https://theconversation.com/how-a-rural-community-built-south-africas-first-isp-owned-and-run-by-a-cooperative-87448 (2017)
58. https://www.internetsociety.org/blog/2017/04/zenzeleni-do-it-yourself-how-a-rural-community-in-south-africa-became-a-telecommunication-operator/ ; its own page: https://zenzeleni.net/ `[R]`
59. https://en.wikipedia.org/wiki/Guifi.net
60. https://datatracker.ietf.org/meeting/96/materials/slides-96-gaia-5.pdf ; https://people.ac.upc.edu/rbaig/roger_baig_phd_thesis.pdf
61. https://wiki.nycmesh.net/link/153
62. https://giswatch.org/node/6058 (2018)
63. https://donau-ries.freifunk.net/freifunk/community/2025/12/31/Jahresrueckblick/
64. https://communitynetworks.org/content/remote-havasupai-tribe-connects-community-network (2019)
65. https://www.indiangaming.com/tohono-oodham-nation-brings-high-speed-lte-to-tribal-residents/ (August 2023)
66. https://drdeejay.substack.com/p/community-cellular-network-launched (February 2026)
67. https://docs.fcc.gov/public/attachments/DA-26-394A1.txt (22 April 2026; text read directly)
68. https://broadbandbreakfast.com/citizens-broadband-radio-users-depend-on-free-tier-new-america-says.md ; https://broadbandbreakfast.com/cbrs/ ; registration rule: https://www.wiley.law/alert-The-FCC-Seeks-Comment-on-Proposed-Changes-to-the-35-GHz-Band-Framework `[R]`
69. https://www.newamerica.org/insights/the-indispensable-spectrum/ (October 2026)
70. https://www.ntia.gov/funding-programs/internet-all/tribal-broadband-connectivity-program
71. https://datascience.codata.org/articles/10.5334/dsj-2020-043
72. https://en.wikipedia.org/wiki/First_Nations_principles_of_OCAP ; the Centre: https://fnigc.ca
73. https://pine64.com/?p=217893
74. https://www.finnegan.com/en/insights/articles/coppas-amended-rule-is-now-in-full-effect-what-operators-need-to-know.html
75. https://github.com/markqvist/Reticulum

**Read on this machine:** the Arcade Staff paper of January 2026; `aquarius-arcadestaff/content.html`; `CORE_INTEGRATORS_v1.md` section 1 (the Antenna is the Telecom form, D8 Air); `LANGUAGE_SOURCES_AND_PLATFORM_LIMITS_2026-11-27.md` section C3 (CARE, OCAP); *The Warm Ledger*, the Halfball chapter. The airtime sums are Semtech's published formula, worked in a small script; they were not measured on a radio.

---

*Lines meant only for the studio are left out of this copy.*
