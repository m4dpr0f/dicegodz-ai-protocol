// The search, used by the pages and by the tests. Accents, the okina, apostrophes and capitals do not matter; a mark between words is a space.
const MARKS = /[\p{M}\u02bb\u02bc\u2018\u2019'`\u00b4]/gu, REST = /[^\p{L}\p{N}]+/gu
export const fold = (s) => s.normalize('NFD').replace(MARKS, '').toLowerCase().replace(/ς/g, 'σ').replace(REST, ' ')
// the same, one sign at a time, with where each came from: { t, at }
export function foldAt(s) { let t = '', i = 0; const at = []
  for (const c of s) { const f = c.normalize('NFD').replace(MARKS, '').toLowerCase().replace(/ς/g, 'σ').replace(REST, ' '); for (const x of f) { if (x === ' ' && t.endsWith(' ')) continue; t += x; for (let k = 0; k < x.length; k++) at.push(i) } i += c.length }
  return { t, at } }
// "lanterns" also finds "lantern", since a word is found by its beginning; words in quotation marks are left as they were typed
const one = (t, exact) => (!exact && t.length > 4 && /^\p{L}+[^s]s$/u.test(t) ? t.slice(0, -1) : t)
// what was typed, as words; "words in quotation marks" are one
export function terms(q) { const out = []; for (const m of String(q).slice(0, 200).matchAll(/["“”]([^"“”]+)["“”]|[^\s"“”]+/g)) { const f = one(fold(m[1] ?? m[0]).trim(), m[1]); if (f && !out.includes(f)) out.push(f) } return out.slice(0, 8) }
// a word is found where a word begins; one or two letters only as a whole word
const whole = (t) => ' ' + t + (t.length < 3 ? ' ' : '')
const count = (hay, t, inside) => { let n = 0, i = -1; const w = inside ? t : whole(t); while ((i = hay.indexOf(w, i + 1)) >= 0) n++; return n }
// the words found, in their sentence: { before, hit, after }
export function sentence(text, t, inside) { const f = foldAt(text), hay = ' ' + f.t + ' '; let i = hay.indexOf(inside ? t : whole(t)); if (i < 0) return null; if (inside) i--
  const a = f.at[Math.max(0, i)], last = f.at[Math.max(0, i) + t.length - 1]; let b = last + String.fromCodePoint(text.codePointAt(last)).length; while (b < text.length && /\p{M}/u.test(text[b])) b++
  let from = Math.max(...['. ', '! ', '? '].map((x) => text.lastIndexOf(x, a - 1) + 1), 0), to = Math.min(...['. ', '! ', '? '].map((x) => { const k = text.indexOf(x, b); return k < 0 ? text.length : k + 1 }))
  let pre = '', post = ''; if (a - from > 110) { const k = text.indexOf(' ', a - 100); from = k > 0 && k < a ? k : a - 100; pre = '… ' } if (to - b > 130) { const k = text.lastIndexOf(' ', b + 120); to = k > b ? k : b + 120; post = ' …' }
  return { before: pre + text.slice(from, a).trimStart(), hit: text.slice(a, b), after: text.slice(b, to).trimEnd() + post } }
// prepare(list, texts): list is [{ slug, title, about, by, kind, topics }], texts { slug: [[id, words], ...] } or nothing yet
export const prepare = (list, texts = {}) => list.map((p) => ({ slug: p.slug, f: [[60, p.title], [30, p.by || ''], [20, `${p.topics || ''} ${p.kind || ''}`], [10, p.about || '']].map(([w, x]) => [w, ' ' + fold(x) + ' ']), text: (texts[p.slug] || []).map(([id, words]) => ({ id, words, t: ' ' + fold(words) + ' ' })) }))
const near = (x, t) => (x.includes(` ${t} `) || x.includes(` ${t}s `) ? 1 : 1 / 3)
// A whole word counts three times what a word's beginning does: "lantern" is about lanterns before it is about Tern Lanterneddy.
// find(ready, typed, most) -> [{ slug, places, hits: [{ id, before, hit, after }] }], best first; every word typed must be somewhere in the paper
export function find(ready, q, most = 3) { const T = terms(q); if (!T.length) return ready.map((p) => ({ slug: p.slug, places: 0, hits: [] }))
  const go = (inside) => ready.map((p, order) => { let score = 0; const seen = new Map()
    for (const t of T) { let here = 0; for (const [w, x] of p.f) if (count(x, t, inside)) here += w * near(x, t); for (const b of p.text) { const n = count(b.t, t, inside); if (n) { const o = seen.get(b) || { n: 0, terms: [] }; o.n += near(b.t, t); o.terms.push(t); seen.set(b, o); here += Math.min(n, 3) * near(b.t, t) * (/^p-\d+$/.test(b.id) ? 1 : 4) } } if (!here) return null; score += Math.min(here, 100) }
    const all = [...seen], best = all.map((x, i) => [x, i]).sort((a, b) => b[0][1].terms.length - a[0][1].terms.length || Math.sign(b[0][1].n - a[0][1].n) || a[1] - b[1]).slice(0, most)
    return { slug: p.slug, order, score, places: all.length, hits: best.map(([[b, o]]) => ({ id: b.id, ...sentence(b.words, o.terms.sort((x, y) => y.length - x.length)[0], inside) })).filter((h) => h.hit) } }).filter(Boolean).sort((a, b) => b.score - a.score || a.order - b.order)
  const exact = go(false); return exact.length || T.every((t) => t.length < 3) ? exact : go(true) }
