import { cn } from '../../lib/cn.js'

const variants = {
  outline: 'border border-line bg-card text-ink hover:border-brand hover:text-brand',
  solid: 'bg-brand text-page hover:bg-brand-strong',
  ghost: 'bg-transparent text-ink hover:bg-surface',
}

export default function IconButton({
  label,
  variant = 'outline',
  className,
  children,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        'inline-grid size-11 place-items-center rounded-pill transition-colors dur-1 disabled:pointer-events-none disabled:opacity-40',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
