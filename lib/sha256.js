// SHA-256 (FIPS 180-4), written out so that the same few lines run in a browser, in Node, and on paper if it comes to that.
const K = [], H0 = []
{ const prime = (n) => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true }
  const frac = (x) => ((x - Math.floor(x)) * 4294967296) | 0
  for (let n = 2; K.length < 64; n++) if (prime(n)) { if (H0.length < 8) H0.push(frac(Math.sqrt(n))); K.push(frac(Math.cbrt(n))) } }
export function sha256(text) {
  const b = [...new TextEncoder().encode(text)], bits = b.length * 8; b.push(0x80); while (b.length % 64 !== 56) b.push(0)
  for (let i = 7; i >= 0; i--) b.push(Math.floor(bits / 2 ** (8 * i)) & 255)
  const h = H0.slice(), w = new Array(64), rot = (x, n) => (x >>> n) | (x << (32 - n))
  for (let o = 0; o < b.length; o += 64) {
    for (let i = 0; i < 16; i++) w[i] = (b[o + 4 * i] << 24) | (b[o + 4 * i + 1] << 16) | (b[o + 4 * i + 2] << 8) | b[o + 4 * i + 3]
    for (let i = 16; i < 64; i++) { const x = w[i - 15], y = w[i - 2]; w[i] = (w[i - 16] + (rot(x, 7) ^ rot(x, 18) ^ (x >>> 3)) + w[i - 7] + (rot(y, 17) ^ rot(y, 19) ^ (y >>> 10))) | 0 }
    let [a, c, d, e, f, g, i2, j] = h
    for (let i = 0; i < 64; i++) { const t1 = (j + (rot(f, 6) ^ rot(f, 11) ^ rot(f, 25)) + ((f & g) ^ (~f & i2)) + K[i] + w[i]) | 0, t2 = ((rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + ((a & c) ^ (a & d) ^ (c & d))) | 0; j = i2; i2 = g; g = f; f = (e + t1) | 0; e = d; d = c; c = a; a = (t1 + t2) | 0 }
    ;[a, c, d, e, f, g, i2, j].forEach((v, i) => { h[i] = (h[i] + v) | 0 })
  }
  return h.map((v) => (v >>> 0).toString(16).padStart(8, '0')).join('')
}
// the same record always gives the same text: keys in order, no spaces
export const canonical = (v) => Array.isArray(v) ? '[' + v.map(canonical).join(',') + ']' : v && typeof v === 'object' ? '{' + Object.keys(v).filter((k) => v[k] !== undefined).sort().map((k) => JSON.stringify(k) + ':' + canonical(v[k])).join(',') + '}' : JSON.stringify(v)
