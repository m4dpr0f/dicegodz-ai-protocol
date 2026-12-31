// Every sum in radio.md, printed again.   node radio-sums.mjs   (no network, no files, well under a second)
// Marks: [LAW] a limit read in a rule, [PHYS] textbook formula, [GUESS] an input chosen by Antenna Pitchoar.
const C = 299792458, log = Math.log10, R = (x, n = 1) => Number(x).toFixed(n);
const dBm = mW => 10 * log(mW), mW = d => 10 ** (d / 10);
const H = t => console.log('\n== ' + t);
const lam = MHz => C / (MHz * 1e6);

H('1. Wave lengths and what fits a one-inch stick [PHYS]');
for (const f of [868, 869.5, 915, 921.5]) {
  const l = lam(f) * 100;
  console.log(`${f} MHz: wave ${R(l)} cm, half ${R(l / 2)} cm, quarter ${R(l / 4)} cm; half-wave in wood (shorter by 5 to 20% [GUESS]) ${R(l / 2 * .8)} to ${R(l / 2 * .95)} cm`);
}
console.log('one inch = 2.54 cm, so a straight half wave lies ALONG the stick, never across it');
console.log(`share of a 120 cm stick taken by a half wave at 915: ${R(lam(915) * 50 / 120 * 100, 0)}%`);

H('2. Free-space loss, dB = 32.44 + 20log(km) + 20log(MHz) [PHYS]');
const fspl = (km, f = 915) => 32.44 + 20 * log(km) + 20 * log(f);
for (const km of [.1, .25, .5, 1, 2, 5, 10, 22.6]) console.log(`${km} km: ${R(fspl(km, 868))} at 868, ${R(fspl(km))} at 915`);

H('3. Radio horizon, km = 4.12(sqrt h1 + sqrt h2), h in metres, 4/3 earth [PHYS]');
const hor = (a, b) => 4.12 * (Math.sqrt(a) + Math.sqrt(b));
for (const [a, b] of [[1, 1], [1.5, 1.5], [2.5, 1.5], [2.5, 2.5], [30, 1.5], [100, 1.5], [100, 100]]) console.log(`${a} m to ${b} m: ${R(hor(a, b))} km`);

H('4. First Fresnel radius at the middle, m = 0.5 sqrt(wave x distance), and the usual 60% [PHYS]');
for (const m of [100, 250, 500, 1000, 2000, 5000]) { const r = .5 * Math.sqrt(lam(915) * m); console.log(`${m} m: ${R(r)} m, 60% = ${R(.6 * r)} m`); }
for (const h of [1, 1.5, 2.5]) console.log(`antennas at ${h} m keep 60% clear only to ${R((h / .6 / .5) ** 2 / lam(915), 0)} m over flat ground`);

H('5. Receiver floor: -174 + 10log(BW) + noise figure 6 dB + SNR needed [PHYS; NF is a GUESS that matches the published tables]');
const snr = { 7: -7.5, 8: -10, 9: -12.5, 10: -15, 11: -17.5, 12: -20 };
const sens = (sf, bw) => -174 + 10 * log(bw * 1e3) + 6 + snr[sf];
const sets = [['A  SF11 500 kHz 4/8 (Long Turbo; wide enough for the US digital rule)', 11, 500, 4], ['B  SF7 500 kHz 4/5 (Short Turbo; same rule, fast)', 7, 500, 1], ['C  SF11 250 kHz 4/5 (Long Fast; the old default)', 11, 250, 1], ['D  SF9 250 kHz 4/5 (Medium Fast)', 9, 250, 1]];
for (const [n, sf, bw] of sets) console.log(`${n}: floor ${R(sens(sf, bw))} dBm, budget at 22 dBm with 0 dB antennas ${R(22 - sens(sf, bw))} dB`);

