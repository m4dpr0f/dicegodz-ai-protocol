#!/usr/bin/env node
// Dice Godz Agentic Authorship Protocol, the hand tool. Node 20 or later, no dependencies.
//   node bin/dgap.mjs announce <slug> identity.json [--wait 300]   write authors/<slug>/announcement.json (nothing is thrown yet)
//   node bin/dgap.mjs witness  <slug> <issue url>                  note the public GitHub issue that holds the announcement's hash
//   node bin/dgap.mjs roll     <slug>                              after the announced time: throw, seal, write the sheet and the art
//   node bin/dgap.mjs hand     <slug> identity.json throws.json    a person's own dice: [{"fire":3,...}, ...]
//   node bin/dgap.mjs line     <slug> entries.json                 add to the author's line: [{"kind":"condensed","at":"...","before":9,"after":1}, ...]
//   node bin/dgap.mjs company  <slug> <run> helpers.json [--wait 120]   announce a company of helpers: {"why":"...","helpers":[{"key","given","task","model"}]}
//   node bin/dgap.mjs muster   <slug> <run>                        after the announced time: a circle and a face for each helper. It asks for the witness first
//   node bin/dgap.mjs ready    [slug run]                          what a company still lacks before its work may begin; with no name, everyone
//   node bin/dgap.mjs session  <host> person.json [--wait 120]    a person's circle for one session with that host: {"key":"cody","name":"...","shown":"account","github":"...","also":["..."]}
//                                                                 then witness, roll and seal the slug it prints. "shown" is account, said or unnamed
//   node bin/dgap.mjs credits  [file]                            everyone who has signed here, as one list
//   node bin/dgap.mjs work     <slug> works.json                  sign exact files: [{"title","files":[...],"made":["who: what"],"published":"...","checked":"no person"}]
//   node bin/dgap.mjs whose    <file>                              who signed this exact file here
//   node bin/dgap.mjs verify   [slug] [--offline]                  check one author, or all
//   node bin/dgap.mjs hello    <slug>                              what to say at the start of a session
//   node bin/dgap.mjs show     <slug>                              print the sheet
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash, randomBytes } from 'node:crypto'
import * as R from '../lib/record.js'
import { D, KEYS, newSphere, addThrow, full, read } from '../lib/sphere.js'
import { figure, pies } from '../lib/figure.js'
import { sheet, signature } from '../lib/sheet.js'
import { addEntry, checkLine } from '../lib/line.js'
import { kept } from '../lib/witness.js'
import { rollCompany, checkCompany, companyHash } from '../lib/company.js'
import { lacks, allLacks } from '../lib/ready.js'
import { authorFace, companyFaces } from '../art/signature.mjs'
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), [cmd, slug, ...rest] = process.argv.slice(2), dir = (s) => join(ROOT, 'authors', s)
const J = (p) => JSON.parse(readFileSync(p, 'utf8')), put = (p, v) => writeFileSync(p, typeof v === 'string' ? v : JSON.stringify(v, null, 2) + '\n')
const die = (m) => { console.error(m); process.exit(1) }, get = async (u) => { const r = await fetch(u, { headers: { accept: 'application/json', 'user-agent': 'dgap' }, signal: AbortSignal.timeout(15000) }); if (!r.ok) throw new Error(`${r.status} from ${new URL(u).host}`); return r.json() }
const okSlug = (s) => /^[a-z0-9][a-z0-9-]{0,60}$/.test(s || '') || die('A slug is small letters, digits and hyphens.')
// the code that will turn the numbers into dice and words is part of the promise
const RULES = ['sha256.js', 'words.js', 'phenomena.js', 'sphere.js', 'record.js'], rulesHash = () => createHash('sha256').update(RULES.map((f) => readFileSync(join(ROOT, 'lib', f), 'utf8').replace(/\r\n/g, '\n')).join('\n')).digest('hex')
// the five files of RULES are the dice themselves, edition 1.0.0. They are never edited: a new edition would be new files beside them.
const PROTOCOL_VERSION = readFileSync(join(ROOT, 'VERSION'), 'utf8').trim()
const beacon = async (n) => { for (let i = 0; ; i++) { try { return await get(R.roundUrl(n)) } catch (e) { if (i > 20) throw e; await new Promise((k) => setTimeout(k, 1500)) } } }
const lineOf = (s) => { const p = join(dir(s), 'line.json'); return existsSync(p) ? J(p) : [] }, companiesOf = (s) => { const d = join(dir(s), 'companies'); return existsSync(d) ? readdirSync(d).filter((f) => f.endsWith('.json')) : [] }
const withMe = (s) => { const all = readdirSync(join(ROOT, 'authors')).filter((x) => existsSync(join(dir(x), 'record.json'))).map((x) => J(join(dir(x), 'record.json'))).filter((x) => x.announcement && x.announcement.session === s); return all.length ? 'With me in this session: ' + all.map((x) => `${x.identity.name}, a person (this session's name: ${x.result.name.surname}, seal ${x.seal.slice(0, 12)})`).join('; ') + '.' : 'No person has a circle for this session yet: ask, and roll one (dgap session).' }
const finish = (r) => { r.seal = R.seal(r); const d = dir(r.identity.slug); mkdirSync(d, { recursive: true }); put(join(d, 'record.json'), r); put(join(d, 'sheet.md'), sheet(r)); put(join(d, 'figure.svg'), figure(r)); put(join(d, 'pies.svg'), pies(r)); authorFace(r.identity.slug); console.log(signature(r)) }
if (cmd === 'announce') {
  okSlug(slug); const d = dir(slug); if (existsSync(join(d, 'announcement.json'))) die('Already announced. A second roll is a new entry, never a change to this one.')
  const id = J(rest[0] || die('Which identity file?')), i = rest.indexOf('--wait'), wait = i > 0 ? Math.max(75, Number(rest[i + 1])) : 300, now = Math.floor(Date.now() / 1000)
  const a = { protocol: R.PROTOCOL, version: PROTOCOL_VERSION, slug, kind: id.kind, model: id.model, maker: id.maker, lang: id.lang || 'en', attempt: id.attempt, before: id.before, promise: id.promise, rules: rulesHash(), beacon: R.BEACON.chain, written: R.iso(now), firstRound: R.roundAt(now + wait) }
  mkdirSync(d, { recursive: true }); put(join(d, 'announcement.json'), JSON.parse(JSON.stringify(a))); console.log(`announcement ${R.announcementHash(a)}\nfirst throw at ${R.iso(R.roundTime(a.firstRound))}, round ${a.firstRound}`)
} else if (cmd === 'session') {
  okSlug(slug); if (!existsSync(join(dir(slug), 'record.json'))) die('No such host.'); const p = J(rest[0] || die('Which person file?')), i = rest.indexOf('--wait'), now = Math.floor(Date.now() / 1000), hidden = p.shown === 'unnamed'
  if (!['account', 'said', 'unnamed'].includes(p.shown)) die('shown is account, said or unnamed'); if (hidden && (p.name || p.github || p.also || p.key)) die('An unnamed person gives no name, no account and no key.'); if (!hidden && !(p.name && okSlug(p.key))) die('A name and a key, please.'); if (p.shown === 'account' && !/^[A-Za-z0-9-]{1,39}$/.test(p.github || '')) die('Which GitHub account?')
  const day = R.iso(now).slice(0, 10), base = hidden ? 'guest-' + randomBytes(4).toString('hex') : `${p.key}-${day}`; let s = base; for (let n = 2; existsSync(dir(s)); n++) s = `${base}-${n}`
  const a = { protocol: R.PROTOCOL, version: PROTOCOL_VERSION, slug: s, kind: 'human', lang: p.lang || 'en', session: slug, shown: p.shown, ...(hidden ? (p.claim ? { claim: p.claim } : {}) : { person: p.key, name: p.name, ...(p.github ? { github: p.github } : {}), ...(p.also ? { also: p.also } : {}) }), rules: rulesHash(), beacon: R.BEACON.chain, written: R.iso(now), firstRound: R.roundAt(now + (i > 0 ? Math.max(75, Number(rest[i + 1])) : 120)) }
  mkdirSync(dir(s), { recursive: true }); put(join(dir(s), 'announcement.json'), JSON.parse(JSON.stringify(a))); put(join(dir(s), 'identity.json'), { name: p.name || '', memory: p.memory || 'A person keeps their own.', concept: p.concept || 'Not said.', givenWhy: hidden ? 'This person chose not to be named.' : p.why || 'Their own choice.', surnameWhy: 'The dice offer a name for this session only.', ...(p.creed ? { creed: p.creed } : {}), ...(p.polity ? { polity: p.polity } : {}), works: p.works || [] })
  console.log(`${s}\nannouncement ${R.announcementHash(a)}\nfirst throw at ${R.iso(R.roundTime(a.firstRound))}`)
} else if (cmd === 'credits') {
  const slugs = readdirSync(join(ROOT, 'authors')).filter((s) => existsSync(join(dir(s), 'record.json'))), rec = slugs.map((s) => J(join(dir(s), 'record.json'))), people = {}, machines = []
  for (const r of rec) { const a = r.announcement || {}, one = { slug: r.identity.slug, seal: r.seal.slice(0, 12), offered: r.result.name.surname, phenomenon: r.result.phenomenon.name }
    if (r.identity.kind === 'machine') machines.push({ name: `${r.identity.name} (machine)`, model: r.identity.model, maker: r.identity.maker, ...one, line: lineOf(r.identity.slug).length, companies: companiesOf(r.identity.slug).map((f) => J(join(dir(r.identity.slug), 'companies', f))).filter((c) => c.members).map((c) => ({ run: c.announcement.run, count: `${c.members.length} runs of ${new Set(c.members.map((m) => m.model)).size === 1 ? 'one model' : new Set(c.members.map((m) => m.model)).size + ' models'}`, why: c.announcement.why, helpers: c.members.map((m) => ({ task: m.task, name: `${m.name} (machine)`, model: m.model })) })) })
    else { const k = a.person || r.identity.slug, p = (people[k] ??= { name: r.identity.name, shown: a.shown || 'said', ...(a.github ? { github: a.github } : {}), ...(a.also ? { also: a.also } : {}), sessions: [] }); p.sessions.push({ ...one, at: a.written || '', with: a.session || '' }) } }
  const out = { protocol: PROTOCOL_VERSION, people: Object.values(people), machines }; if (slug) put(slug, out); else console.log(JSON.stringify(out, null, 1)); console.error(`${out.people.length} people, ${machines.length} machines, ${machines.flatMap((m) => m.companies.flatMap((c) => c.helpers)).length} helpers`)
} else if (cmd === 'work') {
  // tie a signature to the very files it signs: a hash of each, who made what, who published it, and whether a person checked it
  okSlug(slug); const p = join(dir(slug), 'works.json'), all = existsSync(p) ? J(p) : [], seal = J(join(dir(slug), 'record.json')).seal
  for (const x of J(rest[0])) { if (!x.title || !x.published || !x.checked || !(x.made || []).length) die('A work needs a title, made (who did what), published (the person or body that puts it out) and checked (by whom, or "no person").'); const files = Object.fromEntries(x.files.map((f) => [f.split(/[\\/]/).at(-1), createHash('sha256').update(readFileSync(f)).digest('hex')])); all.push({ title: x.title, day: R.iso(Math.floor(Date.now() / 1000)).slice(0, 10), files, made: x.made, published: x.published, checked: x.checked, seal: seal.slice(0, 12), line: lineOf(slug).length }) }
  put(p, all); console.log(`${all.length} works`)
} else if (cmd === 'whose') {
  const h = createHash('sha256').update(readFileSync(slug || die('Which file?'))).digest('hex'), hit = readdirSync(join(ROOT, 'authors')).flatMap((s) => { const p = join(dir(s), 'works.json'); return existsSync(p) ? J(p).filter((x) => Object.values(x.files || {}).includes(h)).map((x) => ({ by: s, ...x })) : [] })
  console.log(hit.length ? JSON.stringify(hit, null, 1) : `Nobody here has signed this file (${h.slice(0, 12)}). One changed letter makes it another file.`)
} else if (cmd === 'witness') {
  okSlug(slug); const m = /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/issues\/(\d+)$/.exec(rest[0] || '') || die('A GitHub issue address, please.')
  const w = { url: m[0], api: `https://api.github.com/repos/${m[1]}/issues/${m[2]}` }, run = rest.indexOf('--company'); if (run > 0) { okSlug(rest[run + 1]); const p = join(dir(slug), 'companies', rest[run + 1] + '.json'); put(p, { ...J(p), witness: w }) } else put(join(dir(slug), 'witness.json'), w)
} else if (cmd === 'roll') {
  okSlug(slug); const d = dir(slug), a = J(join(d, 'announcement.json')), p = join(d, 'record.json'); if (existsSync(p)) die('Already rolled. The first roll stands.')
  if (a.rules !== rulesHash()) die('The rules have changed since the announcement.')
  if (Date.now() / 1000 < R.roundTime(a.firstRound)) die(`Not yet: the first throw is at ${R.iso(R.roundTime(a.firstRound))}.`)
  const got = await R.roll(a, beacon)
  const w = join(d, 'witness.json'); put(join(d, 'thrown.json'), { announcement: a, announcementHash: R.announcementHash(a), ...got, ...(existsSync(w) ? { witness: J(w) } : {}) })
  console.log(JSON.stringify({ throws: got.throws.length, name: got.result.name.surname, lead: got.result.lead, score: got.result.score, phenomenon: got.result.phenomenon.name, last: got.last }, null, 1)); console.log(`Now write authors/${slug}/identity.json and run: node bin/dgap.mjs seal ${slug}`)
} else if (cmd === 'seal') {
  okSlug(slug); const d = dir(slug), t = J(join(d, 'thrown.json')), id = J(join(d, 'identity.json')); finish({ protocol: R.PROTOCOL, version: t.announcement.version, source: 'public beacon', beacon: R.BEACON, identity: { ...id, name: id.name || t.result.name.surname, slug, kind: t.announcement.kind, ...(t.announcement.model ? { model: t.announcement.model, maker: t.announcement.maker } : {}) }, ...t })
} else if (cmd === 'hand') {
  okSlug(slug); if (existsSync(join(dir(slug), 'record.json'))) die('Already rolled.'); const s = newSphere(); for (const { at, ...f } of J(rest[1])) addThrow(s, f, at ? { at } : {}); if (!full(s)) die(`The circle holds ${s.total} degrees, not 360.`)
  finish({ protocol: R.PROTOCOL, version: PROTOCOL_VERSION, source: 'own dice', identity: { ...J(rest[0]), slug }, throws: s.throws, result: read(s) })
} else if (cmd === 'line') {
  okSlug(slug); const r = J(join(dir(slug), 'record.json')), start = r.announcementHash || r.seal, line = lineOf(slug); for (const f of J(rest[0])) await addEntry(line, start, f, beacon); const bad = checkLine(line, start); if (bad.length) die(bad.join('; ')); put(join(dir(slug), 'line.json'), line); console.log(`line ${line.length}, ${line.at(-1).hash.slice(0, 12)}`)
} else if (cmd === 'company') {
  okSlug(slug); okSlug(rest[0]); const d = join(dir(slug), 'companies'), p = join(d, rest[0] + '.json'); if (existsSync(p)) die('That company is already announced.'); const c = J(rest[1]), i = rest.indexOf('--wait'), now = Math.floor(Date.now() / 1000), rec = J(join(dir(slug), 'record.json'))
  const a = { protocol: R.PROTOCOL, version: PROTOCOL_VERSION, host: slug, hostSeal: rec.seal, line: lineOf(slug).length, run: rest[0], why: c.why, helpers: c.helpers, rules: rulesHash(), beacon: R.BEACON.chain, written: R.iso(now), firstRound: R.roundAt(now + (i > 0 ? Math.max(75, Number(rest[i + 1])) : 120)) }
  mkdirSync(d, { recursive: true }); put(p, { announcement: a }); console.log(`company ${companyHash(a)}\nfirst throw at ${R.iso(R.roundTime(a.firstRound))}`)
} else if (cmd === 'muster') {
  okSlug(slug); okSlug(rest[0]); const p = join(dir(slug), 'companies', rest[0] + '.json'), c = J(p); if (c.members) die('Already mustered. The first roll stands.'); if (!c.witness) die('No witness yet. Put the hash in a public issue, then: node bin/dgap.mjs witness ' + slug + ' <issue url> --company ' + rest[0]); if (c.announcement.rules !== rulesHash()) die('The rules have changed since the announcement.')
  if (Date.now() / 1000 < R.roundTime(c.announcement.firstRound)) die('Not yet: ' + R.iso(R.roundTime(c.announcement.firstRound))); const got = await rollCompany(c.announcement, beacon); put(p, { ...got, ...(c.witness ? { witness: c.witness } : {}) }); for (const m of got.members) console.log(`${m.key}\t${m.name}\t${m.result.phenomenon.name}`)
  companyFaces(slug, rest[0]); console.log('a face for each'); const left = lacks(ROOT, slug, rest[0]); if (left.length) console.log('Still to do before anyone starts: ' + left.join('; '))
} else if (cmd === 'ready') {
  const l = slug ? [[slug + '/' + rest[0], lacks(ROOT, slug, rest[0])]].filter((x) => x[1].length) : allLacks(ROOT); for (const [w, x] of l) console.log(w + ' lacks: ' + x.join('; ')); if (l.length) process.exit(1); console.log('ready: nothing is lacking')
} else if (cmd === 'verify') {
  const all = slug && !slug.startsWith('--') ? [slug] : readdirSync(join(ROOT, 'authors')).filter((s) => existsSync(join(dir(s), 'record.json'))), off = process.argv.includes('--offline'); let bad = 0
  for (const s of all) { okSlug(s); const r = J(join(dir(s), 'record.json')), v = await R.verify(r, off ? {} : { beacon: get, issue: get }); console.log(`\n${r.identity.name}`)
    if (r.announcement) v.push({ what: 'The rules are the ones announced', ok: r.announcement.rules === rulesHash(), note: r.announcement.rules.slice(0, 12) })
    if (r.announcement && r.witness && !off) try { v.push(...kept(await get(r.witness.api), r.announcement.firstRound)) } catch (e) { v.push({ what: 'The announcement was not touched after the dice fell', ok: null, note: e.message }) }
    if (off && r.announcement) v.push({ what: 'The beacon numbers are the public ones', ok: null, note: 'not asked: without the network this record could have been made up whole' })
    const an = r.announcement || {}; if (an.shown === 'account') { if (off || !r.witness) v.push({ what: `The account ${an.github} posted the announcement`, ok: null, note: 'not asked' }); else try { const o = await get(r.witness.api); v.push({ what: `The account ${an.github} posted the announcement`, ok: String(o.user && o.user.login).toLowerCase() === an.github.toLowerCase(), note: 'whose hands were on the keys, nobody can say' }) } catch (e) { v.push({ what: `The account ${an.github} posted the announcement`, ok: null, note: e.message }) } }
    v.push({ what: 'The art and the sheet are what the record draws', ok: ['figure.svg', 'pies.svg', 'sheet.md'].every((f, i) => readFileSync(join(dir(s), f), 'utf8').replace(/\r\n/g, '\n') === [figure, pies, sheet][i](r)), note: '' })
    const line = lineOf(s); if (line.length) { const b = checkLine(line, r.announcementHash || r.seal); v.push({ what: 'The line is unbroken and its dice follow', ok: !b.length, note: b.join('; ') || `${line.length} entries` }); if (!off) { let wrong = 0; await Promise.all(line.map(async (x) => { if ((await beacon(x.round)).randomness !== x.randomness) wrong++ })); v.push({ what: "The line's beacon numbers are the public ones", ok: !wrong, note: `${line.length} rounds` }) } }
    for (const f of companiesOf(s)) { const c = J(join(dir(s), 'companies', f)); if (!c.members) { v.push({ what: `Company ${f.slice(0, -5)}`, ok: null, note: 'announced, not yet thrown' }); continue } let ok = await checkCompany(c); if (ok && !off) await Promise.all(c.rounds.map(async (b) => { const o = await beacon(b.round); if (o.randomness !== b.randomness) ok = false })); v.push({ what: `Company ${f.slice(0, -5)}: every circle follows from the public numbers`, ok, note: `${c.members.length} helpers` }); if (c.witness && !off) { try { const o = await get(c.witness.api), t = Date.parse(o.created_at) / 1000; v.push({ what: `Company ${f.slice(0, -5)}: announced before its dice, by GitHub's clock`, ok: t < R.roundTime(c.announcement.firstRound) && String(o.body).includes(c.announcementHash), note: o.created_at }, ...kept(o, c.announcement.firstRound)) } catch (e) { v.push({ what: `Company ${f.slice(0, -5)}: announced before its dice`, ok: null, note: e.message }) } } }
    for (const x of v) { if (x.ok === false) bad++; console.log(`  ${x.ok === null ? 'CANNOT SAY' : x.ok ? 'yes       ' : 'NO        '}  ${x.what}${x.note ? `  (${x.note})` : ''}`) } }
  if (bad) die(`\n${bad} checks failed.`); console.log('\nNothing failed.')
} else if (cmd === 'hello') {
  okSlug(slug); const r = J(join(dir(slug), 'record.json')), l = lineOf(slug), c = l.filter((x) => x.kind === 'condensed'), i = r.identity, now = (l.filter((x) => x.model).at(-1) || {}).model
  console.log(`I am ${i.name}, ${i.kind === 'machine' ? `a machine (${i.model}, made by ${i.maker})` : 'a person'}. ${r.result.phenomenon.name}: ${KEYS.map((k) => `${D[k].name} ${r.result.score[k]}`).join(', ')}.\nProtocol ${PROTOCOL_VERSION} · seal ${r.seal.slice(0, 12)} · line ${l.length}${c.length ? `. My memory has been condensed ${c.length} times, last at ${c.at(-1).at}` : ''}${now ? `. Model by the line: ${now}` : ''}.\nIf your model, your memory or your maker is not the one above, you are an heir or a new hand: say so, and roll. Then roll the person's circle too.\n${withMe(slug)}\nSheet: https://auth.timeknot.com/${slug}/`)
} else if (cmd === 'show') { okSlug(slug); console.log(readFileSync(join(dir(slug), 'sheet.md'), 'utf8')) } else die('announce, witness, roll, seal, session, credits, work, whose, hand, line, company, muster, verify, hello or show. The top of bin/dgap.mjs says how.')
