// From an announcement and a public beacon to a finished record, and back again: the same function makes a record and checks one.
import { sha256, canonical } from './sha256.js'
import { D, KEYS, newSphere, addThrow, nextDice, left, full, read } from './sphere.js'
export const PROTOCOL = 'Dice Godz Agentic Authorship Protocol', VERSION = '1.0.0'
// drand "quicknet": a number nobody can know before its time, made every three seconds by a league of separate organisations
export const BEACON = { name: 'drand quicknet', chain: '52db9ba70e0cc0f6eaf7803dd07447a1f5477735fd3f661792ba94600c84e971', genesis: 1692803367, period: 3 }
export const RELAYS = ['https://api.drand.sh', 'https://drand.cloudflare.com']
export const roundTime = (r) => BEACON.genesis + (r - 1) * BEACON.period // in seconds since 1970
export const roundAt = (sec) => Math.ceil((sec - BEACON.genesis) / BEACON.period) + 1
export const iso = (sec) => new Date(sec * 1000).toISOString()
export const roundUrl = (r, relay = RELAYS[0]) => `${relay}/${BEACON.chain}/public/${r}`
export const announcementHash = (a) => sha256(canonical(a))
// one face: the first 32 bits of SHA-256( beacon | announcement | throw | die | try ), taken fairly (a value past the last whole
// multiple of the die is thrown away and the next try used)
export function face(randomness, aHash, n, sides) {
  const top = Math.floor(4294967296 / sides) * sides
  for (let i = 0; ; i++) { const v = parseInt(sha256(`${randomness}|${aHash}|${n}|d${sides}|${i}`).slice(0, 8), 16); if (v < top) return (v % sides) + 1 }
}
// Throw 1 uses the announced round, throw 2 the next, and so on: one beacon number for each throw, so each throw has a moment of its own.
export async function roll(a, beaconOf) {
  const h = announcementHash(a), s = newSphere(), rounds = []
  while (!full(s)) {
    if (s.throws.length > 400) throw new Error('too many throws')
    const n = s.throws.length + 1, round = a.firstRound + n - 1, b = await beaconOf(round), dice = nextDice(left(s))
    rounds.push({ round, randomness: b.randomness, signature: b.signature })
    addThrow(s, Object.fromEntries(dice.map((k) => [k, face(b.randomness, h, n, D[k].die)])), { round, at: iso(roundTime(round)) })
  }
  const round = a.firstRound + s.throws.length, b = await beaconOf(round), n = s.throws.length + 1 // the last throw of all: Order and Coin, outside the circle
  rounds.push({ round, randomness: b.randomness, signature: b.signature })
  return { rounds, throws: s.throws, last: { round, at: iso(roundTime(round)), order: face(b.randomness, h, n, 100), coin: face(b.randomness, h, n, 2) }, result: read(s) }
}
export const seal = (r) => { const { seal: _, ...rest } = r; return sha256(canonical(rest)) }
// ---- checking. Every check says what it looked at; "outside" checks need the network and are given as functions.
const hexBytes = (h) => Uint8Array.from(h.match(/../g).map((x) => parseInt(x, 16)))
const digest = async (bytes) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map((x) => x.toString(16).padStart(2, '0')).join('')
export async function verify(r, { beacon, issue } = {}) {
  const out = [], say = (what, ok, note = '') => out.push({ what, ok, note })
  say('The record says which protocol made it', r.protocol === PROTOCOL && /^\d+\.\d+\.\d+$/.test(r.version || ''), `${r.protocol} ${r.version}`)
  say('The seal matches the record', seal(r) === r.seal, r.seal && r.seal.slice(0, 12))
  if (r.source === 'own dice') {
    const s = newSphere(); let ok = true; try { for (const t of r.throws) addThrow(s, t.faces, { at: t.at }) } catch { ok = false }
    say('The faces fill the circle to exactly 360 degrees', ok && full(s)); if (ok && full(s)) say('Scores and name follow from the faces', canonical(read(s)) === canonical(r.result))
    say('The throws themselves', null, 'thrown by hand and reported by the thrower: nobody else can check them'); return out
  }
  say('The announcement matches its hash', announcementHash(r.announcement) === r.announcementHash)
  let bad = 0; for (const b of r.rounds) if (await digest(hexBytes(b.signature)) !== b.randomness) bad++
  say('Each beacon number is the hash of its own signature', !bad, `${r.rounds.length} rounds`)
  const by = Object.fromEntries(r.rounds.map((b) => [b.round, b])); let again = null
  try { again = await roll(r.announcement, async (n) => { if (!by[n]) throw new Error('round missing'); return by[n] }) } catch { /* told below */ }
  say('The same faces fall again from the same numbers', !!again && canonical(again.throws) === canonical(r.throws) && canonical(again.last) === canonical(r.last), `${r.throws.length} throws and the last`)
  say('Scores and name follow from the faces', !!again && canonical(again.result) === canonical(r.result), again ? again.result.name.surname : '')
  say('The announcement gives a time before its first throw', Date.parse(r.announcement.written) < roundTime(r.announcement.firstRound) * 1000, `${r.announcement.written}, then ${iso(roundTime(r.announcement.firstRound))}`)
  if (beacon) for (const relay of RELAYS) { try { let wrong = 0; await Promise.all(r.rounds.map(async (b) => { const o = await beacon(roundUrl(b.round, relay)); if (o.randomness !== b.randomness || o.signature !== b.signature) wrong++ })); say(`The beacon numbers are the public ones (${relay})`, !wrong, wrong ? `${wrong} differ` : 'all alike') } catch (e) { say(`The beacon numbers are the public ones (${relay})`, null, 'could not ask: ' + e.message) } }
  if (issue && r.witness) { try { const o = await issue(r.witness.api), t = Date.parse(o.created_at) / 1000; say("GitHub's own clock puts the announcement before the first throw", t < roundTime(r.announcement.firstRound) && String(o.body).includes(r.announcementHash), `${o.created_at}, ${Math.round(roundTime(r.announcement.firstRound) - t)} seconds before`) } catch (e) { say("GitHub's own clock puts the announcement before the first throw", null, 'could not ask: ' + e.message) } }
  return out
}
