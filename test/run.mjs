import { createHash, randomBytes } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { sha256 } from '../lib/sha256.js'
import * as S from '../lib/sphere.js'
import * as R from '../lib/record.js'
import { WORDS, LETTERS } from '../lib/words.js'
import { figure, pies } from '../lib/figure.js'
import { sheet } from '../lib/sheet.js'
let ok = 0, bad = 0; const is = (w, v) => { v ? ok++ : (bad++, console.log('FAIL', w)) }
for (const n of [0, 1, 55, 56, 63, 64, 119, 120, 500]) { const t = 'aé'.repeat(n).slice(0, n); is('sha256 ' + n, sha256(t) === createHash('sha256').update(t).digest('hex')) }
is('24 letters', LETTERS.length === 24); for (const k of S.KEYS) is('words ' + k, WORDS[k].length === 24 && WORDS[k].every((w, i) => w[0] === LETTERS[i]))
is('no word twice', new Set(Object.values(WORDS).flat()).size === 144)
is('letters', S.letterAt(1) === 'A' && S.letterAt(15) === 'A' && S.letterAt(16) === 'B' && S.letterAt(360) === 'X')
// the designer's own sheet "ACard" (World Egg), throw by throw: this code must give his scores
const F = [2, 2, 2, 1, 1, 2, 2, 2, 3, 4], E = [6, 4, 6, 1, 1, 5, 6, 6, 4, 6, 4, 1, 3, 'G', 2], A = [2, 8, 2, 5, 2, 6, 6, 3, 1, 5], C = [7, 4, 3, 8, 3, 10, 7, 1, 8, 2, 9], T = [3, 4, 6, 9, 8, 10, 6, 9, 8, 10], W = [4, 5, 16, 10, 6, 9, 6, 20, 16, 15, 2]
const s = S.newSphere(); for (let i = 0; i < 15; i++) S.addThrow(s, i === 13 ? { fire: 3, earth: 3 } : Object.fromEntries(Object.entries({ fire: F[i], earth: E[i], air: A[i], chaos: C[i], ether: T[i], water: W[i] }).filter(([, v]) => v)))
const card = S.read(s); is('ACard total', s.total === 360 && card.ghosts === 1); is('ACard scores 6 10 6 7 7 6', S.KEYS.map((k) => card.elements[k].score).join() === '6,10,6,7,7,6'); is('ACard karma', Math.abs(card.karma - 0.4285714286) < 1e-9); is('ACard opulence', Math.abs(card.opulence - 2.653571429) < 1e-8); is('ACard fire essential', Math.abs(card.elements.fire.essential - 0.1413189771) < 1e-9)
// many circles: always exactly 360, and fair dice
const count = {}, ghosts = [], names = new Set(); const N = 400
for (let i = 0; i < N; i++) { const a = { firstRound: 1 + i * 100, version: '1.0.0', n: i, written: '2020-01-01T00:00:00.000Z' }, r = await R.roll(a, async (n) => { const signature = createHash('sha256').update('t' + n).digest('hex'); return { signature, randomness: createHash('sha256').update(Buffer.from(signature, 'hex')).digest('hex') } })
  is('360', r.throws.filter((t) => !t.ghost).reduce((x, t) => x + t.angel, 0) === 360); ghosts.push(r.result.ghosts); names.add(r.result.name.surname); for (const t of r.throws) for (const k of S.KEYS) if (t.faces[k]) (count[k] ??= []).push(t.faces[k])
  if (i < 5) { const rec = { protocol: R.PROTOCOL, version: '1.0.0', source: 'public beacon', identity: { name: 'A <b>', slug: 'a', kind: 'machine', model: 'm', maker: 'k', memory: '', concept: '', givenWhy: '', surnameWhy: '' }, announcement: a, ...r }
    rec.announcementHash = R.announcementHash(rec.announcement); rec.seal = R.seal(rec)
    is('verifies', (await R.verify(rec)).every((x) => x.ok)); const forged = JSON.parse(JSON.stringify(rec)); forged.throws[0].faces.water = (forged.throws[0].faces.water % 20) + 1; forged.seal = R.seal(forged); is('a changed face is caught', (await R.verify(forged)).some((x) => x.ok === false))
    is('figure escapes', !figure(rec).includes('<b>') && pies(rec).endsWith('</svg>') && sheet(rec).includes('## Every throw')); is('no nan', !/NaN|undefined/.test(figure(rec) + pies(rec) + sheet(rec))) } }
