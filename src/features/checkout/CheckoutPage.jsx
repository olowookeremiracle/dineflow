import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'
import { useLocalStorage } from '../../lib/useLocalStorage.js'
import { usePageMeta } from '../../lib/usePageMeta.js'
import { dishById } from '../../config/menu.js'
import { buildWhatsAppMessage, openWhatsApp } from '../../lib/buildWhatsAppMessage.js'
import { formatCurrency } from '../../lib/formatCurrency.js'
import Container from '../../components/layout/Container.jsx'
import Button from '../../components/ui/Button.jsx'
import Input from '../../components/ui/Input.jsx'
import TableField from './TableField.jsx'
import OrderReview from './OrderReview.jsx'
import SuccessState from './SuccessState.jsx'

/**
 * Checkout: name, table number, optional note, read-only order review, and the
 * WhatsApp hand-off. The order is only cleared *after* the WhatsApp tab opens,
 * and the success state confirms what was sent.
 *
 * Layout: the form + review are two columns at `lg` (review sticky), one
 * column on mobile — where the order review comes first, then the form and
 * the primary CTA.
 */
export default function CheckoutPage() {
  usePageMeta({
    title: 'Checkout',
    description: 'Add your name and table, then send your order to the kitchen on WhatsApp.',
  })
  const navigate = useNavigate()
  const { items, count, subtotal, clear } = useCart()

  // Seed the table field with the last number entered, so a returning guest
  // starts where they left off. `TableField` mirrors every change back to the
  // same key, so this is the single source of truth.
  const [seedTable] = useLocalStorage('dineflow.table', '')
  const [table, setTable] = useState(seedTable)
  const [name, setName] = useState('')
  const [note, setNote] = useState('')

  // Validation is inline, on blur. Empty is allowed in the inputs; the submit
  // handler re-checks so a keyboard user can't skip the blur.
  const [errors, setErrors] = useState({ name: '', table: '' })
  const [touched, setTouched] = useState({ name: false, table: false })
  const [sent, setSent] = useState(null)

  // `dishById` is already the `{ [line.id]: dish }` shape the message builder
  // wants, so pass it straight through.
  const itemsMap = dishById

  const total = subtotal

  const validate = () => {
    const next = {
      name: name.trim() ? '' : 'Enter your name so the kitchen knows whose order this is.',
      table: table.trim() ? '' : 'Add your table number.',
    }
    setErrors(next)
    setTouched({ name: true, table: true })
    return !next.name && !next.table
  }

  const handleSend = () => {
    if (!validate()) return
    const message = buildWhatsAppMessage({
      lines: items,
      items: itemsMap,
      table,
      name: name.trim(),
      note: note.trim() || undefined,
      subtotal,
      total,
    })
    // Open WhatsApp, then confirm — and only now clear the cart.
    openWhatsApp(message)
    setSent({ name: name.trim(), table, total, count })
    clear()
  }

  // Nothing to check out? Only when we're not mid-success (the cart is cleared
  // on send, so the success panel must not bounce the guest away).
  useEffect(() => {
    if (count === 0 && !sent) navigate('/menu', { replace: true })
  }, [count, sent, navigate])

  if (sent) {
    return (
      <Container className="flex flex-col items-center py-16 md:py-24">
        <SuccessState
          onNewOrder={() => {
            setSent(null)
            setTouched({ name: false, table: false })
            setErrors({ name: '', table: '' })
            setName('')
            setNote('')
            navigate('/menu')
          }}
          name={sent.name}
          table={sent.table}
          total={sent.total}
          count={sent.count}
        />
      </Container>
    )
  }

  return (
    <Container className="py-10 md:py-16">
      <p className="label text-muted">Checkout</p>
      <h1 className="mt-3 measure-display text-h1">Send your order.</h1>
      <p className="mt-4 measure-copy text-body text-muted">
        Add your name and table, check the order, then hand it to the kitchen on WhatsApp.
      </p>

      <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-14">
        {/* Form */}
        <div className="order-2 flex min-w-0 flex-1 flex-col gap-8 lg:order-1">
          <div className="rounded-card border border-line bg-card p-5 md:p-6">
            <h2 className="text-h4">Who is this for?</h2>

            <div className="mt-6 flex flex-col gap-6">
              <Input
                label="Your name"
                required
                value={name}
                hint="Shown on the order, so the kitchen knows who it's for."
                error={touched.name ? errors.name : ''}
                autoComplete="given-name"
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, name: true }))}
              />

              <TableField
                value={table}
                error={touched.table ? errors.table : ''}
                onChange={setTable}
                onBlur={() => setTouched((t) => ({ ...t, table: true }))}
              />

              <div className="flex flex-col gap-2">
                <label htmlFor="order-note" className="label text-muted">
                  A note for the kitchen
                  <span className="ml-1 text-muted/60">optional</span>
                </label>
                <textarea
                  id="order-note"
                  rows={3}
                  maxLength={140}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Allergies, extra heat, no onions on the octopus…"
                  className="w-full resize-none rounded-field border border-line bg-card px-4 py-3 text-body text-ink transition-colors dur-1 placeholder:text-muted/70 focus:border-accent"
                />
                <p className="text-meta text-muted">{note.length}/140</p>
              </div>
            </div>
          </div>

          <Button size="lg" full onClick={handleSend}>
            Send order on WhatsApp · {formatCurrency(total)}
          </Button>

          <p className="text-meta text-muted">
            WhatsApp opens with your order — send it to confirm. Nothing is charged.
          </p>
        </div>

        {/* Read-only review */}
        <div className="order-1 lg:sticky lg:top-24 lg:order-2 lg:w-96 lg:shrink-0">
          <OrderReview lines={items} subtotal={subtotal} total={total} count={count} />
        </div>
      </div>
    </Container>
  )
}
