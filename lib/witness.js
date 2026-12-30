// What the public announcement itself can show. GitHub lets a text be edited after it is posted, so the time an issue was
// opened is not enough: somebody could open it early, wait for the dice, and write the promise in afterwards.
import { roundTime } from './record.js'
export const LEAST = 60 // seconds between the announcement and the first throw
export const kept = (o, firstRound) => {
  const made = Date.parse(o.created_at) / 1000, last = Date.parse(o.updated_at || o.created_at) / 1000, first = roundTime(firstRound)
  return [{ what: 'The announcement was not touched after the dice fell', ok: last < first ? true : null, note: last < first ? '' : `changed or answered at ${o.updated_at}: read its edit history` },
    { what: 'It was made a full minute ahead', ok: first - made >= LEAST, note: `${Math.round(first - made)} seconds` }]
}
