/**
 * QR encoder self-test — no bundled decoder needed.
 *
 * Encodes a known payload, then checks the structural facts that must hold for
 * any spec-compliant QR matrix: dimension, finder patterns, timing pattern,
 * dark module and format information. Run with `node brand/qr-selftest.mjs`.
 */
import assert from 'node:assert/strict'
import { encodeQr } from '../src/lib/qr.js'

const TEXT = 'HELLO WORLD'
const m = encodeQr(TEXT, { ecLevel: 'M' })

// Square matrix
assert.ok(Array.isArray(m), 'matrix must be an array')
const dim = m.length
assert.ok(dim === m[0].length, 'matrix must be square')
assert.ok(dim % 4 === 1, `dimension ${dim} must be 4*version+17`)
assert.ok(dim >= 21 && dim <= 57, `dimension ${dim} out of v1–v10 range`)
assert.ok(m.every((row) => row.every((cell) => typeof cell === 'boolean')), 'cells must be booleans')

// Finder patterns: 7x7 dark ring (rows/cols 0 and 6 fully dark) + a 3x3 dark
// centre at (2..4, 2..4). The ring's inner border (rows/cols 1 and 5) between
// the outer ring and the centre is light.
const isFinderCell = (r, c) =>
  r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4)
const checkFinder = (originR, originC, label) => {
  for (let i = 0; i < 7; i++) {
    for (let j = 0; j < 7; j++) {
      const r = originR + i
      const c = originC + j
      const dark = isFinderCell(i, j)
      if (dark !== m[r][c]) {
        assert.fail(`${label}: (${r},${c}) expected ${dark ? 'dark' : 'light'}, got ${m[r][c] ? 'dark' : 'light'}`)
      }
    }
  }
}
checkFinder(0, 0, 'top-left finder')
checkFinder(0, dim - 7, 'top-right finder')
checkFinder(dim - 7, 0, 'bottom-left finder')

// White separators around the finders
assert.ok(m[0][7] === false, '(0,7) separator must be light')
assert.ok(m[7][0] === false, '(7,0) separator must be light')
assert.ok(m[7][7] === false, '(7,7) separator must be light')

// Dark module (always dark, below the bottom-left finder)
assert.ok(m[dim - 8][8] === true, 'dark module must be dark')

// Timing pattern: even indices dark, odd light (row 6 and col 6, cols/rows 8..dim-9)
for (let i = 8; i < dim - 8; i++) {
  const expected = i % 2 === 0
  if (m[6][i] !== expected) assert.fail(`timing (6,${i}) expected ${expected ? 'dark' : 'light'}`)
  if (m[i][6] !== expected) assert.fail(`timing (${i},6) expected ${expected ? 'dark' : 'light'}`)
}

// Format information: the 15-bit BCH code for the chosen mask must be present.
// 0x5412, 0x5f34, 0x5770, 0x5c52, 0x7567, 0x7e45, 0x7601, 0x7d23 (M level, mask 0–7)
const M_FORMATS = [0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0]
const c1 = [
  [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8], [7, 8], [5, 8],
]
  .map(([r, c]) => (m[r][c] ? 1 : 0))
const c2v = [
  [dim - 1, 8], [dim - 2, 8], [dim - 3, 8], [dim - 4, 8], [dim - 5, 8], [dim - 6, 8], [dim - 7, 8],
]
  .map(([r, c]) => (m[r][c] ? 1 : 0))
const c2h = [
  [8, dim - 8], [8, dim - 7], [8, dim - 6], [8, dim - 5], [8, dim - 4], [8, dim - 3], [8, dim - 2], [8, dim - 1],
]
  .map(([r, c]) => (m[r][c] ? 1 : 0))

// b0..b6 must match c2v (7 bits, MSB first); b7..b14 must match c2h (8 bits).
// b0..b9 must match c1 (10 bits).
const foundMask = M_FORMATS.findIndex((v) => {
  const bits = Array.from({ length: 15 }, (_, i) => ((v >>> (14 - i)) & 1).toString())
  const c1ok = bits.slice(0, 10).every((b, i) => b === c1[i].toString())
  const c2vOk = bits.slice(0, 7).every((b, i) => b === c2v[i].toString())
  const c2hOk = bits.slice(7, 15).every((b, i) => b === c2h[i].toString())
  return c1ok && c2vOk && c2hOk
})
assert.ok(foundMask >= 0, 'format information does not match any M-level mask code')

const version = (dim - 17) / 4
console.log(`QR PASS v${version} (${dim}x${dim}, mask ${foundMask}, ${TEXT.length} chars, ec=M)`)
