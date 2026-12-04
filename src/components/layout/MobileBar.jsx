import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'
import { formatCurrency } from '../../lib/formatCurrency.js'

/**
 * Mobile-only sticky bar. It is the thumb-reach action on every page that can
 * grow a cart: "view order" from the menu, "continue" from the cart itself.
 * Checkout carries its own primary action, so the bar stays out of the way.
 */
export default function MobileBar() {
  const { count, subtotal } = useCart()
  const { pathname } = useLocation()

  if (count === 0 || pathname === '/checkout') return null

  const onCart = pathname === '/cart'

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card px-4 pt-3 pb-safe md:hidden">
      <Link
        to={onCart ? '/checkout' : '/cart'}
        className="flex h-12 items-center justify-between rounded-pill bg-accent px-5 text-on-accent"
      >
        <span className="text-sm font-medium">
          {count} {count === 1 ? 'item' : 'items'}
        </span>
        <span className="text-sm font-medium">
          {onCart ? 'Continue' : 'View order'} · {formatCurrency(subtotal)}
        </span>
      </Link>
    </div>
  )
}
