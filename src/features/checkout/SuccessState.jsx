import { useEffect, useState } from 'react'
import Button from '../../components/ui/Button.jsx'
import { formatCurrency } from '../../lib/formatCurrency.js'

function SuccessMark() {
  return (
    <span className="grid size-12 place-items-center rounded-full bg-success/10 text-success" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden="true">
        <path d="M5 12.5 10 17.5 19 7" />
      </svg>
    </span>
  )
}

export default function SuccessState({ onNewOrder, name, table, total, count }) {
  // The `.reveal` primitive in base.css is the sanctioned opacity + 16px rise
  // (`--dur-reveal` / `--ease-brand`), and it already collapses to no motion
  // under `prefers-reduced-motion`. Flip `data-visible` on the next frame so the
  // transition actually runs instead of starting already-visible.
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const who = (name || '').trim()
  const where = (table || '').trim()

  // "For Ada, table 12" / "For Ada" / "Table 12" — never a dangling comma.
  let attribution = ''
  if (who && where) attribution = `For ${who}, table ${where}`
  else if (who) attribution = `For ${who}`
  else if (where) attribution = `Table ${where}`

  const itemCount = Number(count) || 0
  const hasTotals = itemCount > 0 || Number(total) > 0

  return (
    <section
      role="status"
      data-visible={shown}
      className="reveal mx-auto grid w-full max-w-md place-items-center rounded-card border border-line bg-card p-6 text-center shadow-2 sm:p-8"
    >
      <SuccessMark />
      <h1 className="mt-5 text-h2 font-serif">Order sent successfully.</h1>
      <p className="mt-3 text-body text-muted">
        We'll get back to you immediately - Kindly check back in a minute
      </p>

      {attribution && <p className="mt-3 text-body text-muted">{attribution}</p>}

      {hasTotals && (
        <p className="mt-2 text-meta text-muted">
          {itemCount} {itemCount === 1 ? 'item' : 'items'} · {formatCurrency(total)}
        </p>
      )}

      <div className="mt-6 w-full">
        <Button size="lg" full onClick={onNewOrder}>
          Start a new order
        </Button>
      </div>
    </section>
  )
}
