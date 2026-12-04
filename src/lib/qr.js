/**
 * QR encoder — dependency-free, byte mode, versions 1–10, EC levels L/M/Q/H.
 *
 * `encodeQr(text, options)` returns a square boolean matrix (true = dark
 * module) with finder/separator/timing/alignment patterns, version info (v≥7),
 * format info, the dark module and the chosen data mask all in place.
 *
 * It follows ISO/IEC 18004 and is verified end-to-end by decoding its output
 * with an independent QR reader (brand/qr-selftest.mjs checks structure; the
 * maintainer's decode harness checks that a scanner reads the payload back).
 */

const EC_LEVELS = ['L', 'M', 'Q', 'H']

// Total codewords (data + ECC) for versions 1–10.
const TOTAL_CODEWORDS = [26, 44, 70, 100, 134, 172, 196, 242, 292, 346]

// Total error-correction codewords per version, by EC level.
const EC_TOTAL = {
  L: [7, 10, 15, 20, 26, 36, 40, 48, 60, 72],
  M: [10, 16, 26, 36, 48, 64, 72, 88, 110, 130],
  Q: [13, 22, 36, 52, 72, 96, 108, 132, 160, 192],
  H: [17, 28, 44, 64, 88, 112, 130, 156, 192, 224],
}

// Number of error-correction blocks per version, by EC level.
const BLOCKS = {
  L: [1, 1, 1, 1, 1, 2, 2, 2, 2, 4],
  M: [1, 1, 1, 2, 2, 4, 4, 4, 5, 5],
  Q: [1, 1, 2, 2, 4, 4, 6, 6, 8, 8],
  H: [1, 1, 2, 4, 4, 4, 5, 6, 8, 8],
}

// Alignment-pattern row/column centres, versions 1–10 (version 1 has none).
const ALIGNMENT = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]]

// EC level indicator bits used inside the format information.
const EC_BITS = { L: 0b01, M: 0b00, Q: 0b11, H: 0b10 }

// ---------------------------------------------------------------------------
// GF(256) arithmetic, primitive polynomial 0x11D
// ---------------------------------------------------------------------------

const EXP = new Uint8Array(512)
const LOG = new Uint8Array(256)
{
  let x = 1
  for (let i = 0; i < 255; i++) {
    EXP[i] = x
    LOG[x] = i
    x <<= 1
    if (x & 0x100) x ^= 0x11d
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255]
}

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0
  return EXP[LOG[a] + LOG[b]]
}

/** Generator polynomial of the given degree, monic, highest term first. */
function generator(degree) {
  let gen = [1]
  for (let i = 0; i < degree; i++) {
    const next = new Array(gen.length + 1).fill(0)
    for (let j = 0; j < gen.length; j++) {
      next[j] ^= gen[j]
      next[j + 1] ^= gfMul(gen[j], EXP[i])
    }
    gen = next
  }
  return gen
}

/** Reed–Solomon remainder: data × x^degree divided by the generator. */
function rsRemainder(data, degree) {
  const gen = generator(degree)
  const res = new Uint8Array(data.length + degree)
  res.set(data)
  for (let i = 0; i < data.length; i++) {
    const factor = res[i]
    if (factor === 0) continue
    for (let j = 1; j < gen.length; j++) {
      res[i + j] ^= gfMul(gen[j], factor)
    }
  }
  return res.subarray(data.length)
}

// ---------------------------------------------------------------------------
// Bit stream
// ---------------------------------------------------------------------------

/** CRC-free 15-bit format information for (level, mask). */
function formatBits(level, mask) {
  const data = (EC_BITS[level] << 3) | mask
  let d = data << 10
  for (let i = 14; i >= 10; i--) {
    if ((d >>> i) & 1) d ^= 0x537 << (i - 10)
  }
  return (((data << 10) | d) ^ 0x5412) & 0x7fff
}

/** 18-bit version information (v≥7) using the (18,6) Golay code. */
function versionBits(version) {
  const G18 = 0x1f25
  const digit = (n) => {
    let c = 0
    while (n !== 0) {
      c++
      n >>>= 1
    }
    return c
  }
  let d = version << 12
  while (digit(d) - digit(G18) >= 0) d ^= G18 << (digit(d) - digit(G18))
  return (version << 12) | d
}

/** Byte-mode data codewords: mode + count + payload + terminator + padding. */
function dataCodewords(bytes, version, dataCapacity) {
  const bits = []
  const push = (value, length) => {
    for (let i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1)
  }

  push(0b0100, 4) // byte mode
  push(bytes.length, version < 10 ? 8 : 16)
  for (const b of bytes) push(b, 8)

  // Terminator: up to four zero bits, never past capacity.
  const capacityBits = dataCapacity * 8
  const terminator = Math.min(4, capacityBits - bits.length)
  for (let i = 0; i < terminator; i++) bits.push(0)
  // Pad to a whole codeword.
  while (bits.length % 8 !== 0) bits.push(0)

  const out = new Uint8Array(dataCapacity)
  for (let i = 0; i < dataCapacity; i++) {
    let v = 0
    for (let j = 0; j < 8; j++) v = (v << 1) | (bits[i * 8 + j] ?? 0)
    out[i] = v
  }
  // Pad codewords alternate 0xEC / 0x11.
  const used = Math.ceil((bits.length / 8))
  for (let i = used; i < dataCapacity; i++) out[i] = i % 2 === used % 2 ? 0xec : 0x11
  return out
}