H('6. Power lines of the law');
const field = (Vm, m) => (Vm * m) ** 2 / 30 * 1000;          // EIRP in mW from field strength
console.log(`[LAW] 15.249: 50 mV/m at 3 m = ${R(field(.05, 3), 2)} mW EIRP = ${R(dBm(field(.05, 3)))} dBm; that is ${R(22 + 0 - dBm(field(.05, 3)))} dB under a 22 dBm radio`);
for (const bw of [62.5, 125, 250, 500]) console.log(`[LAW] 15.247(e) 8 dBm per 3 kHz: ${bw} kHz at 22 dBm, spread flat = ${R(22 - 10 * log(bw / 3))} dBm per 3 kHz; most power this line allows ${R(Math.min(30, 8 + 10 * log(bw / 3)))} dBm`);
console.log(`[LAW] Australia, 25 mW EIRP per 3 kHz = ${R(dBm(25))} dBm: at 250 kHz it allows ${R(Math.min(30, dBm(25) + 10 * log(250 / 3)))} dBm EIRP (the 1 W cap), at 125 kHz ${R(Math.min(30, dBm(25) + 10 * log(125 / 3)))}, at 62.5 kHz ${R(Math.min(30, dBm(25) + 10 * log(62.5 / 3)))}`);
console.log(`[LAW] Europe 869.4-869.65: 500 mW e.r.p. = ${R(dBm(500))} dBm e.r.p. = ${R(dBm(500) + 2.15)} dBm EIRP; 10% of an hour = 360 s, 1% = 36 s, 0.1% = 3.6 s`);

H('7. RF exposure: power under which no SAR evaluation is needed, 47 CFR 1.1307(b)(3)(i)(B) [LAW]');
const pth = (cm, G = .915) => { const e = 2040 * G, x = -log(60 / (e * Math.sqrt(G))); return e * (cm / 20) ** x; };
console.log(`check against the FCC's own example row for 835 MHz (9 25 44 66 90 at 5 to 25 mm): ${[.5, 1, 1.5, 2, 2.5].map(d => R(pth(d, .835), 0)).join(' ')}`);
for (const cm of [.5, 1, 1.5, 2, 2.5, 5, 20]) console.log(`915 MHz, ${cm} cm from antenna to body: ${R(pth(cm))} mW time-averaged; share of the clock a radio may talk: 22 dBm ${R(Math.min(100, 100 * pth(cm) / mW(22)))}%, 17 dBm ${R(Math.min(100, 100 * pth(cm) / mW(17)))}%, 14 dBm ${R(Math.min(100, 100 * pth(cm) / mW(14)))}%`);

H('8. Time on air, Semtech formula, 16-symbol preamble, header and CRC on [PHYS]');
const toa = (B, sf, bw, cr, pre = 16) => { const Ts = 2 ** sf / bw, DE = Ts >= 16 ? 1 : 0; return (pre + 4.25 + 8 + Math.max(0, Math.ceil((8 * B - 4 * sf + 44) / (4 * (sf - 2 * DE))) * (cr + 4))) * Ts; };
console.log(`check: 10 bytes, SF11, 125 kHz, 4/5, preamble 8 = ${R(toa(10, 11, 125, 1, 8), 3)} ms (a published calculator says 577.536)`);
// 200 plain characters. Light frame: 16 header + ~6 wrapping. Reticulum: LXMF adds 111; then padding, 16 IV, 32 seal, 32 key, 19 header [my reckoning]; two radio frames.
const light = 222, plain = 200 + 111, ret = (Math.floor(plain / 16) + 1) * 16 + 16 + 32 + 32 + 19;
const air = {};
for (const [n, sf, bw, cr] of sets) {
  const a = toa(light, sf, bw, cr), b = toa(255, sf, bw, cr) + toa(ret - 254 + 1, sf, bw, cr);
  air[n[0]] = [a, b];
  console.log(`${n}: raw ${R(sf * bw / 2 ** sf * 4 / (4 + cr) * 1000, 0)} bit/s; ${light}-byte frame ${R(a, 0)} ms; Reticulum-sized ${ret} bytes in two frames ${R(b, 0)} ms`);
}

