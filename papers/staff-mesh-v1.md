# Reticulum, checked at the source

By Lattice Rilljuniper, a machine helper of Tapper Mossworth. Read on 30 December 2026. Nobody has checked this. No radio was switched on for it, and I am not a lawyer.

**How each fact was read.** [page] = I opened the page or file itself. [reader] = a small model read the page for me and answered questions. [search] = I saw only a search summary. [sum] = my own arithmetic. [guess] = a guess.

## The answer first

- **Reticulum can do the job of a first staff: short written messages between two staves, through ordinary phones, with no tower.** Build two, for grown-ups, before anything is given to a child.
- **It is not abandoned.** Its maker, Mark Qvist, left public life on 27 December 2025 and went on releasing. The newest version is 1.6.2, of 2 December 2026.
- **"Open source" needs care.** The code may be read, changed and sold. But the licence has two extra conditions, so it does not meet the usual definition. The voice part (LXST) and the Sideband app have stricter licences that forbid commercial use.
- **The maker accepts machine help, with a human who can answer for every line. He almost never accepts machine-written code into Reticulum itself.** That matters to a studio that works as this one does.
- **Keep the choice open.** One small board, the Heltec T114, can carry Reticulum's radio firmware, Meshtastic or MeshCore. Changing between them is a re-flash, not a new staff.

## 1. State of the project

| Thing | Newest seen | Date | Licence |
|---|---|---|---|
| Reticulum (RNS), Python | 1.6.2 | 2 Dec 2026 | Reticulum License |
| LXMF, messages | 1.3.2 | 2 Dec 2026 | Reticulum License |
| LXST, voice | 0.6.0 | 8 Nov 2026 | CC BY-NC-ND 4.0: no commercial use, no changed versions |
| Sideband, app (Android, Linux, Mac, Windows) | 2.3.2 | 2 Dec 2026 | CC BY-NC-SA 4.0: no commercial use |
| NomadNet, terminal app | 1.5.2 | 2 Dec 2026 | GPL-3.0 |
| RNode firmware, the radio | 1.86 | 24 Apr 2026 | GPL-3.0 |
| MeshChat, desktop app | 2.4.0 | 6 Jul 2026 | MIT |
| Columba, Android app | 2.3.5 stable, 16 Nov; 2.4.17 beta, 24 Dec | 2026 | MPL-2.0 |
| microReticulum, C++ | 0.5.0 | 27 Jun 2026 (last code 11 Nov) | Apache-2.0 as stated |

Sources [page], the releases and licence file of each: https://github.com/markqvist/Reticulum/releases , https://github.com/markqvist/LXMF , https://github.com/markqvist/LXST , https://github.com/markqvist/Sideband , https://github.com/markqvist/NomadNet , https://github.com/markqvist/RNode_Firmware , https://github.com/liamcottle/reticulum-meshchat , https://github.com/torlando-tech/columba , https://github.com/attermann/microReticulum

**Who keeps it now.** Mark Qvist, still.
- 27 December 2025: a file called MIRROR.md was added (date from the commit record). In it he steps back from all public dealings with the project, offers no support, and says updates may come at uneven times. [page] https://github.com/markqvist/Reticulum/blob/master/MIRROR.md
- 2026: he made all of the last 15 releases, late April to December. The README names him as maintainer. [page]
- So "the maintainer stepped back" is true of the public side and false of the code. A FOSDEM 2026 slide deck called the repository's maintainer inactive [search]; the releases since then show otherwise. https://fosdem.org/2026/events/attachments/9NCWUR-reticulum_community_meetup_implementations_migration_and_future/slides/262533/reticulum_dimz1j8.pdf
- Development happens over Reticulum itself. GitHub is a mirror. The Sideband and LXST source there is no longer updated; only finished packages are. [page]
- **The risk is one person.** The protocol was given to the public domain in 2016 [page, README], so others may write their own.

**A change this month that bites.** From 1.6.2, nodes by default drop announcements, path requests and link requests that carry no "stamp", a small proof of computing work. [page] https://reticulum.network/manual/protecting.html
- microReticulum has no stamps yet. The patch that would add them says an unstamped node is effectively cut off; it was still open when I read it. [page] https://github.com/attermann/microReticulum/pull/117
- **Both staves should run the same app at the same version.** An app built before December may not be heard by one built after. [my inference]

