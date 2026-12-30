// The company: many hands at one piece of work. One announcement for all of them, one circle for each, from the same beacon numbers.
import { sha256, canonical } from './sha256.js'
import { roll } from './record.js'
export const companyHash = (a) => sha256(canonical(a))
const own = (a, h) => ({ company: companyHash(a), key: h.key, firstRound: a.firstRound }) // each helper's dice differ because its key does
export async function rollCompany(a, beaconOf) { const seen = {}, keep = async (n) => (seen[n] ??= await beaconOf(n)), members = []
  if (new Set(a.helpers.map((h) => h.key)).size !== a.helpers.length) throw new Error('two helpers with one key')
  for (const h of a.helpers) { const r = await roll(own(a, h), keep); members.push({ ...h, throws: r.throws, last: r.last, result: r.result, name: `${h.given} ${r.result.name.surname}` }) }
  return { announcement: a, announcementHash: companyHash(a), rounds: Object.keys(seen).map(Number).sort((x, y) => x - y).map((round) => ({ round, randomness: seen[round].randomness, signature: seen[round].signature })), members } }
export async function checkCompany(c) { const by = Object.fromEntries(c.rounds.map((b) => [b.round, b])); try { const again = await rollCompany(c.announcement, async (n) => { if (!by[n]) throw new Error('round missing'); return by[n] }); return canonical(again) === canonical({ announcement: c.announcement, announcementHash: c.announcementHash, rounds: c.rounds, members: c.members }) } catch { return false } }
