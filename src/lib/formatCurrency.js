import { restaurant } from '../config/restaurant.js'

/**
 * Formats integer minor units as Nigerian naira.
 * Whole naira lose the decimals: 750000 -> ₦7,500, 850050 -> ₦8,500.50.
 * The only place in the app allowed to format money.
 */
export function formatCurrency(cents) {
  if (!Number.isFinite(cents)) return ''

  const isWhole = cents % 100 === 0
  return new Intl.NumberFormat(restaurant.locale, {
    style: 'currency',
    currency: restaurant.currency,
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cents / 100)
}