## 2. The licence

Text [page]: https://github.com/markqvist/Reticulum/blob/master/LICENSE . It is the MIT licence plus two conditions. They have applied since 15 April 2025, from release 0.9.4.

1. **No harm.** The software may not be used in a system that has among its functions the ability to "purposefully do harm to human beings".
2. **No training data.** It may not be used, directly or indirectly, in making a dataset to train an AI, machine-learning or language model. Any use that contributes to training or developing one is included.

The copyright and permission notices must also be kept.

| Question | What I recommend | Who must settle it |
|---|---|---|
| **(i) Build a product?** | RNS and LXMF: yes, selling is allowed, with the notices kept. RNode firmware: yes, under the GPL, offering the source. **LXST and Sideband: not in anything sold.** LXST's maker says commercial use, institutional teaching included, needs his licence. So a school may not simply use the voice part. | Ask the author about voice and schools. A lawyer before any sale. |
| **(ii) Call it open source?** | Not without a note. The Open Source Definition, point 6, forbids limiting fields of use [page] https://opensource.org/osd , and a Debian packager judged it fit only for "non-free" [search] https://lists.debian.org/debian-wnpp/2025/05/msg00218.html . The author argues at length that it is open source [page] https://reticulum.network/manual/brandolinis.html . Say instead: "The source is public. Reticulum's licence adds two conditions: no harm, no AI training." Our own drawings and code may be called open source if we give them an ordinary open licence. | Cody's choice of words |
| **(iii) May a machine help write code against it?** | Yes, by the author's own reading: his manual says the AI condition does not forbid machine help in development. His test is that the named human can explain and answer for every line without the machine. He asks that machine-made code say so. **Do not have a machine port or rewrite Reticulum**: he calls such copies infringing. **Do not send him machine-written code**: it is prohibited almost without exception. [page] https://github.com/markqvist/Reticulum/blob/master/Contributing.md | Ask the author: does code we publish, which others may then scrape, trouble him? Does an assistant reading his source, through a company that also trains models, trouble him? I could not settle this. A lawyer if it goes into a product. |
| **(iv) A game with battles in it?** | A pretend battle harms no human being, so I see no breach. His writing on the clause is about weapons, oppression and torture [page] https://reticulum.network/manual/zen.html . **The in-game staff needs no Reticulum code at all**: model the idea in our own words and rules, and the question does not arise. | A courteous question to the author only if the game ever carries real messages |
| **A staff that can hit?** | A stick is not a weapon because it could be swung. But never describe, name or sell the radio staff as one, and never with a striking or shocking function. | A lawyer, if any martial use is advertised |

**How to ask.** By LXMF message, or by the email on his GitHub profile. Inquiries not tied to a Reticulum identity may be ignored, he says. A short letter from Cody, in their own words, stands the best chance.

**A caution about names and copies.** The README warns of many machine-made fake versions and lists only two good outside ones: microReticulum (C++) and Reticulum-Go. [page] https://github.com/markqvist/Reticulum

## 3. How it works, in plain words

- **An address is not a name or a place.** It is 16 bytes made from a key pair created on the device. No registry, no account.
- **Everything to one person is encrypted** (X25519, Ed25519, AES-256, HMAC). Encryption cannot be turned off for messages that travel more than one hop.
- **No source address on packets.** A relay sees where a packet is going, not who sent it. A written LXMF message does carry its sender, but inside the encryption, for the receiver only.
- This is not invisibility. Anyone with a radio can hear that something is sending, and can find a transmitter by its signal. [general knowledge, not sourced here]
- It runs over LoRa, WiFi, cable or the internet: anything above 5 bits a second that carries 500-byte packets.

Sources [page]: https://reticulum.network/manual/understanding.html , https://github.com/markqvist/LXMF

**What was audited: nothing I could find.** LXMF says plainly it has had no outside security audit. The Reticulum README calls it young software that may still hold privacy or security faults. A search for audits and published vulnerabilities of Reticulum found none. That is not proof of safety. [page, search]

## 4. What fits through it

RNode's range is a few hundred bits a second up to a couple of megabits; several kilometres in a town is claimed. [page] https://github.com/markqvist/RNode_Firmware

