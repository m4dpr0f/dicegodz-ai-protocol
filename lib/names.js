// One throw, many languages. The dice give two elements and two sectors of the wheel: that is the same in every language. A language
// file turns the pair into a name and the sheet into sentences. The seal under a name is the same whatever language it is read in.
export const LANGS = ['en', 'es', 'fr', 'de', 'pt', 'it', 'ja', 'ko', 'zh', 'ru', 'hi', 'ar']
export const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWX'
export const fill = (t, v = {}) => t.replace(/\{(\w+)\}/g, (m, k) => (v[k] === undefined ? m : String(v[k])))
export const wordAt = (L, el, letter) => L.words[el][LETTERS.indexOf(letter)]
export function nameIn(L, halves) { const a = wordAt(L, halves[0].el, halves[0].letter); let b = wordAt(L, halves[1].el, halves[1].letter); if (L.lowerB) b = b.toLowerCase(); return fill(L.join, { a, b }) }
export const coordinates = (halves) => halves.map((h) => `${h.el} ${LETTERS.indexOf(h.letter) + 1}/24`).join(' + ')
// what a language file must have: the same keys, the same {places}, 24 different words for each element
export function faults(L, EN) { const o = [], ph = (t) => (t.match(/\{\w+\}/g) || []).sort().join()
  for (const k in EN.S) if (typeof L.S[k] !== 'string' || !L.S[k].trim()) o.push('S.' + k + ' missing'); else if (ph(L.S[k]) !== ph(EN.S[k])) o.push('S.' + k + ' places differ')
  for (const k in EN.checks) if (!L.checks[k]) o.push('checks: ' + k); for (const g of ['elements', 'abilities']) for (const k in EN[g]) if (!L[g][k]) o.push(g + '.' + k)
  for (const k in EN.words) { const w = L.words[k] || []; if (w.length !== 24) o.push(`words.${k}: ${w.length}`); if (new Set(w).size !== w.length) o.push(`words.${k}: a word twice`); if (w.some((x) => /[<>&"{}]/.test(x) || !x.trim() || x !== x.normalize('NFC'))) o.push(`words.${k}: bad characters`) }
  const all = Object.values(L.words).flat(); if (new Set(all).size !== all.length) o.push('a word in two elements: ' + all.filter((x, i) => all.indexOf(x) !== i).join(', '))
  if (!/\{a\}/.test(L.join) || !/\{b\}/.test(L.join)) o.push('join'); return o }
