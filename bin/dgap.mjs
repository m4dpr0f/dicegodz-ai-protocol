#!/usr/bin/env node
// Dice Godz Agentic Authorship Protocol, the hand tool. Node 20 or later, no dependencies.
//   node bin/dgap.mjs announce <slug> identity.json [--wait 300]   write authors/<slug>/announcement.json (nothing is thrown yet)
//   node bin/dgap.mjs witness  <slug> <issue url>                  note the public GitHub issue that holds the announcement's hash
//   node bin/dgap.mjs roll     <slug>                              after the announced time: throw, seal, write the sheet and the art
//   node bin/dgap.mjs hand     <slug> identity.json throws.json    a person's own dice: [{"fire":3,...}, ...]
//   node bin/dgap.mjs verify   [slug] [--offline]                  check one author, or all
//   node bin/dgap.mjs show     <slug>                              print the sheet
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import * as R from '../lib/record.js'
import { newSphere, addThrow, full, read } from '../lib/sphere.js'
import { figure, pies } from '../lib/figure.js'
import { sheet, signature } from '../lib/sheet.js'
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), [cmd, slug, ...rest] = process.argv.slice(2), dir = (s) => join(ROOT, 'authors', s)
const J = (p) => JSON.parse(readFileSync(p, 'utf8')), put = (p, v) => writeFileSync(p, typeof v === 'string' ? v : JSON.stringify(v, null, 2) + '\n')
const die = (m) => { console.error(m); process.exit(1) }, get = async (u) => { const r = await fetch(u, { headers: { accept: 'application/json', 'user-agent': 'dgap' }, signal: AbortSignal.timeout(15000) }); if (!r.ok) throw new Error(`${r.status} from ${new URL(u).host}`); return r.json() }
const okSlug = (s) => /^[a-z0-9][a-z0-9-]{0,60}$/.test(s || '') || die('A slug is small letters, digits and hyphens.')
// the code that will turn the numbers into dice and words is part of the promise
const RULES = ['sha256.js', 'words.js', 'phenomena.js', 'sphere.js', 'record.js'], rulesHash = () => createHash('sha256').update(RULES.map((f) => readFileSync(join(ROOT, 'lib', f), 'utf8').replace(/\r\n/g, '\n')).join('\n')).digest('hex')
const finish = (r) => { r.seal = R.seal(r); const d = dir(r.identity.slug); mkdirSync(d, { recursive: true }); put(join(d, 'record.json'), r); put(join(d, 'sheet.md'), sheet(r)); put(join(d, 'figure.svg'), figure(r)); put(join(d, 'pies.svg'), pies(r)); console.log(signature(r)) }
if (cmd === 'announce') {
  okSlug(slug); const d = dir(slug); if (existsSync(join(d, 'announcement.json'))) die('Already announced. A second roll is a new entry, never a change to this one.')
  const id = J(rest[0] || die('Which identity file?')), i = rest.indexOf('--wait'), wait = i > 0 ? Math.max(60, Number(rest[i + 1])) : 300, now = Math.floor(Date.now() / 1000)
  const a = { protocol: R.PROTOCOL, version: R.VERSION, slug, kind: id.kind, model: id.model, maker: id.maker, attempt: id.attempt, before: id.before, promise: id.promise, rules: rulesHash(), beacon: R.BEACON.chain, written: R.iso(now), firstRound: R.roundAt(now + wait) }
  mkdirSync(d, { recursive: true }); put(join(d, 'announcement.json'), JSON.parse(JSON.stringify(a))); console.log(`announcement ${R.announcementHash(a)}\nfirst throw at ${R.iso(R.roundTime(a.firstRound))}, round ${a.firstRound}`)
} else if (cmd === 'witness') {
  okSlug(slug); const m = /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/issues\/(\d+)$/.exec(rest[0] || '') || die('A GitHub issue address, please.')
  put(join(dir(slug), 'witness.json'), { url: m[0], api: `https://api.github.com/repos/${m[1]}/issues/${m[2]}` })
} else if (cmd === 'roll') {
  okSlug(slug); const d = dir(slug), a = J(join(d, 'announcement.json')), p = join(d, 'record.json'); if (existsSync(p)) die('Already rolled. The first roll stands.')
  if (a.rules !== rulesHash()) die('The rules have changed since the announcement.')
  if (Date.now() / 1000 < R.roundTime(a.firstRound)) die(`Not yet: the first throw is at ${R.iso(R.roundTime(a.firstRound))}.`)
  const got = await R.roll(a, async (n) => { for (let i = 0; ; i++) { try { return await get(R.roundUrl(n)) } catch (e) { if (i > 20) throw e; await new Promise((k) => setTimeout(k, 1500)) } } })
  const w = join(d, 'witness.json'); put(join(d, 'thrown.json'), { announcement: a, announcementHash: R.announcementHash(a), ...got, ...(existsSync(w) ? { witness: J(w) } : {}) })
  console.log(JSON.stringify({ throws: got.throws.length, name: got.result.name.surname, lead: got.result.lead, score: got.result.score, phenomenon: got.result.phenomenon.name, last: got.last }, null, 1)); console.log(`Now write authors/${slug}/identity.json and run: node bin/dgap.mjs seal ${slug}`)
} else if (cmd === 'seal') {
  okSlug(slug); const d = dir(slug), t = J(join(d, 'thrown.json')), id = J(join(d, 'identity.json')); finish({ protocol: R.PROTOCOL, version: t.announcement.version, source: 'public beacon', beacon: R.BEACON, identity: { ...id, slug, kind: t.announcement.kind, model: t.announcement.model, maker: t.announcement.maker }, ...t })
} else if (cmd === 'hand') {
  okSlug(slug); if (existsSync(join(dir(slug), 'record.json'))) die('Already rolled.'); const s = newSphere(); for (const { at, ...f } of J(rest[1])) addThrow(s, f, at ? { at } : {}); if (!full(s)) die(`The circle holds ${s.total} degrees, not 360.`)
  finish({ protocol: R.PROTOCOL, version: R.VERSION, source: 'own dice', identity: { ...J(rest[0]), slug }, throws: s.throws, result: read(s) })
} else if (cmd === 'verify') {
  const all = slug && !slug.startsWith('--') ? [slug] : readdirSync(join(ROOT, 'authors')).filter((s) => existsSync(join(dir(s), 'record.json'))), off = process.argv.includes('--offline'); let bad = 0
  for (const s of all) { okSlug(s); const r = J(join(dir(s), 'record.json')), v = await R.verify(r, off ? {} : { beacon: get, issue: get }); console.log(`\n${r.identity.name}`)
    if (r.version === R.VERSION && r.announcement) v.push({ what: 'The rules are the ones announced', ok: r.announcement.rules === rulesHash(), note: r.announcement.rules.slice(0, 12) })
    v.push({ what: 'The art and the sheet are what the record draws', ok: ['figure.svg', 'pies.svg', 'sheet.md'].every((f, i) => readFileSync(join(dir(s), f), 'utf8').replace(/\r\n/g, '\n') === [figure, pies, sheet][i](r)), note: '' })
    for (const x of v) { if (x.ok === false) bad++; console.log(`  ${x.ok === null ? 'CANNOT SAY' : x.ok ? 'yes       ' : 'NO        '}  ${x.what}${x.note ? `  (${x.note})` : ''}`) } }
  if (bad) die(`\n${bad} checks failed.`); console.log('\nNothing failed.')
} else if (cmd === 'show') { okSlug(slug); console.log(readFileSync(join(dir(slug), 'sheet.md'), 'utf8')) } else die('announce, witness, roll, seal, hand, verify or show. The top of bin/dgap.mjs says how.')
