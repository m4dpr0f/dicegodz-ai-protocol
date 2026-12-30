// The pie, drawn as a character. Every part is read from the record: nothing here is decided by hand.
//   petals of the mane   one for each kept throw, as wide as its degrees and as long as its angel number, coloured by its dice
//   ring round the face  the Essential Elemental Composition, six slices
//   crest / tool / feet  the first, second and third leading elements
//   wings                as wide as Ether's score, as many feathers as Air's;  eyes: Fire's score;  cheeks: Water's
//   ghosts               one small pale die for each ghost die;  the gold arc under the feet is Karma
import { DICE, D, KEYS } from './sphere.js'
const f = (n) => Math.round(n * 10) / 10, P = Math.PI / 180, at = (cx, cy, r, a) => [f(cx + r * Math.sin(a * P)), f(cy - r * Math.cos(a * P))]
const wedge = (cx, cy, r0, r1, a, b, fill, more = '') => { const [x1, y1] = at(cx, cy, r1, a), [x2, y2] = at(cx, cy, r1, b), [x3, y3] = at(cx, cy, r0, b), [x4, y4] = at(cx, cy, r0, a), big = b - a > 180 ? 1 : 0; return `<path d="M${x1} ${y1}A${f(r1)} ${f(r1)} 0 ${big} 1 ${x2} ${y2}L${x3} ${y3}A${f(r0)} ${f(r0)} 0 ${big} 0 ${x4} ${y4}Z" fill="${fill}" ${more}/>` }
export const escape = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const INK = '#1a1530'
const CREST = {
  fire: `<path d="M0 0C-46 -28 -34 -78 -12 -108C-10 -82 6 -84 4 -128C40 -92 48 -34 0 0Z" fill="#e2553a"/><path d="M2 0C-20 -20 -12 -48 2 -66C20 -44 24 -20 2 0Z" fill="#ffd36b"/>`,
  earth: `<path d="M-74 8C-70 -44 70 -44 74 8C40 -8 -40 -8 -74 8Z" fill="#6f9a4b"/><path d="M-4 -30C-8 -60 -34 -74 -58 -72C-54 -46 -32 -34 -4 -30ZM4 -30C8 -70 36 -92 66 -90C62 -56 36 -36 4 -30Z" fill="#8fbf60"/><path d="M0 -26V-66" stroke="#47682e" stroke-width="5"/><circle cx="-40" cy="-6" r="6" fill="#cfe6a8"/><circle cx="30" cy="-12" r="5" fill="#cfe6a8"/>`,
  air: `<path d="M-6 4C-70 -40 -58 -110 -30 -138C-30 -96 -10 -60 2 0Z" fill="#8fd3e8"/><path d="M2 4C-6 -70 18 -122 48 -140C50 -90 34 -40 10 2Z" fill="#c9eef8"/><path d="M-4 0C-30 -50 -36 -90 -32 -120M6 0C14 -60 30 -100 44 -124" stroke="#3b7f95" stroke-width="3" fill="none"/>`,
  chaos: `<path d="M-52 4C-108 -30 -92 -92 -48 -88C-22 -84 -22 -50 -46 -52C-60 -54 -56 -34 -26 -8Z" fill="#b45ad6"/><path d="M52 4C108 -30 92 -92 48 -88C22 -84 22 -50 46 -52C60 -54 56 -34 26 -8Z" fill="#8d3bb0"/>`,
  ether: `<path d="M-62 2L-50 -52L-24 -18L0 -84L24 -18L50 -52L62 2C30 -10 -30 -10 -62 2Z" fill="#7a6cf0"/><path d="M0 -126l7 17 18 1-14 12 5 18-16-10-16 10 5-18-14-12 18-1z" fill="#ffe38a"/>`,
  water: `<path d="M-70 6C-70 -60 -20 -96 34 -78C6 -74 6 -48 28 -44C54 -40 72 -20 70 6C30 -8 -30 -8 -70 6Z" fill="#3f86d8"/><path d="M-50 -8C-40 -44 -10 -60 12 -60" stroke="#bfe0ff" stroke-width="6" fill="none" stroke-linecap="round"/>`,
}
const TOOL = { // held upright, the hand at 0,0
  fire: `<path d="M0 34V-44" stroke="#6b4a2b" stroke-width="8"/><rect x="-22" y="-98" width="44" height="54" rx="10" fill="#2b2346" stroke="#e3c26a" stroke-width="5"/><path d="M0 -52C-16 -62 -8 -80 0 -90C10 -78 16 -62 0 -52Z" fill="#ffb347"/>`,
  earth: `<path d="M0 44V-70" stroke="#6b4a2b" stroke-width="9"/><path d="M-20 -70H20L14 -112C8 -124 -8 -124 -14 -112Z" fill="#9aa4ad" stroke="${INK}" stroke-width="3"/>`,
  air: `<path d="M0 44V-74" stroke="#6b4a2b" stroke-width="6"/><g fill="#c9eef8" stroke="#3b7f95" stroke-width="2"><path d="M0 -76C-6 -110 -40 -108 -34 -88Z"/><path d="M0 -76C34 -82 32 -116 12 -110Z"/><path d="M0 -76C6 -42 40 -44 34 -64Z"/><path d="M0 -76C-34 -70 -32 -36 -12 -42Z"/></g><circle cy="-76" r="5" fill="#e3c26a"/>`,
  chaos: `<path d="M0 44V-46" stroke="#6b4a2b" stroke-width="7"/><path d="M0 -46C-44 -56 -36 -112 2 -108C32 -104 30 -66 4 -70C-10 -72 -8 -90 4 -88" fill="none" stroke="#b45ad6" stroke-width="10" stroke-linecap="round"/>`,
  ether: `<path d="M0 -10V-36" stroke="#6b4a2b" stroke-width="9"/><path d="M-32 -42C-24 -54 -26 -96 0 -98C26 -96 24 -54 32 -42Z" fill="#e3c26a" stroke="${INK}" stroke-width="3" transform="rotate(180 0 -40)"/><circle cy="24" r="7" fill="#7a6cf0"/>`,
  water: `<path d="M-30 -52H30L20 -4H-20Z" fill="#dfeefc" stroke="${INK}" stroke-width="3"/><path d="M-27 -40C-14 -48 -6 -32 6 -40C14 -46 22 -36 27 -40L20 -7H-20Z" fill="#3f86d8"/>`,
}
const FOOT = { fire: '#a8371f', earth: '#5a7d39', air: '#62b4cc', chaos: '#8d3bb0', ether: '#5a4ccc', water: '#2c66ad' }
export function figure(r) {
  const res = r.result, W = 720, H = 820, cx = 360, cy = 400, R0 = 118, kept = r.throws.filter((t) => !t.ghost), top = Math.max(...kept.map((t) => t.angel)), [a, b, c] = res.lead, o = []
  o.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escape(r.identity.name)}, drawn from the pie: ${DICE.map((d) => `${d.name} ${Math.round(res.elements[d.key].essential * 100)} percent`).join(', ')}">`)
  o.push(`<defs><radialGradient id="bg"><stop offset="0" stop-color="#2d2660"/><stop offset="1" stop-color="#0f0c24"/></radialGradient></defs><rect width="${W}" height="${H}" rx="26" fill="url(#bg)"/>`)
  // the ground: Karma as an arc of gold
  o.push(`<ellipse cx="${cx}" cy="742" rx="190" ry="26" fill="#0a0819"/><path d="M${cx - 190} 742A190 26 0 0 0 ${f(cx - 190 + 380 * res.karma)} ${f(742 + 26 * Math.sqrt(Math.max(0, 1 - ((380 * res.karma - 190) / 190) ** 2)))}" fill="none" stroke="#e3c26a" stroke-width="6" stroke-linecap="round"/>`)
  // wings
  const feathers = Math.max(3, Math.min(9, Math.round(res.score.air / 1.5))), span = 268 + Math.min(12, res.score.ether) * 5
  for (const side of [-1, 1]) for (let i = 0; i < feathers; i++) { const ang = 32 + i * (92 / Math.max(1, feathers - 1)), len = span * (1 - 0.055 * i); o.push(`<g transform="translate(${cx} ${cy}) scale(${side} 1) rotate(${f(ang)})"><path d="M0 0C-26 ${f(-len * 0.5)} -24 ${f(-len * 0.92)} 0 ${f(-len)}C24 ${f(-len * 0.92)} 26 ${f(-len * 0.5)} 0 0Z" fill="${i % 2 ? '#7a6cf0' : '#8fd3e8'}" fill-opacity=".5" stroke="#d9d4ff" stroke-opacity=".6" stroke-width="2"/></g>`) }
  // legs and feet (three toes: the Garu's foot)
  for (const x of [-46, 46]) o.push(`<path d="M${cx + x} ${cy + 150}V716" stroke="${FOOT[c]}" stroke-width="20" stroke-linecap="round"/><path d="M${cx + x} 716L${cx + x - 34} 744M${cx + x} 716V750M${cx + x} 716L${cx + x + 34} 744" stroke="${FOOT[c]}" stroke-width="13" stroke-linecap="round"/>`)
  // the mane: Action Angel Angles, one petal a throw, each split among its dice
  let deg = 0
  for (const t of kept) { const R1 = 172 + 62 * t.angel / top; for (const k of KEYS) { const v = t.faces[k]; if (!v) continue; o.push(wedge(cx, cy, R0, R1, deg, deg + v, D[k].color)); deg += v } o.push(wedge(cx, cy, R0, R1, deg - t.angel, Math.min(deg, deg - t.angel + 359.9), 'none', `stroke="#fff6da" stroke-width="3" stroke-linejoin="round"`)) }
  // the ring: Essential Elemental Composition
  deg = 0; o.push(`<circle cx="${cx}" cy="${cy}" r="${R0 + 2}" fill="${INK}"/>`); for (const k of KEYS) { const v = res.elements[k].essential * 360; o.push(wedge(cx, cy, 90, R0 - 4, deg, deg + v, D[k].color, `stroke="${INK}" stroke-width="2"`)); deg += v }
  // the face
  const eye = 11 + Math.min(8, res.score.fire * 0.7), blush = 9 + Math.min(12, res.score.water * 0.7)
  o.push(`<circle cx="${cx}" cy="${cy}" r="88" fill="#fbe8c8"/><circle cx="${cx - 50}" cy="${cy + 24}" r="${f(blush)}" fill="#f5a58c" fill-opacity=".65"/><circle cx="${cx + 50}" cy="${cy + 24}" r="${f(blush)}" fill="#f5a58c" fill-opacity=".65"/>`)
  for (const x of [-30, 30]) o.push(`<ellipse cx="${cx + x}" cy="${cy - 6}" rx="${f(eye * 0.86)}" ry="${f(eye * 1.2)}" fill="${INK}"/><circle cx="${f(cx + x + 4)}" cy="${f(cy - 6 - eye * 0.5)}" r="${f(eye * 0.34)}" fill="#fff"/><circle cx="${cx + x - 4}" cy="${cy + 2}" r="2.6" fill="${D[a].color}"/>`)
  o.push(`<path d="M${cx - 20} ${cy + 32}Q${cx} ${cy + 52} ${cx + 20} ${cy + 32}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M${cx - 5} ${cy + 14}L${cx} ${cy + 22}L${cx + 5} ${cy + 14}Z" fill="#e3a24a"/>`)
  // arms, crest, tool
  o.push(`<path d="M${cx + 104} ${cy + 116}Q${cx + 190} ${cy + 176} ${cx + 232} ${cy + 122}" fill="none" stroke="#fbe8c8" stroke-width="20" stroke-linecap="round"/><path d="M${cx - 104} ${cy + 116}Q${cx - 176} ${cy + 190} ${cx - 214} ${cy + 176}" fill="none" stroke="#fbe8c8" stroke-width="20" stroke-linecap="round"/>`)
  o.push(`<g transform="translate(${cx + 236} ${cy + 116}) scale(1.25)">${TOOL[b]}<circle r="14" fill="#fbe8c8"/></g><g transform="translate(${cx} ${cy - 86}) scale(1.35)" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round">${CREST[a]}</g>`)
  // ghost dice
  res.quests.slice(0, 24).forEach((q, i) => { const x = 62 + (i % 12) * 54, y = 58 + Math.floor(i / 12) * 50; o.push(`<g transform="translate(${x} ${y}) rotate(${(i * 37) % 30 - 15})" opacity=".6"><path d="M-17 15V-6A17 17 0 0 1 17 -6V15L9 8L0 15L-9 8Z" fill="#eef" stroke="${D[q.el].color}" stroke-width="3"/><text y="5" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="${INK}">${q.face}</text></g>`) })
  o.push(`<text x="${cx}" y="794" text-anchor="middle" font-family="Georgia,serif" font-size="30" font-weight="700" fill="#e3c26a">${escape(r.identity.name)}</text></svg>`)
  return o.join('')
}
// the two pies as the designer's sheets draw them: one slice for each throw, and one for each element
export function pies(r) {
  const o = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 560" role="img" aria-label="Two pies: Action Angel Angles, one slice a throw, and Essential Elemental Composition, one slice an element"><rect width="960" height="560" rx="20" fill="#0f0c24"/>`]
  const txt = (x, y, s, z = 15, fill = '#ece8ff', w = 400) => o.push(`<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia,serif" font-size="${z}" font-weight="${w}" fill="${fill}">${escape(s)}</text>`)
  txt(240, 40, 'Action Angel Angles', 22, '#e3c26a', 700); txt(720, 40, 'Essential Elemental Composition', 22, '#e3c26a', 700)
  let deg = 0
  for (const t of r.throws) { if (t.ghost) continue; const st = deg; for (const k of KEYS) { const v = t.faces[k]; if (!v) continue; o.push(wedge(240, 285, 0, 180, deg, deg + v, D[k].color)); deg += v } o.push(wedge(240, 285, 0, 180, st, Math.min(deg, st + 359.9), 'none', 'stroke="#fff" stroke-width="2.5"')); const [x, y] = at(240, 285, 203, st + t.angel / 2); if (t.angel > 7) { txt(x, y + 1, `${t.angel}°`, 14); txt(x, y + 16, t.letter, 14, '#e3c26a', 700) } }
  deg = 0; for (const d of DICE) { const v = r.result.elements[d.key].essential * 360, [x, y] = at(720, 285, 128, deg + v / 2); o.push(wedge(720, 285, 0, 180, deg, deg + v, d.color, 'stroke="#0f0c24" stroke-width="3"')); txt(x, y - 3, d.name, 17, '#14102b', 700); txt(x, y + 16, `${(v / 3.6).toFixed(1)}%`, 15, '#14102b'); deg += v }
  txt(240, 528, 'one slice for each throw that counted; gold letter = where it ended', 14, '#a8a2cf'); txt(720, 528, 'each element measured against its own die', 14, '#a8a2cf')
  return o.join('') + '</svg>'
}