/** Interleave data + ECC codewords across blocks, per spec §8.6. */
function interleave(data, ecLevel, version) {
  const ecTotal = EC_TOTAL[ecLevel][version - 1]
  const numBlocks = BLOCKS[ecLevel][version - 1]
  const ecPerBlock = ecTotal / numBlocks
  const totalData = data.length
  const shortLen = Math.floor(totalData / numBlocks)
  const numLong = totalData % numBlocks

  const blocks = []
  let offset = 0
  for (let i = 0; i < numBlocks; i++) {
    const len = shortLen + (i >= numBlocks - numLong ? 1 : 0)
    const chunk = data.subarray(offset, offset + len)
    offset += len
    blocks.push({ data: chunk, ecc: rsRemainder(chunk, ecPerBlock) })
  }

  const out = []
  const maxLen = shortLen + (numLong > 0 ? 1 : 0)
  for (let i = 0; i < maxLen; i++) {
    for (const block of blocks) if (i < block.data.length) out.push(block.data[i])
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (const block of blocks) out.push(block.ecc[i])
  }
  return Uint8Array.from(out)
}

// ---------------------------------------------------------------------------
// Matrix
// ---------------------------------------------------------------------------

const MASK_FNS = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (r, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 3) + ((r * c) % 2) === 0,
  (r, c) => (((r * c) % 3) + ((r * c) % 2)) % 2 === 0,
  (r, c) => (((r + c) % 2) + ((r * c) % 2)) % 2 === 0,
]

function buildMatrix(version) {
  const size = version * 4 + 17
  const modules = new Uint8Array(size * size)
  const reserved = new Uint8Array(size * size)

  const setFunction = (r, c, dark) => {
    if (r < 0 || r >= size || c < 0 || c >= size) return
    modules[r * size + c] = dark ? 1 : 0
    reserved[r * size + c] = 1
  }

  // Timing patterns first: the finder patterns below overwrite their ends, which
  // is the correct layering (a finder's edge row/column is solid, not striped).
  for (let i = 0; i < size; i++) {
    setFunction(6, i, i % 2 === 0)
    setFunction(i, 6, i % 2 === 0)
  }

  // Finder patterns with their light separators.
  const drawFinder = (cx, cy) => {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const dist = Math.max(Math.abs(dx), Math.abs(dy))
        setFunction(cy + dy, cx + dx, dist !== 2 && dist !== 4)
      }
    }
  }
  drawFinder(3, 3)
  drawFinder(size - 4, 3)
  drawFinder(3, size - 4)

  // Alignment patterns, skipping the three finder corners.
  const coords = ALIGNMENT[version - 1]
  const last = coords.length - 1
  for (let i = 0; i < coords.length; i++) {
    for (let j = 0; j < coords.length; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) continue
      const cx = coords[i]
      const cy = coords[j]
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          setFunction(cy + dy, cx + dx, Math.max(Math.abs(dx), Math.abs(dy)) !== 1)
        }
      }
    }
  }

  // Reserve format-information areas (real bits drawn per mask later).
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      setFunction(8, i, false)
      setFunction(i, 8, false)
    }
  }
  setFunction(8, 8, false)
  for (let i = 0; i < 8; i++) {
    setFunction(size - 1 - i, 8, false)
    setFunction(8, size - 1 - i, false)
  }
  // Dark module.
  setFunction(size - 8, 8, true)

  // Version information (v≥7): two 3×6 blocks.
  if (version >= 7) {
    const bits = versionBits(version)
    for (let i = 0; i < 18; i++) {
      const bit = ((bits >>> i) & 1) === 1
      const a = size - 11 + (i % 3)
      const b = Math.floor(i / 3)
      setFunction(a, b, bit)
      setFunction(b, a, bit)
    }
  }

  return { size, modules, reserved }
}

/** Write the data bits into every non-reserved module, two columns at a time. */
function placeData(modules, reserved, size, codewords) {
  const totalBits = codewords.length * 8
  let bit = 0
  let upward = true

  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5 // skip the vertical timing column
    for (let vert = 0; vert < size; vert++) {
      for (let j = 0; j < 2; j++) {
        const col = right - j
        const row = upward ? size - 1 - vert : vert
        const idx = row * size + col
        if (reserved[idx]) continue
        if (bit < totalBits) {
          modules[idx] = (codewords[bit >>> 3] >>> (7 - (bit & 7))) & 1
          bit++
        } else {
          modules[idx] = 0
        }
      }
    }
    upward = !upward
  }
}