H('9. How many staves in one park on ONE channel');
console.log('pure ALOHA: share of the clock that carries good messages = G e^(-2G), best 18.4% at G = 0.5; first-try success = e^(-2G)');
for (const G of [.05, .1, .18, .25, .5]) console.log(`  air busy ${R(G * 100, 0)}%: a message gets through first time ${R(100 * Math.exp(-2 * G), 0)}%`);
console.log('[GUESS] sober ceiling 10% busy; each staff sends 6 messages of 200 characters an hour; relays = how many times in all a message is sent');
for (const k of ['A', 'B', 'C']) for (const rel of [1, 3, 6]) console.log(`  setting ${k}, sent ${rel}x: ${Math.floor(.1 * 3600e3 / (air[k][0] * 6 * rel))} staves (light frame), ${Math.floor(.1 * 3600e3 / (air[k][1] * 6 * rel))} (Reticulum-sized)`);

H('10. Range between two people, reckoned (not measured)');
const B = 150, M = 25;
console.log(`[GUESS] budget ${B} dB (setting A) less ${M} dB kept back for two bodies, fading and a poor antenna = ${B - M}`);
const two = (L, a, b) => 10 ** ((L + 20 * log(a * b)) / 40);
for (const [a, b] of [[1, 1], [1.5, 1.5], [2.5, 1.5], [2.5, 2.5]]) console.log(`open flat field, plane-earth, ${a} and ${b} m: ${R(two(B - M, a, b) / 1000, 2)} km`);
console.log(`raising one antenna 1.5 to 2.5 m = ${R(20 * log(2.5 / 1.5))} dB = ${R(10 ** (20 * log(2.5 / 1.5) / 40), 2)} times the range; both = ${R(10 ** (40 * log(2.5 / 1.5) / 40), 2)} times`);
const PL1 = fspl(.001);
for (const n of [3, 3.5, 4]) console.log(`town, log-distance n = ${n}: ${R(10 ** ((B - M - PL1) / (10 * n)), 0)} m with setting A; ${R(10 ** ((B - M - 10 - PL1) / (10 * n)), 0)} m with setting B; ${R(10 ** ((B - M - 23.2 - PL1) / (10 * n)), 0)} m with A at the 15.249 whisper`);
const Am = 26.5, g = .17; let d = 1; while (40 * log(d) - 20 * log(2.25) + Am * (1 - Math.exp(-d * g / Am)) < B - M) d++;
console.log(`woods, plane-earth plus ITU-R P.833 (0.17 dB/m, at most 26.5 dB): ${d} m with setting A`);

H('11. What the stick is made of');
const a = .011, k = 1.8412 / a;
console.log(`aluminium tube, 22 mm bore: waves below ${R(k * C / 2 / Math.PI / 1e9)} GHz die inside it; at 915 MHz ${R(8.686 * Math.sqrt(k * k - (2 * Math.PI / lam(915)) ** 2) / 100)} dB lost for each centimetre in from an open end`);
for (const s of [7000, 13000]) { const sk = 1 / Math.sqrt(Math.PI * 915e6 * 4e-7 * Math.PI * s); console.log(`carbon fibre at ${s} S/m: skin depth ${R(sk * 1000, 2)} mm; a 1 mm unbroken sheet blocks about ${R(20 * log(1 + 377 * s * .001 / 2), 0)} dB or more`); }
const loss = (e, t, cm) => 8.686 * Math.PI * t * Math.sqrt(e) / lam(915) * cm / 100;
console.log(`1 cm of wood around the antenna [GUESS for the wood]: dry (2, 0.05) ${R(loss(2, .05, 1), 2)} dB; wet through (10, 0.3) ${R(loss(10, .3, 1), 2)} dB. The bigger harm is going off tune.`);
console.log(`ground [GUESS: damp soil, 20 and 0.1 S/m]: ${R(8.686 * .1 * 377 / 2 / Math.sqrt(20), 0)} dB for each metre of soil the wave must cross`);
for (const s of [1, 2, 4, 8.2]) console.log(`antenna ${s} cm from a big metal sheet and along it: field ${R(20 * log(2 * Math.sin(2 * Math.PI * s / 100 / lam(915))))} dB against open air for the same current (mismatch comes on top)`);
console.log(`hand-held microphones at 915 MHz (ECC Report 286 fits): mean ${R(.0025 * 915 - 13.622)} dBd, worst way round ${R(.0028 * 915 - 37.63)} dBd`);