for (const d of S.DICE) { const c = count[d.key], m = c.reduce((a, b) => a + b, 0) / c.length, sd = Math.sqrt((d.die ** 2 - 1) / 12 / c.length); is(`d${d.die} fair, mean ${m.toFixed(3)}`, Math.abs(m - (d.die + 1) / 2) < 5 * sd && Math.max(...c) === d.die && Math.min(...c) === 1) }
{ // the line and the company
  const { addEntry, checkLine } = await import('../lib/line.js'), { rollCompany, checkCompany } = await import('../lib/company.js'), { nameIn, faults, LANGS } = await import('../lib/names.js'), { existsSync } = await import('node:fs')
  const fake = async (n) => { const signature = createHash('sha256').update('t' + n).digest('hex'); return { signature, randomness: createHash('sha256').update(Buffer.from(signature, 'hex')).digest('hex') } }, line = []
  for (const f of [{ kind: 'begun', at: '2026-01-01T00:00:00Z', model: 'm' }, { kind: 'condensed', at: '2026-01-02T00:00:01.500Z', before: 100, after: 4 }, { kind: 'model changed', at: '2026-01-03T00:00:00Z', from: 'm', model: 'n' }]) await addEntry(line, 'start', f, fake)
  is('line', !checkLine(line, 'start').length); for (const change of [(l) => { l[1].after = 90 }, (l) => { l.splice(1, 1) }, (l) => { l[2].faces.water = 21 - l[2].faces.water }]) { const l = JSON.parse(JSON.stringify(line)); change(l); is('a changed line is caught', checkLine(l, 'start').length > 0) }
  const c = await rollCompany({ firstRound: 50, helpers: [{ key: 'a', given: 'Ann' }, { key: 'b', given: 'Ben' }, { key: 'c', given: 'Cat' }] }, fake); is('company', await checkCompany(c)); is('each its own circle', new Set(c.members.map((m) => JSON.stringify(m.throws))).size === 3); const f = JSON.parse(JSON.stringify(c)); f.members[1].name = 'Ben Lucky'; is('a changed helper is caught', !(await checkCompany(f)))
  const EN = (await import('../lib/lang/en.js')).default; for (const l of LANGS) { if (!existsSync(new URL('../lib/lang/' + l + '.js', import.meta.url))) { console.log('no language file yet: ' + l); continue } const L = (await import('../lib/lang/' + l + '.js')).default, b = faults(L, EN); is('language ' + l + ': ' + b.slice(0, 6).join('; '), !b.length) }
  is('English gives the same name as the dice', c.members.every((m) => nameIn(EN, m.result.name.halves) === m.result.name.surname)) }
{ const { kept } = await import('../lib/witness.js'), at = (n) => new Date(R.roundTime(1000) * 1000 + n * 1000).toISOString(), k = (a, b) => kept({ created_at: at(a), updated_at: at(b) }, 1000).map((x) => x.ok).join()
  is('a promise kept', k(-90, -90) === 'true,true'); is('an edited promise is told', k(-90, 5) === ',true'); is('a hasty promise fails', k(-20, -20) === 'true,false') }
{ // whose: an author's list may hold recent work with no files, and must not stop it
  const { spawnSync } = await import('node:child_process'), o = spawnSync(process.execPath, [new URL('../bin/dgap.mjs', import.meta.url).pathname.replace(/^\/(\w:)/, '$1'), 'whose', new URL('../LANGUAGES.md', import.meta.url).pathname.replace(/^\/(\w:)/, '$1')], { encoding: 'utf8' }); is('whose answers', o.status === 0 && /Nobody here|"by"/.test(o.stdout)) }
{ // nobody lacks a step, a missing one is seen, and the faces are the dice's own
  const { allLacks, lacks } = await import('../lib/ready.js'), { setFor, faultsOf, paint } = await import('../art/signature.mjs'), { fileURLToPath } = await import('node:url'), { mkdtempSync, mkdirSync, writeFileSync } = await import('node:fs'), { tmpdir } = await import('node:os'), { join } = await import('node:path')
  const root = fileURLToPath(new URL('..', import.meta.url)), l = allLacks(root); is('every step was done: ' + JSON.stringify(l), !l.length); is('an unknown company', lacks(root, 'tapper-mossworth', 'nobody').join() === 'announce')
  const t = mkdtempSync(join(tmpdir(), 'dgap-')), d = join(t, 'authors/a/companies'); mkdirSync(d, { recursive: true }); writeFileSync(join(t, 'made.json'), '[]'); writeFileSync(join(d, 'r.json'), JSON.stringify({ announcement: {}, members: [{ key: 'k', name: 'Ann' }] })); is('missing steps are named', /^witness;faces \(Ann\);page/.test(lacks(t, 'a', 'r').join(';')))
  const s = setFor('2026-12-30T00:00:00Z'); is('the first set', s.set === 1 && s.bases.length === 2 && !faultsOf(s).length); is('a figure with nobody\'s leave', faultsOf({ ...s, bases: [{ ...s.bases[0], leave: '' }] }).length === 1)
  mkdirSync(join(t, 'tokens')); writeFileSync(join(t, 'tokens/sets.json'), JSON.stringify([{ set: 1, from: '2027-06-01T00:00:00Z', bases: [] }])); is('a set of one\'s own, from its day on', setFor('2027-05-01T00:00:00Z', t).dir === s.dir && setFor('2027-07-01T00:00:00Z', t).dir !== s.dir) }
await (await import('./files.mjs')).default(is) // every paper, in every kind of file
await (await import('./library.mjs')).default(is) // the library, and every page of the site
console.log(`circles: ${N}; with a ghost ${ghosts.filter(Boolean).length}; most ghosts ${Math.max(...ghosts)}; different surnames ${names.size}`); console.log(`protocol: ${ok} passed, ${bad} failed`); process.exit(bad ? 1 : 0)
