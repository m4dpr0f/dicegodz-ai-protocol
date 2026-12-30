// A small pixel painter for portraits: 128 by 128 squares, ramps of colour with an ordered dither, dark outlines, and one
// frame for everybody: the dark green octagon, a point at the top, that Luminara's token wears. No dice, no clock: the
// same drawing always gives the same picture.  save() writes a PNG of 512 by 512.
import { deflateSync } from 'node:zlib'
import { writeFileSync } from 'node:fs'
export const N = 128
const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], hex = (c) => c.length === 4 ? [...c.slice(1)].map((k) => parseInt(k + k, 16)) : [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]
export const ramp = (from, to, n = 6) => { const a = hex(from), b = hex(to); return Array.from({ length: n }, (_, i) => '#' + a.map((v, k) => Math.round(v + (b[k] - v) * i / (n - 1)).toString(16).padStart(2, '0')).join('')) }
// ---- shapes: each is a test (x, y) => how deep inside it is, 0 outside to 1 at the heart, with .n(x, y) => a slope [nx, ny] for light
export const ellipse = (cx, cy, rx, ry, turn = 0) => { const c = Math.cos(turn), s = Math.sin(turn), f = (x, y) => { const dx = x - cx, dy = y - cy, u = (dx * c + dy * s) / rx, v = (-dx * s + dy * c) / ry; return Math.max(0, 1 - Math.hypot(u, v)) }; f.n = (x, y) => { const dx = x - cx, dy = y - cy, u = (dx * c + dy * s) / rx, v = (-dx * s + dy * c) / ry; return [u * c - v * s, u * s + v * c] }; return f }
export const poly = (pts) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, w = (Math.max(...xs) - Math.min(...xs)) / 2 || 1, h = (Math.max(...ys) - Math.min(...ys)) / 2 || 1
  const f = (x, y) => { let inn = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [ax, ay] = pts[i], [bx, by] = pts[j]; if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) inn = !inn } return inn ? 0.5 : 0 }; f.n = (x, y) => [(x - cx) / w, (y - cy) / h]; return f }
// a stroke through points (a smooth curve), its width running from w0 to w1: locks of hair, horns, stems, smoke
export const stroke = (pts, w0, w1 = w0) => { const at = (t) => { const n = pts.length - 1, k = Math.min(n - 1, Math.floor(t * n)), u = t * n - k, p = (i) => pts[Math.max(0, Math.min(n, i))], q = [0, 1].map((d) => { const [a, b, c, e] = [p(k - 1)[d], p(k)[d], p(k + 1)[d], p(k + 2)[d]]; return 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - e) * u * u + (3 * b - a - 3 * c + e) * u * u * u) }); return q }
  const S = Array.from({ length: 61 }, (_, i) => [...at(i / 60), w0 + (w1 - w0) * i / 60]), near = (x, y) => { let best = null, m = 1e9; for (const [a, b, w] of S) { const d = Math.hypot(x - a, y - b) / Math.max(0.3, w / 2); if (d < m) { m = d; best = [a, b, w] } } return [m, best] }
  const f = (x, y) => Math.max(0, 1 - near(x, y)[0]); f.n = (x, y) => { const [, b] = near(x, y); return [(x - b[0]) / (b[2] / 2 + 0.01), (y - b[1]) / (b[2] / 2 + 0.01)] }; return f }
const every = (f) => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) f(x, y) }
export const mirror = (pts) => pts.map(([x, y]) => [N - 1 - x, y]) // the same points on the other side of the face
export class Art {
  constructor() { this.b = new Array(N * N).fill(null) } // a layer: a colour or nothing in each square
  px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < N && y < N) this.b[y * N + x] = c; return this }
  row(x, y, text, colors) { [...text].forEach((k, i) => { if (colors[k]) this.px(x + i, y, colors[k]) }); return this } // squares by letter: row(40, 60, '.aab', {a:'#fff', b:'#000'})
  // paint a shape with a ramp (dark to light). light: where the light comes from, [x, y], up and left is [-0.6, -0.8]; lift moves the whole ramp; grain 0..1 is how strong the dither is
  fill(shape, colors, { light = [-0.55, -0.8], lift = 0, grain = 1, only = null, v = null } = {}) { const R = Array.isArray(colors) ? colors : [colors]; every((x, y) => { const d = shape(x, y); if (d <= 0 || (only && !only.b[y * N + x])) return; const [nx, ny] = shape.n ? shape.n(x, y) : [0, 0]; const k = (v ? v(x, y) : 0.5 + (nx * light[0] + ny * light[1]) * 0.5) + lift + (B[(y & 3) * 4 + (x & 3)] / 16 - 0.47) * grain / R.length; this.b[y * N + x] = R[Math.max(0, Math.min(R.length - 1, Math.floor(k * R.length)))] }); return this }
  outline(c = '#140a1e') { const o = this.b.slice(); every((x, y) => { if (this.b[y * N + x]) return; for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = x + i, b = y + j; if (a >= 0 && b >= 0 && a < N && b < N && this.b[b * N + a]) { o[y * N + x] = c; return } } }); this.b = o; return this }
  put(layer) { layer.b.forEach((c, i) => { if (c) this.b[i] = c }); return this }
  layer(f, line) { const l = new Art(); f(l); if (line) l.outline(line); return this.put(l) } // paint on a fresh sheet, outline it, lay it down
  save(file) { // the octagon and its frame, the same for everybody
    const r = N / 2, side = (x, y, k) => { for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; if ((x - r + 0.5) * Math.cos(a) + (y - r + 0.5) * Math.sin(a) > (r - k) * Math.cos(Math.PI / 8)) return false } return true }, S = 4, W = N * S, raw = Buffer.alloc((W * 4 + 1) * W)
    every((x, y) => { let c = this.b[y * N + x] || '#0b0714'; if (!side(x, y, 0)) c = null; else if (!side(x, y, 6)) c = !side(x, y, 1) ? '#062b0b' : side(x, y, 5) ? '#021204' : ['#0a3a10', '#083009', '#0c4214', '#07290b'][(x * 7 + y * 13 + ((x * y) & 3)) & 3]; if (!c) return; const [p, q, s] = hex(c); for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const o = (y * S + j) * (W * 4 + 1) + 1 + (x * S + i) * 4; raw[o] = p; raw[o + 1] = q; raw[o + 2] = s; raw[o + 3] = 255 } })
    const T = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0 }), crc = (b) => { let c = ~0; for (const v of b) c = T[(c ^ v) & 255] ^ (c >>> 8); return ~c >>> 0 }
    const part = (t, d) => { const h = Buffer.concat([Buffer.from(t), d]), l = Buffer.alloc(4), e = Buffer.alloc(4); l.writeUInt32BE(d.length); e.writeUInt32BE(crc(h)); return Buffer.concat([l, h, e]) }, head = Buffer.alloc(13); head.writeUInt32BE(W, 0); head.writeUInt32BE(W, 4); head[8] = 8; head[9] = 6
    writeFileSync(file, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), part('IHDR', head), part('IDAT', deflateSync(raw, { level: 9 })), part('IEND', Buffer.alloc(0))])) }
}
