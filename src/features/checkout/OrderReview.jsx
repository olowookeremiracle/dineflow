import { dishById } from '../../config/menu.js'
import { formatCurrency } from '../../lib/formatCurrency.js'

/**
 * Read-only preview of the cart, exactly as it will reach the kitchen.
 * No steppers, no remove — the only place to edit the order is /cart.
 */
export default function OrderReview({ lines, subtotal, total, count }) {
  const visibleLines = (lines || []).filter((line) => dishById[line.id])

  return (
    <section
      aria-labelledby="order-review-title"
      className="rounded-card border border-line bg-card p-5 md:p-6"
    >
      <h2 id="order-review-title" className="text-h4">
        Your order
      </h2>

      {visibleLines.length > 0 ? (
        <ul className="mt-4">
          {visibleLines.map((line) => {
            const dish = dishById[line.id]
            return (
              <li key={line.id} className="flex gap-4 border-b border-line py-4 first:pt-0">
                <img
                  src={dish.image}
                  alt=""
                  width={64}
                  height={64}
                  loading="lazy"
                  className="size-16 shrink-0 rounded-field bg-surface object-cover"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-sm font-medium">
                      {line.qty} × {dish.name}
                    </p>
                    <span className="price shrink-0 text-ink">
                      {formatCurrency(dish.price * line.qty)}
                    </span>
                  </div>
                  {line.note && (
                    <p className="mt-1 text-meta text-muted">“{line.note}”</p>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-muted">Nothing to review yet.</p>
      )}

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
        <span className="price text-accent">{formatCurrency(total)}</span>
      </div>
    </section>
  )
}
