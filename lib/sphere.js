// The Creator Sphere: six dice thrown until a circle holds exactly 360 degrees. Pure arithmetic: no page, no clock, no dice.
// Where each rule was read is in PROTOCOL.md, section 3. SHEET = the designer's World Egg sheets; CORE = Core Rules 1.0;
// QS = Dice Make Games quick start; RPG = Dice Godz RPG quick-start guide; DRAFT = the studio's reading.
import { PHENOMENA, GHOST } from './phenomena.js'
import { LETTERS, WORDS } from './words.js'
export const FULL = 360
export const DICE = [
  { key: 'fire', name: 'Fire', die: 4, ability: 'Attack', opulence: 'Fame', sense: 'Sight', color: '#e2553a' },
  { key: 'earth', name: 'Earth', die: 6, ability: 'Defense', opulence: 'Beauty', sense: 'Smell', color: '#6f9a4b' },
  { key: 'air', name: 'Air', die: 8, ability: 'Speed', opulence: 'Strength', sense: 'Touch', color: '#8fd3e8' },
  { key: 'chaos', name: 'Chaos', die: 10, ability: 'Ego', opulence: 'Knowledge', sense: 'Mind', color: '#b45ad6' },
  { key: 'ether', name: 'Ether', die: 12, ability: 'Range', opulence: 'Renunciation', sense: 'Sound', color: '#7a6cf0' },
  { key: 'water', name: 'Water', die: 20, ability: 'Mana', opulence: 'Wealth', sense: 'Taste', color: '#3f86d8' },
]
export const KEYS = DICE.map((d) => d.key), D = Object.fromEntries(DICE.map((d) => [d.key, d])), SIX = 60
export const newSphere = () => ({ throws: [], total: 0 })
export const left = (s) => FULL - s.total
export const full = (s) => s.total === FULL
// SHEET: a throw that would pass 360 counts for nothing, whole, and its dice are ghost dice (QS: "those dice go into your ghost dice pool").
export function addThrow(s, faces, more = {}) {
  if (full(s)) throw new Error('The circle is full.')
  const keys = KEYS.filter((k) => faces[k] !== undefined); if (!keys.length) throw new Error('Throw at least one die.')
  for (const k of keys) if (!Number.isInteger(faces[k]) || faces[k] < 1 || faces[k] > D[k].die) throw new Error(`${faces[k]} is not a face of a d${D[k].die}`)
  const angel = keys.reduce((a, k) => a + faces[k], 0), ghost = s.total + angel > FULL
  if (!ghost) s.total += angel
  s.throws.push({ n: s.throws.length + 1, faces: Object.fromEntries(keys.map((k) => [k, faces[k]])), angel, ghost, end: s.total, letter: ghost ? null : letterAt(s.total), ...more })
  return s
}
// Which dice the protocol throws next (DRAFT). All six while at least 33 degrees are left (33 is what six dice show on
// average), so a ghost can come. Below that, the biggest dice first, as many as could all show their top face and still
// fit. When even the d4 might not fit, the d4 alone.
export function nextDice(l) { if (l >= 33) return KEYS.slice(); const out = []; for (const k of KEYS.slice().reverse()) if (D[k].die <= l) { out.unshift(k); l -= D[k].die } return out.length ? out : ['fire'] }
// The circle is also a wheel of 24 letters, A to X, 15 degrees each. A throw's letter is the sector its last degree closes.
export const letterAt = (deg) => LETTERS[Math.ceil(deg / 15) - 1]

export function read(s) {
  if (!full(s)) throw new Error('The circle is not full.')
  const kept = s.throws.filter((t) => !t.ghost), n = kept.length, el = {}
  for (const d of DICE) { const T = kept.reduce((a, t) => a + (t.faces[d.key] || 0), 0), P = n * d.die; el[d.key] = { T, P, share: T / P } } // SHEET: "T / P = % of total possible", P = kept throws x die
  const opulence = KEYS.reduce((a, k) => a + el[k].share, 0) // SHEET: OPULENCE, the six shares added
  for (const k of KEYS) { el[k].essential = el[k].share / opulence; el[k].score = Math.round(42 * el[k].essential) } // SHEET: "Essential %", then =Round(42*X)
  const lead = KEYS.slice().sort((a, b) => el[b].share - el[a].share || KEYS.indexOf(a) - KEYS.indexOf(b))
  const karma = FULL / (n * SIX) // SHEET: KARMA = 360 / total possible
  const points = Math.round(karma * 10) // RPG: Karma divided by ten gives the Opulence Points
  // phenomenon (DRAFT): the elements above one sixth, two at least and five at most
  let own = lead.filter((k) => el[k].essential > 1 / 6); if (own.length < 2) own = lead.slice(0, 2); own = own.slice(0, 5)
  const bonus = Object.fromEntries(KEYS.map((k) => [k, 0])); for (let i = 0; i < points; i++) bonus[own[i % own.length]]++ // DRAFT: given in turn, first element first
  const score = Object.fromEntries(KEYS.map((k) => [k, el[k].score + bonus[k]])), id = KEYS.filter((k) => own.includes(k)), p = PHENOMENA[id.join('+')]
  return { kept: n, ghosts: s.throws.length - n, elements: el, opulence, karma, points, bonus, score, lead, actions: Math.floor((score.fire + score.air) / 2), phenomenon: { no: p[0], name: p[1], of: id }, name: surname(s, lead),
    quests: s.throws.filter((t) => t.ghost).flatMap((t) => KEYS.filter((k) => t.faces[k]).map((k) => ({ throw: t.n, el: k, face: t.faces[k], imbalance: GHOST[k][0], quest: GHOST[k][1] }))) }
}
// The surname. For each of the two leading elements: find the kept throw where its die stood highest (the first, if two are
// alike), take that throw's letter, and take the word that stands at that letter in that element's list.
export function surname(s, lead) {
  const half = (k) => { const t = s.throws.filter((x) => !x.ghost && x.faces[k]).reduce((a, b) => (b.faces[k] > a.faces[k] ? b : a)); return { el: k, throw: t.n, face: t.faces[k], end: t.end, letter: t.letter, word: WORDS[k][LETTERS.indexOf(t.letter)] } }
  const a = half(lead[0]), b = half(lead[1]); return { surname: a.word + b.word.toLowerCase(), halves: [a, b] }
}
