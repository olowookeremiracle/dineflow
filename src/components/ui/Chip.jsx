import { cn } from '../../lib/cn.js'

export default function Chip({ active = false, className, children, ...props }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        'inline-flex h-11 shrink-0 items-center rounded-pill border px-4.5 text-sm font-medium transition-colors dur-2',
        active
          ? 'border-transparent bg-brand text-page'
          : 'border-line bg-card text-ink hover:border-brand hover:text-brand',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
