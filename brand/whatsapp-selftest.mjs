// Node self-test for the WhatsApp order message (AGENTS.md §6).
// Run: node brand/whatsapp-selftest.mjs
import { buildWhatsAppMessage, openWhatsApp } from '../src/lib/buildWhatsAppMessage.js'
import { formatCurrency } from '../src/lib/formatCurrency.js'
import { dishById } from '../src/config/menu.js'
import { restaurant } from '../src/config/restaurant.js'

const DINNER_ID = 'dinner-charred-octopus' // Charred Octopus, 2600
const DRINKS_ID = 'drinks-matcha-latte' // Iced Matcha Latte, 600

const lines = [
  { id: DINNER_ID, qty: 2, note: '' },
  { id: DRINKS_ID, qty: 1 },
]
const subtotal = lines.reduce((sum, l) => sum + dishById[l.id].price * l.qty, 0)
const total = subtotal
const note = 'no onions on the octopus'

const msg = buildWhatsAppMessage({
  lines,
  items: dishById,
  table: 12,
  name: 'Ada',
  note,
  subtotal,
  total,
})

const failures = []
function check(label, actual, expected) {
  const ok = actual === expected
  if (!ok) failures.push(`FAIL ${label}\n  expected: ${JSON.stringify(expected)}\n  actual:   ${JSON.stringify(actual)}`)
  return ok
}
function checkTrue(label, cond, detail) {
  if (!cond) failures.push(`FAIL ${label}${detail ? `\n  ${detail}` : ''}`)
}

// 1. Header: single-asterisk bold, em dash (U+2014)
check('first line is bold header', msg.split('\n')[0], `*New order — ${restaurant.name}*`)

// 2. Multiplication sign U+00D7, no bare ' x '
checkTrue('contains × (U+00D7)', msg.includes('\u00D7'))
checkTrue('no bare " x "', !/\s x\s/.test(msg))

// 3. Line format: qty × DishName — price, money via formatCurrency
const expectedLine1 = `2\u00D7 ${dishById[DINNER_ID].name} — ${formatCurrency(dishById[DINNER_ID].price * 2)}`
const expectedLine2 = `1\u00D7 ${dishById[DRINKS_ID].name} — ${formatCurrency(dishById[DRINKS_ID].price)}`
const expectedMsg = [
  `*New order — ${restaurant.name}*`,
  'Table: 12',
  'Name: Ada',
  '',
  expectedLine1,
  expectedLine2,
  '',
  `Subtotal: ${formatCurrency(subtotal)}`,
  `Total: ${formatCurrency(total)}`,
  '',
  `Note: ${note}`,
].join('\n')
check('full message with note', msg, expectedMsg)

// 4. Subtotal and Total rows both present
checkTrue('has Subtotal:', msg.includes('Subtotal:'))
checkTrue('has Total:', msg.includes('Total:'))

// 5. No note / no table / no name case: rows omitted entirely
const bare = buildWhatsAppMessage({ lines, items: dishById, subtotal, total })
const bareExpected = [
  `*New order — ${restaurant.name}*`,
  '',
  expectedLine1,
  expectedLine2,
  '',
  `Subtotal: ${formatCurrency(subtotal)}`,
  `Total: ${formatCurrency(total)}`,
].join('\n')
check('message without note/table/name', bare, bareExpected)
checkTrue('no empty "Note:" row', !/\nNote: ?$/.test(bare))
checkTrue('no empty "Table:" row', !/\nTable: ?$/.test(bare))
checkTrue('no empty "Name:" row', !/\nName: ?$/.test(bare))

// Line counts: with note = 11 lines, without = 8
check('line count with note', msg.split('\n').length, 11)
check('line count without note', bare.split('\n').length, 7)

// 6. openWhatsApp returns the encoded wa.me URL and is safe in Node (no window)
const url = openWhatsApp(msg)
checkTrue('URL starts with expected wa.me prefix', url.startsWith(`https://wa.me/${restaurant.whatsapp}?text=`))
check('URL text decodes back to message', decodeURIComponent(url.split('?text=')[1]), msg)

if (failures.length) {
  console.error(failures.join('\n'))
  console.error(`\nWHATSAPP FAIL (${failures.length})`)
  console.log('--- sample of produced message ---')
  console.log(msg)
  process.exit(1)
}

console.log('--- sample message (with note) ---')
console.log(msg)
console.log(`\nSample line 1 money check: ${expectedLine1}`)
console.log(`URL: ${url.slice(0, 80)}...`)
console.log('WHATSAPP PASS')
