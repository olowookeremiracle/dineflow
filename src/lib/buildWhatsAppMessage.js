import { restaurant } from '../config/restaurant.js'
import { formatCurrency } from './formatCurrency.js'

/**
 * Builds the raw WhatsApp order text. The caller encodes it with
 * encodeURIComponent and opens https://wa.me/<number>?text=<message>.
 *
 * Format is fixed (AGENTS.md §6) — the restaurant relies on it.
 */
export function buildWhatsAppMessage({ lines, items, table, name, note, subtotal, total }) {
  const rows = ['*New order — ' + restaurant.name + '*']
  if (table) rows.push('Table: ' + table)
  if (name) rows.push('Name: ' + name)
  rows.push('')
  for (const l of lines) {
    const dish = items[l.id]
    if (!dish) continue
    const lineTotal = dish.price * l.qty
    rows.push(l.qty + '\u00D7 ' + dish.name + ' — ' + formatCurrency(lineTotal))
  }
  rows.push('')
  rows.push('Subtotal: ' + formatCurrency(subtotal))
  rows.push('Total: ' + formatCurrency(total))
  if (note) {
    rows.push('')
    rows.push('Note: ' + note)
  }
  return rows.join('\n')
}

/** Opens WhatsApp in a new tab with the pre-filled order. */
export function openWhatsApp(message) {
  // Build and return the URL first so the function stays testable in Node.
  const url = 'https://wa.me/' + restaurant.whatsapp + '?text=' + encodeURIComponent(message)
  if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer')
  }
  return url
}