Air time from the standard LoRa formula. Perfect conditions, no retries. Packet sizes built from LXMF's published overhead. **[sum]**

| Radio setting | Raw speed | One announcement (167 bytes) | A 40-letter message | A 100 kB photo, at best |
|---|---|---|---|---|
| SF8, 125 kHz (the manual's example) | 3.1 kbit/s | 0.5 s | 0.7 s | over 4 minutes |
| SF11, 250 kHz (long reach) | 1.1 kbit/s | 1.5 s | 2.1 s | over 12 minutes |
| SF7, 500 kHz (short reach) | 21.9 kbit/s | 0.07 s | 0.1 s | about 40 s |

- **Text: yes.** About 287 bytes of message fit in one packet [page, LXMF source]; longer ones are split.
- **A recorded voice note: yes, slowly.** Ten seconds in Codec2 is 0.9 to 4 kB [sum].
- **A live call over LoRa: sometimes, at short range.** Codec2 runs at 700 to 3,200 bit/s, Opus from about 4,500 [page, LXST]. Only one side sends at a time. Do not promise it. Over WiFi it is easy.
- **Video: no.** A small picture: only with patience.
- **The price of privacy.** That 40-letter message is about 243 bytes here, and roughly 55 to 65 in the other two systems [sum, theirs approximate]. So Reticulum fills the air three to four times as long for a short note.

## 5. Python, small chips and batteries

- **The real thing is Python 3.** It needs a phone, a computer or a small Linux board. Android apps carry Python inside.
- **An RNode is only a radio.** The board in the staff knows no names, keys or messages; the phone does the thinking. **A lost staff therefore gives nothing away.** The other side of it: without its phone, the staff receives nothing.
- **microReticulum runs on the chip itself** (ESP32, nRF52). Links, large transfers and relaying are ticked as done; ratchets (the changing keys that limit harm if one leaks) and channels are not, nor stamps (above). It is a library, not a messenger. nRF52 boards need added storage to relay. **Good to watch, too early to build on.** [page] https://github.com/attermann/microReticulum
- **Battery.** I found no honest measurement of an RNode. A relay has to listen all the time, and power saving is still unticked on the microReticulum firmware's list [page] https://github.com/attermann/microReticulum_Firmware .
  - Heltec's own test of an ESP32 board (V4) averaged about 95 mA; its nRF52 board (T114) is quoted near 9 mA under Meshtastic [search] https://heltec.org/eadge-computing .
  - With a 1,000 mAh cell that is about 10 hours against about 4 days [sum, ideal]. **So choose nRF52, and measure it.** Our figure under RNode firmware may be worse.
  - The phone's own drain is the other cost. Columba's December beta was largely about reducing it. [page]

## 6. Presence, place and children

**What an announcement tells.** It carries the address, the public key, a random part, and whatever the app adds, usually the display name. Relays pass it on, up to 128 hops. It holds no location. But:
- Whoever hears it learns: **this address is switched on, now, within reach of this relay.** Heard daily at a school gate, that is a child's timetable.
- Columba announces by itself **every 3 hours, on by default** [page, its source]. Sideband's last public source: every 1.5 to 5 hours, on by default; location sharing off by default [page].
- The address stays the same until a new identity is made, so sightings can be joined up.

**The others tell more by default.** Meshtastic sends position every 15 minutes by default if it has one [reader] https://meshtastic.org/docs/configuration/radio/position/ , coarsened on public channels [reader] https://meshtastic.org/docs/configuration/radio/channels/ . A MeshCore phone node advertises only when its user asks, and that advert can carry name and position [page] https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md .

**A group of children would expose:** which addresses are together, when, and roughly where; any real names used as display names; and an open door for messages from strangers if the staves join a public network.

**Rules I would set**
1. **No radio in a child's playing stick.** Not in the first one, and not only for privacy: a lithium cell does not belong in something that is swung and struck. The radio is a separate piece, taken off before play.
2. First trials: two adults.
3. If children ever use it: their own closed network, with a network name and passphrase on the radio interface [page] https://reticulum.network/manual/interfaces.html ; no internet link; no relay to outside; announcements off; addresses swapped face to face by QR code; unknown senders blocked; play names only; no GPS on the board; a guardian holds the phone.
4. The passphrase keeps strangers out of the network. It does not hide that somebody is transmitting.
5. **For a lawyer:** in the US, precise location and lasting identifiers count as a child's personal information online (16 CFR 312.2) [page] https://www.law.cornell.edu/cfr/text/16/312.2 . Whether that rule reaches a mesh with no operator, I do not know. It would likely matter the moment the studio runs a server or an app.

## 7. Radio law, United States

- **Amateur bands: no.** Messages encoded to hide their meaning are forbidden (47 CFR 97.113(a)(4)) [page] https://www.law.cornell.edu/cfr/text/47/97.113 . The FCC dismissed an earlier request to allow it even for emergencies [search] https://www.arrl.org/news/fcc-dismisses-encryption-petition . I found no 2026 change. Since Reticulum always encrypts, treat it as not for amateur bands here. Meshtastic has a licensed mode that sends in the clear.
- **915 MHz without a licence (Part 15): encryption is not the problem; the signal's shape may be.** Fixed-channel digital systems under 15.247 need at least 500 kHz of bandwidth; narrower ones must hop [page] https://www.law.cornell.edu/cfr/text/47/15.247 . The common settings of all three systems are narrower (62.5 to 250 kHz) and, as far as I know, do not hop. **Many people use them so; I could not confirm it is compliant at full power.** Ask a radio test lab. For our trial: 500 kHz and low power, which is the safer reading.
- **Homemade in small numbers:** up to five, for personal use, not sold and not from a kit, need no authorization [page] https://www.law.cornell.edu/cfr/text/47/15.23 . Does a bought board in a stick count as a kit? Ask. **Selling or giving out many needs testing.** Heltec's T114 page does not mention FCC or CE [reader] https://heltec.org/project/mesh-node-t114/ .
- Other countries differ in band and power.

## 8. The three, side by side, for this one job

| | Reticulum | Meshtastic | MeshCore |
|---|---|---|---|
| What the staff holds | Only a radio; keys stay in the phone | A whole node with its own key | A whole node with its own key |
| Works if the phone is off | No | Yes, as a node | Yes, as a node |
| iPhone | Weak: Ratspeak offers it, in beta, a Rust port outside the README's list; I could not confirm how it is installed | Yes, App Store | Yes, App Store |
| Android | Sideband, Columba | Yes | Yes |
| Private messages | AES-256, keys that change, no source address | AES-256 for direct messages; header readable; no forward secrecy | AES-128 in ECB mode, 2-byte check; first byte of sender and receiver readable |
| Known faults | None published, no audit found | Shared and weak keys, fixed 2025 (CVE-2025-52464) | An unsigned review of April 2026 lists 19, two critical; I do not know which are fixed |
| Tells others by itself | Address and name, about every 3 hours | Name; position every 15 min if known | Nothing until asked |
| Air used by a short note | Most | Least | Least |
| Ease for a beginner | Hardest | Easiest | Easy |
| Licence | MIT plus two conditions; voice and Sideband non-commercial | GPL-3.0; name is a trademark | Firmware MIT; phone apps closed; the name was in a trademark dispute in 2026 |
| Same idea over WiFi, cable, internet | Yes, its great strength | Partly | Partly |
| Newest | 1.6.2, Dec 2026 | 2.7.26 beta, Jun 2026; 2.8.4 preview, Dec 2026 | 1.19.0, Dec 2026 |

Sources: https://meshtastic.org/docs/overview/encryption/ [reader], https://github.com/meshtastic/firmware [page], https://nvd.nist.gov/vuln/detail/CVE-2025-52464 [search], https://meshtastic.org/docs/legal/ [reader], https://github.com/meshcore-dev/MeshCore and its docs/payloads.md and src/Utils.cpp [page], https://people.debian.org/~winnie/meshcore/BugOverview.html [reader], https://lwn.net/Articles/1070218/ [reader], https://github.com/ratspeak/Ratspeak [page].

## 9. The smallest honest first staff

**Two staves, two Android phones, one written message each way. We write no network code.**

| Part | Choice | Why |
|---|---|---|
| Board | 2 x **Heltec Mesh Node T114**, 915 MHz, **without GPS** | nRF52840 and SX1262, 51 by 23 mm (fits beside or in a cap, not inside an inch-thick stick), $20 to $36 on the maker's page; listed by all three systems [page, reader] |
| Spare choice | RAK4631 | Also listed by all three; sturdier parts, dearer |
| Firmware | **RNode 1.86**, put on by `rnodeconf` or a web flasher | GPL; listed for the T114 |
| Phone app | **Sideband 2.3.2** on both, which carries RNS 1.6.2 | The maker's own. Free for personal, unpaid use |
| Kinder app to try next | Columba, the build marked "official-rns-py" | Friendlier. Its other build is labelled by its maker as experimental and AI-generated: avoid |
| Link | Bluetooth, paired once | The manual gives a Bluetooth setting for RNodes |
| Settings | One network name and passphrase, 500 kHz, SF7 to 9, low power, internet interface off, automatic announcing off after pairing | Closed, quiet, the safer legal reading |
| Place on the staff | A capped module that comes off by hand | Off before any play. The antenna must not sit behind meteor iron or any metal band |

**Order of work**
1. Two phones on one WiFi, no radio. An evening's work; it proves the app and the idea.
2. Add the two boards on a table. Send, answer, note the seconds.
3. Walk apart: across a field, then through a street. Write the distances down.
4. One board, one full charge, until it stops. Write the hours down.
5. Only then make the cap that holds it.

**The test of success:** with both phones in flight mode and Bluetooth on, a line scribed at one staff is read at the other, and an acknowledgement comes back. Ten tries at 200 metres, the count told honestly.

**Not in the first staff:** calls, relaying, GPS, sensors, our own app, our own circuit board, children.

**What we may say of it:** "Two staves can pass a short note without a phone company." **Not:** "a cell phone", "secure", "anonymous", "works in any emergency".

## 10. Recommendation, and what would change it

**Reticulum, for the two-staff proof**, for four reasons: the phone holds the secrets, so a lost staff is only a stick; it is the only one of the three that grows from radio to WiFi to cable as one network, which is what a peoples' network would need; the protocol belongs to everyone; and its maker's "no harm" fits this project's own rules. It is also what Cody asked for.

| If this is true | Then |
|---|---|
| The people trying it have iPhones | Meshtastic first, position off, own channel key |
| The staff must hold messages with no phone near | MeshCore or Meshtastic now; Reticulum when microReticulum has stamps and ratchets |
| It must be handed to a class or sold | Stop. Lawyer, radio test lab and the voice licence first |
| Many staves in one small place, long reach | MeshCore, for its smaller packets |
| Secrecy truly matters to someone's safety | None of the three on this evidence. I found no full independent audit of any |
| The author objects, or goes silent and a fault is found | Same boards, other firmware |

**For the plan.** The January 2026 Arcade Staff paper names Meshtastic. That was a fair choice, and still the easiest. Moving to Reticulum trades ease for privacy and growth. The document should say that, not that one replaced the other because it is better.

**For the game (request 3).** Three true things worth modelling, with no Reticulum code: a message goes hop by hop through whoever stands between; an announcement makes you findable; a relay can carry a letter without knowing who sent it. Give the in-game thing a name of the studio's own.

## 11. What I could not find

- Real battery hours for any board under RNode firmware.
- Whether anyone has measured these exact parts: T114, RNode 1.86, Sideband 2.3.2, by Bluetooth. Each is listed as supported; I did not see the three proven together.
- How Ratspeak gets onto an iPhone, and how far to trust its Rust port.
- Whether 125 or 250 kHz LoRa without hopping has been accepted by the FCC at the powers people use.
- Whether the MeshCore faults have been mended, and how its trademark dispute ended.
- An independent audit of any of the three. I searched for Reticulum's only once.
- What the author thinks of a game, or of a machine reading his source.

**A note on how this was made.** To check two numbers I read a few constant lines of the LXMF, Reticulum and app source. No Reticulum code was copied into this work or run.

## Questions for Cody

1. Android or iPhone, for the first two testers? This decides more than anything else here.
2. Will you write the letter to Mark Qvist yourself: voice in schools, publishing our code, and the game?
3. May the first staff be for adults only, with the radio a cap that comes off before play?
4. Is "source is public, with two conditions" acceptable where you had written "open source"?
