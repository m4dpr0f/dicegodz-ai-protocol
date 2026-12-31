// Whether a company has had every step, so that none can be forgotten. bin/dgap.mjs ready prints it, bin/site.mjs refuses to build without it, and the tests ask it too.
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
// Two companies were rolled before anyone outside could see the promise. README.md says so, and nothing can mend it now.
const TOLD = { 'tapper-mossworth/2026-12-30-staff': ['witness'], 'tapper-mossworth/2026-12-30-undercommons': ['witness'] }
const J = (p) => JSON.parse(readFileSync(p, 'utf8'))
// the steps a company still lacks, in the order they are done; [] when it may start work
export function lacks(root, slug, run) { const d = join(root, 'authors', slug, 'companies'), p = join(d, run + '.json'); if (!existsSync(p)) return ['announce']; const c = J(p), out = []
  if (!c.witness) out.push('witness'); if (!c.members) out.push('muster'); else { const bare = c.members.filter((m) => !existsSync(join(d, run, m.key + '.png'))); if (bare.length) out.push('faces (' + bare.map((m) => m.name).join(', ') + ')') }
  if (!J(join(root, 'made.json')).some((x) => x.of === slug && x.run === run)) out.push('page (an entry in made.json that says what they are making)')
  return out.filter((x) => !(TOLD[slug + '/' + run] || []).includes(x)) }
// every author and company: [who, what is lacking]
export function allLacks(root) { const A = join(root, 'authors'), out = []; for (const s of readdirSync(A)) { const r = join(A, s, 'record.json'), d = join(A, s, 'companies')
  if (existsSync(r) && J(r).identity.kind === 'machine' && !existsSync(join(A, s, 'portrait.png'))) out.push([s, ['faces (its own)']])
  if (existsSync(d)) for (const f of readdirSync(d).filter((k) => k.endsWith('.json'))) { const l = lacks(root, s, f.slice(0, -5)); if (l.length) out.push([s + '/' + f.slice(0, -5), l]) } } return out }
