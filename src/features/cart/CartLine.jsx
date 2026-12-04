import Stepper from '../../components/ui/Stepper.jsx'
import { dishById } from '../../config/menu.js'
import { formatCurrency } from '../../lib/formatCurrency.js'

export default function CartLine({ line, onQty, onRemove }) {
  const dish = dishById[line.id]
  if (!dish) return null

  return (
    <li className="flex gap-4 border-b border-line py-5 first:pt-0">
      <img
        src={dish.image}
        alt=""
        width={160}
        height={160}
        loading="lazy"
        className="size-20 shrink-0 rounded-field bg-surface object-cover"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-sm font-medium">{dish.name}</h3>
          <span className="price shrink-0 text-ink">{formatCurrency(dish.price * line.qty)}</span>
        </div>

        <p className="text-meta text-muted">{formatCurrency(dish.price)} each</p>

        {line.note && <p className="text-meta text-muted">“{line.note}”</p>}

        <div className="mt-2 flex items-center justify-between gap-3">
          <Stepper
            value={line.qty}
            label={`${dish.name} quantity`}
            onDecrease={() => onQty(line.id, line.qty - 1)}
            onIncrease={() => onQty(line.id, line.qty + 1)}
          />
          <button
            type="button"
            onClick={() => onRemove(line.id)}
            className="inline-flex h-11 items-center px-1 text-meta text-muted underline-offset-4 transition-colors dur-1 hover:text-danger hover:underline"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  )
}
