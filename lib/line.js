// The line: one character through time. Each entry is chained to the one before by its hash, so none can be changed or dropped quietly.
//   begun | condensed (the memory was cut down to a summary) | model changed | branched | word (something the author sets down)
// Each moment also has a throw of the six dice, from the first beacon number after it. It is the flavour of the moment and measures nothing.
import { sha256, canonical } from './sha256.js'
import { D, KEYS } from './sphere.js'
import { face, iso, roundAt, roundTime } from './record.js'
export const KINDS = ['begun', 'condensed', 'model changed', 'branched', 'word']
const hashOf = (e) => { const { hash, ...rest } = e; return sha256(canonical(rest)) }
const dice = (rand, bind) => { const f = {}; KEYS.forEach((k) => { f[k] = face(rand, bind, 1, D[k].die) }); return f }
const highest = (f) => KEYS.slice().sort((a, b) => f[b] / D[b].die - f[a] / D[a].die || KEYS.indexOf(a) - KEYS.indexOf(b))[0]
const bindOf = (start, e) => sha256(`${start}|line|${e.n}|${e.at}|${e.kind}`)
export async function addEntry(line, start, facts, beaconOf) {
  if (!KINDS.includes(facts.kind)) throw new Error('no such kind'); const n = line.length + 1, at = iso(Date.parse(facts.at) / 1000), round = roundAt(Math.ceil(Date.parse(at) / 1000)), b = await beaconOf(round), e = { n, ...facts, at, round, randomness: b.randomness }
  e.faces = dice(b.randomness, bindOf(start, e)); e.angel = Object.values(e.faces).reduce((x, y) => x + y, 0); e.lead = highest(e.faces); e.prev = line.length ? line.at(-1).hash : start; e.hash = hashOf(e); line.push(e); return e }
export function checkLine(line, start) { const o = []; let prev = start, last = 0
  line.forEach((e, i) => { const t = Date.parse(e.at); if (e.n !== i + 1) o.push(`${i + 1}: number`); if (e.prev !== prev) o.push(`${e.n}: the chain is broken`); if (hashOf(e) !== e.hash) o.push(`${e.n}: changed after it was written`); if (t < last) o.push(`${e.n}: out of order`)
    if (e.round !== roundAt(Math.ceil(t / 1000)) || roundTime(e.round) * 1000 < t) o.push(`${e.n}: wrong round`); if (canonical(dice(e.randomness, bindOf(start, e))) !== canonical(e.faces) || highest(e.faces) !== e.lead) o.push(`${e.n}: the dice`); prev = e.hash; last = t }); return o }
