import { useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../../components/layout/Container.jsx'
import CartLine from './CartLine.jsx'
import CartSummary from './CartSummary.jsx'
import EmptyCart from './EmptyCart.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { usePageMeta } from '../../lib/usePageMeta.js'

export default function CartPage() {
  usePageMeta({
    title: 'Your order',
    description: 'Review your order before sending it to the kitchen on WhatsApp.',
  })
  const { items, count, subtotal, setQty, removeItem, clear } = useCart()
  const [confirmClear, setConfirmClear] = useState(false)

  if (count === 0) return <EmptyCart />

  function handleClear() {
    clear()
    setConfirmClear(false)
  }

  return (
    <Container className="py-10 md:py-14">
      <p className="label text-muted">Your order</p>
      <h1 className="mt-3 text-h1">Table order</h1>
      <p className="mt-4 measure-lede text-body text-muted">
        Check the quantities, then add your name and table at checkout.
      </p>

      <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-14">
        <div className="min-w-0 flex-1">
          <ul className="border-t border-line">
            {items.map((line) => (
              <CartLine
                key={line.id}
                line={line}
                onQty={setQty}
                onRemove={removeItem}
              />
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/menu"
              className="inline-flex h-11 items-center text-sm font-medium text-brand underline-offset-4 hover:underline"
            >
              Add more dishes
            </Link>

            {/* Clearing throws away every line, so it asks once before doing it. */}
            {confirmClear ? (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm text-muted">Clear all items?</span>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex h-11 items-center text-sm font-medium text-danger underline-offset-4 hover:underline"
                >
                  Yes, clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="inline-flex h-11 items-center text-sm text-muted underline-offset-4 transition-colors dur-1 hover:text-ink hover:underline"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex h-11 items-center text-sm text-muted underline-offset-4 transition-colors dur-1 hover:text-danger hover:underline"
              >
                Clear cart
              </button>
            )}
          </div>
        </div>

        <div className="lg:w-96 lg:shrink-0 lg:sticky lg:top-24">
          <CartSummary subtotal={subtotal} count={count} />
        </div>
      </div>
    </Container>
  )
}
