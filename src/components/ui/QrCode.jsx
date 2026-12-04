import { useMemo } from 'react'
import { cn } from '../../lib/cn.js'
import { encodeQr } from '../../lib/qr.js'

/**
 * Inline SVG QR code for print-oriented pages.
 *
 * Dark modules are a single `<path>` filled with `currentColor`; the light
 * background is transparent, so a white parent prints clean and any `text-*`
 * token controls the ink. `value` encodes byte-by-byte in UTF-8.
 */
export default function QrCode({ value, size = 240, ecLevel = 'M', className }) {
  const matrix = useMemo(() => encodeQr(value, { ecLevel }), [value, ecLevel])

  // 4-module quiet zone on every side; module 0 = one module unit.
  const dim = matrix.length
  const total = dim + 8
  const offset = 4
  const viewBox = `0 0 ${total} ${total}`

  // One compact path: a unit square at each dark module.
  const d = useMemo(() => {
    let path = ''
    for (let r = 0; r < dim; r++) {
      const y = r + offset
      for (let c = 0; c < dim; c++) {
        if (!matrix[r][c]) continue
        const x = c + offset
        path += `${path ? 'Z' : ''}M${x} ${y}h1v1h-1`
      }
    }
    return path
  }, [matrix, dim, offset])

  return (
    <svg
      role="img"
      aria-label={`QR code: ${value}`}
      viewBox={viewBox}
      width={size}
      height={size}
      shapeRendering="crispEdges"
      className={cn('block', className)}
    >
      <path d={d} fill="currentColor" />
    </svg>
  )
}
