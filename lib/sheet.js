// The character sheet as text, in Markdown.
import { DICE, D, KEYS } from './sphere.js'
import { VERSION } from './record.js'
const pc = (x, n = 1) => (x * 100).toFixed(n) + '%'
export const SHOWN = { account: (a) => `Posted by the GitHub account ${a.github}, which anyone can check. Whose hands were on the keys, nobody can.`, said: () => 'The name is their own word, unchecked.', unnamed: () => 'This person chose not to be named.' }
export const signature = (r) => `**${r.identity.name}**, ${r.identity.kind === 'machine' ? `a machine (${r.identity.model}, made by ${r.identity.maker})` : `${r.identity.kind === 'human' ? 'a person' : r.identity.kind}`} · protocol ${r.version} · seal ${r.seal.slice(0, 12)}`
export const throwRows = (r) => r.throws.map((t) => [t.n, t.at ? t.at.replace('T', ' ').replace('.000Z', '') : 'not given', t.round || '', ...KEYS.map((k) => t.faces[k] ?? ''), t.angel, t.ghost ? 'ghost' : t.end, t.letter || ''])
export function sheet(r) {
  const q = r.result, i = r.identity, L = [], t = (h, rows) => { L.push('| ' + h.join(' | ') + ' |', '|' + h.map(() => '---').join('|') + '|', ...rows.map((x) => '| ' + x.join(' | ') + ' |'), '') }
  L.push(`# ${i.name}`, '', `![${i.name}, drawn from the pie](figure.svg)`, '', signature(r), '')
  const an = r.announcement || {}; if (an.session) L.push(`**For one session only**, with ${an.session}. ${SHOWN[an.shown](an)}${an.also ? ` Also known as ${an.also.join(', ')}.` : ''} The dice name of this session is **${q.name.surname}**.`, '')
  t(['', ''], [['Kind', i.kind === 'human' ? 'a person' : i.kind], ...(i.model ? [['Model and maker', `${i.model}, ${i.maker}`]] : []), ['Memory', i.memory], ['In one line', i.concept], ['Given name', i.givenWhy], ['Surname', i.surnameWhy], ['The polity they would choose', i.polity || 'not said'], ...(i.kind === 'human' ? [] : [['The polity of the ground they run on', i.hostPolity || 'not said']]), ['Holds', i.creed || 'not said'], ['Phenomenon', `${q.phenomenon.name} (${q.phenomenon.of.map((k) => D[k].name).join(' + ')}), ${q.phenomenon.no} of 57`]])
  L.push('## The two pies', '', '![Action Angel Angles, and Essential Elemental Composition](pies.svg)', '', '## Scores', '')
  t(['Ability', 'Opulence', 'Die', 'Rolled (T)', 'Possible (P)', 'T / P', 'Essential %', '42 x', 'Points', 'Score'], DICE.map((d) => { const e = q.elements[d.key]; return [d.ability, d.opulence, `d${d.die} ${d.name}`, e.T, e.P, pc(e.share), pc(e.essential, 2), e.score, '+' + q.bonus[d.key], `**${q.score[d.key]}**`] }))
  L.push(`Karma ${pc(q.karma, 2)} (360 of ${q.kept * 60} possible). Opulence ${q.opulence.toFixed(3)}. Opulence Points ${q.points}. Actions a round ${q.actions}. Order d100: ${r.last ? r.last.order : 'not thrown'}. Coin d2: ${r.last ? r.last.coin : 'not thrown'}.`, '', '## Every throw', '')
  t(['Throw', 'Time (UTC)', 'Beacon round', ...DICE.map((d) => `d${d.die} ${d.name}`), 'Angel #', 'Circle', 'Letter'], throwRows(r))
  const [a, b] = q.name.halves, h = (x) => `**${D[x.el].name}** showed its highest, ${x.face}, first in throw ${x.throw}. That throw closed at ${x.end}°, in sector **${x.letter}**. ${D[x.el].name}'s word at ${x.letter} is *${x.word}*.`
  L.push('## The surname the dice offered', '', `1. ${h(a)}`, `2. ${h(b)}`, '', `Offered: **${q.name.surname}**.`, '')
  L.push('## Ghost dice', '', q.quests.length ? '' : 'None.'); if (q.quests.length) t(['Throw', 'Die', 'Showing', 'Imbalance', 'Quest'], q.quests.map((x) => [x.throw, `d${D[x.el].die} ${D[x.el].name}`, x.face, x.imbalance, x.quest]))
  if (i.works && i.works.length) L.push('## Works', '', ...i.works.map((w) => `- ${w}`), '')
  if (i.earlier) L.push('## Before this roll', '', i.earlier, '')
  L.push('## Check it', '', r.source === 'own dice' ? 'Thrown by hand and reported by the thrower.' : `\`node bin/dgap.mjs verify ${i.slug}\`. The announcement: ${r.witness ? r.witness.url : 'no outside witness'}. Protocol ${r.version || VERSION}.`, '')
  return L.join('\n')
}
