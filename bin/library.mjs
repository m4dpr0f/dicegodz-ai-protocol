#!/usr/bin/env node
// The library's front desk: takes papers in from the studio's private repository and writes the public copies. Node 20 or later.
//   node bin/library.mjs take cards.json          take in a list of catalogue cards (the shape is below)
//   node bin/library.mjs add studies/x-v2.md --about "One line for a stranger." [--topics "the game, history"] [--kind study]
//                        [--title ".."] [--slug ..] [--when 2026-12-31] [--by "Name: part; Name: part"]      take in one paper
//   node bin/library.mjs look                     read what already stands in papers/ and papers.json again, and write nothing
// More words:  --from <folder>   the private repository (else ../pixie-parable-rts)     --to <folder>   where papers/ and papers.json stand (else here)
//              --docx <script>   the script that makes the Word copy (else scripts/docx.mjs of the private repository), or "none"
//              --again           outside git: write a copy anew though one stands there    --sound     leave the faulty ones out and take the rest
// A card: { file, verdict: 'public' | 'public after cuts' | 'title only (closed edition)' | 'hold', slug, title, about, by: [{ name, part }], when, kind,
//           topics: [], cut: [{ find, put, why }], earlier: [], closed: 'https://...' (only for a closed one, when its file name does not tell) }
//
// It writes nothing at all while anything is wrong. It never prints what was cut, nor what it found: only which paper, which line and what kind of thing.
// A paper that is already in git is public for good: it is never written over. A change to it is a new number.
// Spine Flintpool, a machine (Claude Opus 5.6, made by Anthropic), wrote this. No person has checked it.
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, mkdtempSync, rmSync, statSync } from 'node:fs'
import { join, dirname, resolve, basename, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import { tmpdir } from 'node:os'

const HERE = fileURLToPath(import.meta.url), HOME = join(dirname(HERE), '..'), SITE = 'https://auth.timeknot.com'
export const FOOT = 'Lines meant only for the studio are left out of this copy.'
export const DOORS = { hi: 'https://hi.timeknot.com/papers/', no: 'https://no.timeknot.com/papers/' }
export const VERDICTS = ['public', 'public after cuts', 'title only (closed edition)', 'hold']

// ---- what may never stand in anything public ----
const bare = (s) => s.replace(/https?:\/\/[^\s)>\]"?#]+/g, (u) => ' '.repeat(u.length)) // the path of a public address is not a key; what follows its ? may be one
export const NEVER = [
  ['an email address', /[\w.+-]+\s?@\s?[\w-]+(\.[\w-]+)+|mailto:/i],
  ['a path on a computer', (s) => bare(s).search(/(?<![A-Za-z])[A-Za-z]:[\\/](?!\/)|\/(c\/Users|mnt\/\w|home\/\w|Users\/\w)|\bAppData\b|(^|[\s`"'(])~\/[.\w]|file:\/\//im)],
  ['a long key', (s, seals) => { const b = bare(s); for (const m of b.matchAll(/(?<![0-9A-Za-z])[0-9a-f]{32,}(?![0-9A-Za-z])/gi)) if (!seals.has(m[0].toLowerCase())) return m.index; for (const m of b.matchAll(/(?<![\w/+-])[\w/+-]{40,}/g)) if (/\d/.test(m[0]) && /[a-z]/.test(m[0]) && /[A-Z]/.test(m[0]) && !/^[0-9a-f]+$/i.test(m[0]) && !/\/\w+\/|-[a-z]+-/.test(m[0])) return m.index; return -1 }],
  ['a key by its first letters', /\b(sk|pk|rk)[-_][A-Za-z0-9_-]{12,}|\bgh[pousr]_[A-Za-z0-9]{16,}|\bgithub_pat_|\bAKIA[A-Z0-9]{12,}|\bre_[A-Za-z0-9]{12,}|\beyJ[A-Za-z0-9_-]{12,}|\bxox[abp]-|BEGIN [A-Z ]*PRIVATE KEY/],
  ['the number of a session', (s) => { const a = s.search(/\bsession_?id\b(?! )|\bsession[ _-]?id\b["`']*\s*[:=]\s*\S|\bsession_[A-Za-z0-9]{8,}|claude\.ai\/(code|chat|share)\/\w/i); return a >= 0 ? a : bare(s).search(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i) }],
  ['a password with its value', /\bpass(word|phrase|code)s?\b[`"'*]*\s*(:|=)\s*[`"'“*]*[^\s`"'“*]|\bpass(word|phrase|code)s?\s+(is|was)\s+[*_]*[`"'“]/i],
  ['a secret with its value', /\b[A-Z][A-Z0-9]*(_[A-Z0-9]+)*_?(PASS|KEY|TOKEN|SECRET|KEEPER)\b[`"']*\s*[=:]\s*[`"']?[\w+/-]{6,}/],
  ['a phone number', /(?<![\d.,/-])(\+\d{1,3}[ .-]?)?(\(\d{3}\)[ .-]?|\d{3}[.-])\d{3}[.-]\d{4}(?![\d-])|(?<!\d)\+\d{1,3}([ .-]?\d{2,4}){3,5}(?!\d)/],
  ['a card or account number', /(?<![\d.-])\d{4}[ -]\d{4}[ -]\d{4}[ -]\d{4}(?![\d-])/],
]
// the seals and public hashes of our own records may be quoted: they are public already
export function sealsOf(root) { const s = new Set(), add = (f) => { for (const m of readFileSync(f, 'utf8').matchAll(/(?<![0-9a-z])[0-9a-f]{32,}(?![0-9a-z])/gi)) s.add(m[0].toLowerCase()) }
  const walk = (d) => { for (const f of existsSync(d) ? readdirSync(d) : []) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.json')) add(p) } }; walk(join(root, 'authors')); if (existsSync(join(root, 'PROTOCOL.md'))) add(join(root, 'PROTOCOL.md')); return s }
// unfit(text, seals) -> [{ what, line }], never the thing itself
export const unfit = (text, seals = new Set()) => NEVER.map(([what, t]) => { const i = typeof t === 'function' ? t(text, seals) : text.search(t); return i < 0 ? null : { what, line: text.slice(0, i).split('\n').length + (/^\n/.test(text.slice(i)) ? 1 : 0) } }).filter(Boolean)

// ---- one paper's text ----
const count = (s, x) => { let n = 0, i = -1; while ((i = s.indexOf(x, i + 1)) >= 0) n++; return n }
export function cutOut(md, cuts = []) { let s = md; const faults = []
  cuts.forEach((c, i) => { const find = String(c.find || '').replace(/\r/g, ''), n = find ? count(s, find) : 0; if (n !== 1) { faults.push(`cut ${i + 1} of ${cuts.length} was found ${n} times, and it must be found exactly once`); return } const at = s.indexOf(find); s = s.slice(0, at) + (c.put || '').replace(/\r/g, '') + s.slice(at + find.length) })
  return { md: s.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim() + '\n', faults } }
const PRIVATE = /^https?:\/\/(www\.)?github\.com\/m4dpr0f\/(?!dicegodz-ai-protocol)/i
// links to private files become their own words, or lead to that paper here if it is public too (known: Map of file name without number -> slug)
export function plainLinks(md, known = new Map()) { const to = (u) => { const b = basename(u.split('#')[0]).replace(/\.(md|docx)$/, '').replace(/-v\d+$/, ''); return known.get(b) }
  return md.replace(/<!--[\s\S]*?-->/g, '').replace(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g, (_, a) => (a ? `(Picture: ${a})` : ''))
    .replace(/\[([^\]]+)\]\(([^)\s]+)(\s+"[^"]*")?\)/g, (m, a, u) => (u[0] === '#' ? m : /^https?:\/\//.test(u) && !PRIVATE.test(u) ? `[${a}](${u})` : to(u) ? `[${a}](${SITE}/papers/${to(u)}/)` : a))
    .replace(/^\[[^\]]+\]:\s+(?!https?:\/\/)\S+.*$/gm, '') }
const forWord = (md) => md.replace(/\[([^\]]+)\]\(#[^)]*\)/g, '$1').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, a, u) => (a === u ? u : `${a} (${u})`)).replace(/^\s*```.*$/gm, '')
const MONTHS = 'January February March April May June July August September October November December'.split(' ')
export function dayOf(s) { const all = [...String(s).matchAll(/\b(20\d\d)-(\d\d)-(\d\d)\b/g)].map((m) => m[0]); for (const m of String(s).matchAll(/\b(\d{1,2}) ([A-Z][a-z]+),? (20\d\d)\b/g)) if (MONTHS.includes(m[2])) all.push(`${m[3]}-${String(MONTHS.indexOf(m[2]) + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`); return all.filter((d) => !isNaN(Date.parse(d))).sort().pop() || null }
const versionOf = (f) => +(/-v(\d+)\.md$/.exec(f) || [0, 1])[1], baseOf = (f) => basename(f).replace(/\.md$/, '').replace(/-v\d+$/, '')

// ---- the desk ----
export function desk({ from, to, docx, again, sound }) {
  const inPapers = (f) => join(to, 'papers', f), git = (...a) => spawnSync('git', ['-C', to, ...a], { encoding: 'utf8' }), top = git('rev-parse', '--show-toplevel'), inGit = top.status === 0 && resolve(top.stdout.trim()) === resolve(to)
  const kept = new Set(inGit ? git('ls-files', '--', 'papers').stdout.split('\n').filter(Boolean).map((x) => basename(x)) : []), seals = new Set([...sealsOf(to), ...sealsOf(HOME)]), have = existsSync(join(to, 'papers.json')) ? JSON.parse(readFileSync(join(to, 'papers.json'), 'utf8')) : []
  const files = (spec) => (Array.isArray(spec) ? spec : String(spec).split(/\s*[,;]\s*|\s+\+\s+/)).filter(Boolean).flatMap((f) => { f = f.replace(/\\/g, '/').replace(/\s*\(.*\)\s*$/, ''); for (const root of [from, to]) { if (!root) continue; const p = resolve(root, f), inside = !relative(resolve(root), p).startsWith('..'); if (!inside) continue
    if (f.includes('*')) { const re = new RegExp('^' + basename(f).replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$'), d = dirname(p), hit = existsSync(d) ? readdirSync(d).filter((x) => re.test(x) && x.endsWith('.md')).sort() : []; if (hit.length) return hit.map((x) => join(d, x)) } else if (existsSync(p) && statSync(p).isFile()) return [p] } return [null] })
  function take(cards) { const faults = [], out = [], notes = [], drop = [], seen = new Set(), known = new Map(have.filter((x) => x.file).map((x) => [x.slug, x.slug])); for (const x of have) if (x.more && x.more.was) known.set(x.more.was, x.slug)
    for (const c of cards) if (/^public/.test(c.verdict)) for (const f of [c.file].flat()) { if (!/[*,;+]/.test(f)) known.set(baseOf(f), c.slug); known.set(c.slug, c.slug) }
    cards.forEach((c, i) => { const bad = [], say = (t) => bad.push(t), name = /^[a-z0-9][a-z0-9-]{0,80}$/.test(c.slug || '') ? c.slug : `card ${i + 1}`
      if (!VERDICTS.includes(c.verdict)) { faults.push([name, ['its verdict is not one of the four']]); return }
      if (c.verdict === 'hold') { drop.push(name); return }
      if (name !== c.slug) say('its slug must be small letters, digits and hyphens'); if (/-v\d+$/.test(c.slug || '')) say('its slug must not end in a number like -v2'); if (seen.has(c.slug)) say('two cards have this slug'); seen.add(c.slug)
      for (const k of ['title', 'about', 'kind']) if (typeof c[k] !== 'string' || !c[k].trim()) say(`it has no ${k}`)
      const when = dayOf(c.when), by = (Array.isArray(c.by) ? c.by : [{ name: String(c.by || '') }]).map((b) => (typeof b === 'string' ? { name: b, part: '' } : { name: String(b.name || '').trim(), part: String(b.part || '').trim() })).filter((b) => b.name)
      if (!when) say('its day could not be read (write it as 2026-12-31)'); if (!by.length) say('nobody is named as its maker')
      const x = { slug: c.slug, title: String(c.title || '').trim(), about: String(c.about || '').trim(), by, when, kind: String(c.kind || '').trim(), topics: (c.topics || []).map((t) => String(t).trim()).filter(Boolean), file: null, closed: null, earlier: (c.earlier || []).map((f) => basename(String(f)).replace(/\.(md|docx)$/, '')), cut: 0, more: {} }
      if (c.verdict === VERDICTS[2]) { const hint = `${[c.file].flat().join(' ')} ${c.slug} ${c.title} ${(c.topics || []).join(' ')}`.normalize('NFD').replace(/[\u0300-\u036fʻ‘’']/g, ''); x.closed = c.closed || (/age-of-alii|age of alii|olelo|editions\/hi|-hi-|hawai/i.test(hint) ? DOORS.hi : /gangs-of-no|gangs of no|editions\/no|-no-|new orleans/i.test(hint) ? DOORS.no : null); if (!Object.values(DOORS).includes(x.closed)) say('it is closed, and nothing tells which of the two reading rooms has it (add "closed" with the address)'); x.earlier = []; drop.push(c.slug) }
      else { const at = files(c.file); if (at.includes(null) || !at.length) say('its file was not found'); else {
        const texts = at.map((p) => readFileSync(p, 'utf8').replace(/\r\n?/g, '\n').replace(/^\ufeff/, '')), whole = at.length === 1 ? texts[0] : `# ${x.title}\n\n` + texts.map((t) => t.replace(/^(#{1,5}) /gm, '#$1 ').trim()).join('\n\n') + '\n'
        const own = resolve(at[0]).startsWith(resolve(to, 'papers')), cut = cutOut(whole, c.cut), n = (c.cut || []).length; bad.push(...cut.faults)
        const v = at.length === 1 ? versionOf(at[0]) : 1, file = `${c.slug}-v${v}`; let md = own && !n ? whole : plainLinks(cut.md, known).trim() + '\n'; if (n && !md.includes(FOOT)) md = md.trimEnd() + `\n\n---\n\n*${FOOT}*\n`
        x.file = file; x.cut = n; if (!own && at.length === 1) x.more.was = baseOf(at[0]); const twin = have.find((y) => y.slug !== c.slug && x.more.was && (y.more && y.more.was === x.more.was || y.slug === x.more.was)); if (twin) say(`it is in the library already under the slug "${twin.slug}": use that one`); x.earlier = [...new Set(x.earlier)].filter((e) => e !== basename(at[0]).replace(/\.md$/, '') && e !== file)
        for (const u of unfit(md, seals)) say(`${u.what} stands in its text, at line ${u.line} of the public copy: cut it`)
        const there = existsSync(inPapers(file + '.md')), same = there && readFileSync(inPapers(file + '.md'), 'utf8').replace(/\r\n/g, '\n') === md
        if (there && kept.has(file + '.md')) { if (!same && !own) { notes.push(`${c.slug}: ${file} is published already and was left as it is. To change it, give it a new number`); x.cut = (have.find((y) => y.slug === c.slug) || x).cut || 0 } }
        else if (there && !same && !inGit && !again) notes.push(`${c.slug}: ${file} stands there already and was left as it is (say --again to write it anew)`)
        else if (!own) x.write = md } }
      const { write, ...entry } = x; for (const u of unfit(JSON.stringify(entry, null, 1), seals)) say(`${u.what} stands on its card`)
      if (bad.length) faults.push([name, bad]); else out.push(x) })
    // every Word copy is made before anything is written
    const good = out.filter((x) => x.write), words = new Map(), stop = faults.length && !sound
    if (!stop && good.length && docx !== 'none') { const tmp = mkdtempSync(join(tmpdir(), 'library-')); try { for (const x of good) { const a = join(tmp, 'in.md'), b = join(tmp, x.file + '.docx'); writeFileSync(a, forWord(x.write)); const r = spawnSync(process.execPath, [docx, a, b], { encoding: 'utf8' }); if (r.status !== 0 || !existsSync(b)) faults.push([x.slug, ['its Word copy could not be made']]); else words.set(x.slug, readFileSync(b)) } } finally { rmSync(tmp, { recursive: true, force: true }) } }
    const failed = new Set(faults.map((f) => f[0])), done = []; if (faults.length && !sound) return { faults, notes, done, written: [], all: have }
    mkdirSync(join(to, 'papers'), { recursive: true }); const written = []
    let all = have.slice()
    for (const slug of drop) { const mine = readdirSync(join(to, 'papers')).filter((f) => f.startsWith(slug + '-v') && /^-v\d+\.(md|docx)$/.test(f.slice(slug.length))), fixed = mine.filter((f) => kept.has(f)); if (fixed.length && !failed.has(slug)) { notes.push(`${slug}: it is to be held or closed, but it is published already and cannot be called back. It was left as it is`); continue } for (const f of mine) if (!kept.has(f)) { rmSync(inPapers(f)); notes.push(`${slug}: the copy taken in before was removed`) } all = all.filter((x) => x.slug !== slug) }
    for (const x of out) { if (failed.has(x.slug)) continue; const { write, ...entry } = x
      if (write) { writeFileSync(inPapers(x.file + '.md'), write); if (words.has(x.slug)) writeFileSync(inPapers(x.file + '.docx'), words.get(x.slug)); written.push(x.file) }
      const old = all.findIndex((y) => y.slug === x.slug); if (old >= 0) { if (all[old].more) entry.more = { ...all[old].more, ...entry.more }; if (!entry.earlier.length) entry.earlier = all[old].earlier || []; if (all[old].file && all[old].file !== entry.file && !entry.earlier.includes(all[old].file)) entry.earlier.push(all[old].file); all[old] = entry } else all.push(entry); done.push(entry) }
    all.sort((a, b) => (a.when < b.when ? 1 : a.when > b.when ? -1 : 0)); writeFileSync(join(to, 'papers.json'), JSON.stringify(all, null, 1) + '\n')
    const mine = new Set(all.map((x) => x.slug)); for (const f of readdirSync(join(to, 'papers'))) if (!mine.has(f.replace(/-v\d+\.(md|docx)$/, ''))) notes.push(`${f} is in papers/ but in no card: take it out or give it one`)
    return { faults, notes, done, written, all } }
  const look = () => { const bad = []; for (const f of readdirSync(join(to, 'papers')).filter((f) => f.endsWith('.md'))) for (const u of unfit(readFileSync(inPapers(f), 'utf8'), seals)) bad.push([f, [`${u.what}, line ${u.line}`]]); for (const u of unfit(JSON.stringify(have, null, 1), seals)) bad.push(['papers.json', [`${u.what}, line ${u.line}`]]); return bad }
  return { take, look, have, files } }

if (process.argv[1] && resolve(process.argv[1]) === resolve(HERE)) {
  const a = process.argv.slice(2), opt = {}, rest = []; for (let i = 0; i < a.length; i++) { if (a[i] === '--again' || a[i] === '--sound') opt[a[i].slice(2)] = true; else if (a[i].startsWith('--')) opt[a[i].slice(2)] = a[++i]; else rest.push(a[i]) }
  const from = resolve(opt.from || join(HOME, '..', 'pixie-parable-rts')), to = resolve(opt.to || HOME), docx = opt.docx || join(from, 'scripts', 'docx.mjs'), D = desk({ from, to, docx, again: opt.again, sound: opt.sound }), die = (m) => { console.error(m); process.exit(1) }
  const tell = (r) => { for (const n of r.notes) console.log('note: ' + n); for (const [s, w] of r.faults) for (const x of w) console.error(`FAULT ${s}: ${x}`); if (r.faults.length && !r.done.length && !opt.sound) die(`Nothing was written: ${r.faults.length} papers have a fault. Mend the cards, or say --sound to take in the rest.`); console.log(`${r.written.length} copies written; the catalogue holds ${r.all.length} papers, ${r.all.filter((x) => x.closed).length} of them closed. Now: node test/run.mjs, then node bin/site.mjs`); process.exit(r.faults.length ? 1 : 0) }
  if (rest[0] === 'look') { const bad = D.look(); for (const [f, w] of bad) console.error(`FAULT ${f}: ${w.join('; ')}`); if (!bad.length) console.log('Nothing forbidden was found.'); process.exit(bad.length ? 1 : 0) }
  else if (rest[0] === 'take' && rest[1]) { if (docx !== 'none' && !existsSync(docx)) die('The script for the Word copies was not found: name it with --docx, or say --docx none.'); let cards; try { cards = JSON.parse(readFileSync(rest[1], 'utf8')) } catch { die('The cards could not be read as JSON.') } if (!Array.isArray(cards)) cards = cards.cards; tell(D.take(cards)) }
  else if (rest[0] === 'add' && rest[1]) { if (!opt.about) die('Say in one line what it is about: --about "..."'); if (docx !== 'none' && !existsSync(docx)) die('The script for the Word copies was not found: name it with --docx, or say --docx none.')
    const p = D.files(rest[1])[0]; if (!p) die('That file was not found.'); const md = readFileSync(p, 'utf8').replace(/\r/g, ''), start = md.slice(0, 4000), names = []
    for (const s of readdirSync(join(HOME, 'authors'))) { const r = join(HOME, 'authors', s, 'record.json'), c = join(HOME, 'authors', s, 'companies'); if (existsSync(r)) names.push(JSON.parse(readFileSync(r, 'utf8')).identity.name); if (existsSync(c)) for (const f of readdirSync(c)) if (f.endsWith('.json')) names.push(...(JSON.parse(readFileSync(join(c, f), 'utf8')).members || []).map((m) => m.name)) }
    const by = opt.by ? opt.by.split(';').map((x) => { const [n, ...t] = x.split(':'); return { name: n.trim(), part: t.join(':').trim() } }) : [...new Set(names)].filter((n) => start.includes(n)).sort((x, y) => start.indexOf(x) - start.indexOf(y)).map((name) => ({ name, part: '' })), old = D.have.find((x) => x.slug === (opt.slug || baseOf(p)))
    tell(D.take([{ file: relative(from, p).startsWith('..') ? rest[1] : relative(from, p), verdict: 'public', slug: opt.slug || baseOf(p), title: opt.title || (/^# (.+)$/m.exec(md) || [0, ''])[1].replace(/[*_`]/g, ''), about: opt.about, by, when: opt.when || dayOf(start) || '', kind: opt.kind || (old && old.kind) || 'study', topics: opt.topics ? opt.topics.split(',') : (old && old.topics) || [], cut: [] }])) }
  else { console.log(readFileSync(HERE, 'utf8').split('\n').slice(1, 9).map((l) => l.replace(/^\/\/ ?/, '')).join('\n')); process.exit(rest.length ? 1 : 0) } }
