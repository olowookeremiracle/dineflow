import Button from '../../components/ui/Button.jsx'
import { formatCurrency } from '../../lib/formatCurrency.js'

export default function CartSummary({ subtotal, count }) {
  return (
    <section
      aria-labelledby="summary-title"
      className="rounded-card border border-line bg-card p-5 md:p-6"
    >
      <h2 id="summary-title" className="text-h4">
        Order summary
      </h2>

      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">
            Subtotal · {count} {count === 1 ? 'item' : 'items'}
          </dt>
          <dd className="tabular-nums">{formatCurrency(subtotal)}</dd>
        </div>
      </dl>

      <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-line pt-4">
        <span className="text-sm font-medium">Total</span>
        <span className="price text-accent">{formatCurrency(subtotal)}</span>
      </div>

      <Button to="/checkout" size="lg" full className="mt-5">
        Continue to checkout
      </Button>

      <p className="mt-3 text-meta text-muted">
        You’ll add your name and table next. The kitchen gets the order on WhatsApp.
      </p>
    </section>
  )
}
