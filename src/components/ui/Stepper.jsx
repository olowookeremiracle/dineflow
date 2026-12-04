import { cn } from '../../lib/cn.js'

export default function Stepper({ value, onDecrease, onIncrease, label = 'Quantity', className }) {
  return (
    <div className={cn('inline-flex items-center gap-1 rounded-pill border border-line p-1', className)}>
      <button
        type="button"
        onClick={onDecrease}
        aria-label={`Decrease ${label.toLowerCase()}`}
        className="grid size-11 place-items-center rounded-pill text-ink transition-colors dur-1 hover:bg-surface"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M6 12h12" />
        </svg>
      </button>
      <span
        aria-live="polite"
        className="min-w-8 text-center text-sm font-medium tabular-nums"
        aria-label={`${label}: ${value}`}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        aria-label={`Increase ${label.toLowerCase()}`}
        className="grid size-11 place-items-center rounded-pill text-ink transition-colors dur-1 hover:bg-surface"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M12 6v12M6 12h12" />
        </svg>
      </button>
    </div>
  )
}