/** Draw the 15-bit format information for one mask, both copies. */
function drawFormat(modules, size, level, mask) {
  const bits = formatBits(level, mask)
  const put = (r, c, i) => {
    modules[r * size + c] = (bits >>> i) & 1
  }
  // Copy 1, around the top-left finder. `put(row, col, bit)`.
  for (let i = 0; i <= 5; i++) put(i, 8, i)
  put(7, 8, 6)
  put(8, 8, 7)
  put(8, 7, 8)
  for (let i = 9; i < 15; i++) put(8, 14 - i, i)
  // Copy 2, split between the other two finders.
  for (let i = 0; i < 8; i++) put(8, size - 1 - i, i)
  for (let i = 8; i < 15; i++) put(size - 15 + i, 8, i)
  // The always-dark module.
  modules[(size - 8) * size + 8] = 1
}

// ---------------------------------------------------------------------------
// Mask penalty scoring (ISO/IEC 18004 §8.8.2)
// ---------------------------------------------------------------------------

function penalty(modules, size) {
  const at = (r, c) => modules[r * size + c] === 1
  let score = 0

  // Rule 1: runs of five or more same-coloured modules.
  for (let r = 0; r < size; r++) {
    let run = 1
    for (let c = 1; c < size; c++) {
      if (at(r, c) === at(r, c - 1)) run++
      else {
        if (run >= 5) score += run - 2
        run = 1
      }
    }
    if (run >= 5) score += run - 2
  }
  for (let c = 0; c < size; c++) {
    let run = 1
    for (let r = 1; r < size; r++) {
      if (at(r, c) === at(r - 1, c)) run++
      else {
        if (run >= 5) score += run - 2
        run = 1
      }
    }
    if (run >= 5) score += run - 2
  }

  // Rule 2: 2×2 blocks of one colour.
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = at(r, c)
      if (v === at(r, c + 1) && v === at(r + 1, c) && v === at(r + 1, c + 1)) score += 3
    }
  }

  // Rule 3: 1:1:3:1:1 finder-like patterns with four light modules on a side.
  const PATTERN = [true, false, true, true, true, false, true]
  const matches = (get, i) => {
    for (let k = 0; k < 7; k++) if (get(i + k) !== PATTERN[k]) return false
    return true
  }
  const lightAround = (get, i, limit) => {
    for (let k = -4; k <= -1; k++) if (i + k >= 0 && get(i + k)) return false
    for (let k = 7; k <= 10; k++) if (i + k < limit && get(i + k)) return false
    return true
  }
  for (let r = 0; r < size; r++) {
    const get = (i) => at(r, i)
    for (let c = 0; c <= size - 7; c++) if (matches(get, c) && lightAround(get, c, size)) score += 40
  }
  for (let c = 0; c < size; c++) {
    const get = (i) => at(i, c)
    for (let r = 0; r <= size - 7; r++) if (matches(get, r) && lightAround(get, r, size)) score += 40
  }

  // Rule 4: deviation of the dark proportion from 50%.
  let dark = 0
  for (let i = 0; i < modules.length; i++) dark += modules[i]
  const total = size * size
  const k = Math.floor((Math.abs(dark * 20 - total * 10) + total - 1) / total) - 1
  score += k * 10

  return score
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * @param {string} text
 * @param {{ ecLevel?: 'L'|'M'|'Q'|'H', minVersion?: number, maxVersion?: number }} [options]
 * @returns {boolean[][]} square matrix, true = dark module
 */
export function encodeQr(text, options = {}) {
  const ecLevel = options.ecLevel || 'M'
  const minVersion = Math.max(1, options.minVersion || 1)
  const maxVersion = Math.min(10, options.maxVersion ?? 10)
  if (!EC_LEVELS.includes(ecLevel)) throw new Error(`Unknown EC level: ${ecLevel}`)

  const bytes = new TextEncoder().encode(text)

  let version = 0
  for (let v = minVersion; v <= maxVersion; v++) {
    const dataCapacity = TOTAL_CODEWORDS[v - 1] - EC_TOTAL[ecLevel][v - 1]
    const needed = 4 + (v < 10 ? 8 : 16) + bytes.length * 8
    if (needed <= dataCapacity * 8) {
      version = v
      break
    }
  }
  if (!version) {
    throw new Error(`Payload of ${bytes.length} bytes does not fit versions ${minVersion}–${maxVersion} at ${ecLevel}`)
  }

  const dataCapacity = TOTAL_CODEWORDS[version - 1] - EC_TOTAL[ecLevel][version - 1]
  const data = dataCodewords(bytes, version, dataCapacity)
  const codewords = interleave(data, ecLevel, version)

  const { size, modules, reserved } = buildMatrix(version)
  placeData(modules, reserved, size, codewords)

  // Try every mask, keep the one with the lowest penalty.
  let best = null
  let bestScore = Infinity
  for (let mask = 0; mask < 8; mask++) {
    const candidate = Uint8Array.from(modules)
    const fn = MASK_FNS[mask]
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const idx = r * size + c
        if (!reserved[idx] && fn(r, c)) candidate[idx] ^= 1
      }
    }
    drawFormat(candidate, size, ecLevel, mask)
    const score = penalty(candidate, size)
    if (score < bestScore) {
      bestScore = score
      best = candidate
    }
  }

  const out = Array.from({ length: size }, (_, r) =>
    Array.from({ length: size }, (_, c) => best[r * size + c] === 1),
  )
  return out
}
