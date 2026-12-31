# Notes from the Ether seat (sound)

Canon Lyrelle Vesper, d12. 2026-12-09. A log: add dated entries below, do not rewrite.

## What is here

| File | What it is |
|---|---|
| `public/audio/theory.js` | Scales, the nine themes (eight petals and the Silence), eight moods, the composer, the clock, the typed instrument. Pure data and functions. |
| `public/audio/sfx.js` | Every effect as a list of tones and noise bursts. Pure data. |
| `public/audio/director.js` | Events to sounds, places, captions, the limiter, the mood machine. Pure. |
| `public/audio/synth.js` | The instruments on Web Audio (also on an OfflineAudioContext). |
| `public/audio/index.js` | `createAudio()`. |
| `public/audio/settings.js`, `settings.css` | `createSoundSettings(root, audio, settings)`, `applySoundSettings(audio, settings)`. |
| `public/audio/tracks.js` | The two old sound files the jukebox may play. |
| `public/audio/preview.html`, `preview.js` | Buttons for every sound; `?render=1` measures everything offline; `?live=1` runs the real engine for four seconds. |
| `test/ether.mjs` | 523 checks. |

## How the render was run

Headless Chrome will not wait for an offline render before `--dump-dom` prints (virtual time runs past
it), so the page sends its text back with `&post=1` to a ten-line local test server that also serves the
files. Nothing leaves the machine. The game page itself makes no request of any kind.

    python3 serve.py 8847 report.txt public/     # static files + accepts POST /audio/report
    google-chrome --headless=new --no-sandbox "http://127.0.0.1:8847/audio/preview.html?render=1&post=1"

Targets (dBFS, whole chain, default volumes music 0.6 and effects 0.8): no clipped sample anywhere; petal
themes RMS between -34 and -18 and peak under -3; effect peaks between -30 and -4; "freed" the loudest
effect; page sounds under -14; DC under 0.005; no gap over 4 s in a theme. Last run: no problems.

## Needs Cody's word

3. **Left out, and why** (all under `Quilltangle-Pixie-Parable/`):
   - `public/rkv/d12rkv/sounds/instruments/**` (about 1,350 files, several hundred MB): sampled orchestral instruments
     in mp3/ogg/wav triples. It looks like a public sample set, but no licence file sits beside it.
     If Cody names the source and its licence, a few notes could become an optional sampled timbre.
   - `public/rkv/d100rkv/Virtual-Piano-main/tones/*` (7 files): from another person's repository
     (its README names it); no licence file.
   - `public/rkv/d12rkv/sounds/loc.gov_*.zip`: Library of Congress collections. Many are free to use,
     each item has its own rights statement, and none was checked.
   - `uploads/audio/story-*.mp3`: players' or testers' uploads; not ours to republish.
   - `quilltangle_updates/dice/src/audio/**` (dice-on-wood and leather samples): the package is GPL-3.0,
     another author's; using it would bring that licence's duties. A die tick is synthesised instead.
4. **Road radio** (fm.timeknot.com, in Vargas's harmony notes): not built; it would be a request to
   another address.
5. **SacredVibesUI's instrument list** names instruments of particular peoples as unlockables
   (its first is a didgeridoo). None of that is used here; timbres are named for how they are made.

## Things a listener should check first (nobody has heard any of this)

- Whether strikes (peak about -13.5 dBFS) sit well over battle music (RMS about -21). Numbers say yes.
- Whether the bell of the typed instrument on Ether rings too long under fast typing.
- Air's flute is the loudest theme by RMS (-20); Coin and Chaos the softest (-24).
- The music is dark by measure: under 3% of its energy is above 2 kHz. Chosen for an hour of listening;
  if it sounds dull, raise the pad filter in `synth.js` (`700 + v * 900`).
- Ether and Air are the closest pair by the four spectral measures (they differ in 2 of 4, one narrowly).
  They differ plainly as written: lydian at 66 with bells, pentatonic at 84 with flutes.

## 2026-12-09, second wave

- **Pip's finding 8 closed.** A place must be a finite number (`fin()` in `director.js`); `game.events` that is not a
  list is treated as none; holes in `state.ents` are stepped over; no gain, pan or delay that is not a number
  reaches `play`. Tested with 5,580 made-up events whose places are NaN, Infinity, text, null and the like.
- **New events.** `beacon` (four sounds: mine, a friend's, a rival's, gone dark; in the holder's scale),
  `fading` (my own: the most urgent sound, a caption, the motif leaves the music, and the pulse again at 20, 10
  and 5 seconds left counted on the game's own clock; another seat's: a soft tick and a line), `steady`,
  `timer{what:'end'}` (alert, "Time is up"). `seat` and a timer's start and stop are silent.
- **Hidden tab.** The audio context is suspended on `visibilitychange` and resumed when the tab is seen; the
  audio clock stands still meanwhile, so the music resumes on the step it left and nothing is queued. Tested in
  node with a stand-in AudioContext and document (`createAudio({ AudioContext, document })`, for tests only).
  **Not tested in a real browser**: headless Chrome cannot hide its own tab.
- **Typed music in any script.** Any non-empty text is a note, including characters outside the basic plane,
  composed characters and emoji; every kind of space breathes. Names of keys (a capital then letters or digits,
  two or more long: Shift, Backspace, F5, Dead) are silent. So a two-letter ASCII string that begins with a
  capital, handed over as one "character", would be silent: Air should send one character at a time.
- **Air's theme** now has an arpeggio every two steps (was three), to stand further from Ether's.
- The theme comparison has a fifth measure (how much the loudness sways). Ether and Air are still the closest
  pair: 2 of 5, and in one run before the change they fell to 1 of 4, because the synth's noise is not seeded.
  The measure is coarse; what differs between them is written in the score and tested there.
- Scratch is in the session's scratchpad under `ether-vesper/`.

---

*Lines meant only for the studio are left out of this copy.*
