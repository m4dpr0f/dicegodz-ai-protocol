import * as R from '/lib/record.js'
import { checkLine } from '/lib/line.js'
import { kept } from '/lib/witness.js'
import { LANGS, fill } from '/lib/names.js'
const lang = LANGS.includes(document.documentElement.lang) ? document.documentElement.lang : 'en', L = (await import(`/lib/lang/${lang}.js`)).default, S = L.S
const said = (w) => { const k = Object.keys(L.checks).find((x) => w.startsWith(x)); return k ? L.checks[k] + w.slice(k.length) : w }
const out = document.getElementById('out'), RULES = ['sha256.js', 'words.js', 'phenomena.js', 'sphere.js', 'record.js']
const get = async (u) => { const r = await fetch(u, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(15000) }); if (!r.ok) throw new Error(`answer ${r.status}`); return r.json() }
const line = (tag, text, cls) => { const x = document.createElement(tag); x.textContent = text; if (cls) x.className = cls; return x }
async function check(load, more) {
  out.replaceChildren(line('p', S.checking))
  try { const r = await load(), v = await R.verify(r, { beacon: get, issue: get })
    if (r.announcement) { const t = (await Promise.all(RULES.map(async (f) => (await fetch('/lib/' + f)).text()))).join('\n'), h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map((x) => x.toString(16).padStart(2, '0')).join(''); v.push({ what: 'The rules are the ones announced', ok: h === r.announcement.rules, note: h.slice(0, 12) }) }
    if (r.announcement && r.witness) { const o = await get(r.witness.api).catch(() => null); if (o) v.push(...kept(o, r.announcement.firstRound)) }
    if (more) { const s = r.identity.slug, l = await get(`/${s}/line.json`).catch(() => []); if (l.length) { const b = checkLine(l, r.announcementHash || r.seal); v.push({ what: S.line, ok: !b.length, note: b.join('; ') || String(l.length) }) } }
    const ul = document.createElement('ul'); ul.className = 'checks'; for (const x of v) ul.append(line('li', `${x.ok === null ? S.cannot : x.ok ? S.yes : S.noWord}: ${said(x.what)}.${x.note ? ' (' + x.note + ')' : ''}`, x.ok === null ? 'dunno' : x.ok ? 'yes' : 'no'))
    const bad = v.filter((x) => x.ok === false).length; out.replaceChildren(line('h2', String((r.identity && r.identity.name) || 'A record')), ul, line('p', bad ? fill(S.failed, { n: bad }) : S.noneFailed, bad ? 'no' : 'yes'))
  } catch (e) { out.replaceChildren(line('p', S.unreadable + ' ' + e.message, 'no')) }
}
const slug = (s) => check(() => get(`/${s}/record.json`), true)
for (const b of document.querySelectorAll('button[data-who]')) b.onclick = () => slug(b.dataset.who)
document.querySelector('input[type=file]').onchange = (e) => { const f = e.target.files[0]; if (f && f.size < 2e6) check(async () => JSON.parse(await f.text())) }
const w = new URLSearchParams(location.search).get('who'); if (w && /^[a-z0-9-]{1,61}$/.test(w)) slug(w)
