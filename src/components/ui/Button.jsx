import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn.js'

const base =
  'inline-flex items-center justify-center gap-2 rounded-pill font-medium transition-colors dur-1 disabled:pointer-events-none disabled:opacity-40'

const variants = {
  primary: 'bg-accent text-on-accent hover:bg-accent-strong',
  secondary: 'border border-line bg-transparent text-ink hover:border-brand hover:text-brand',
  ghost: 'bg-transparent text-brand hover:underline underline-offset-4',
  danger: 'bg-transparent text-danger hover:bg-danger/10',
}

const sizes = {
  sm: 'h-9 px-3.5 text-meta',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-6 text-body',
}

function buttonClassName({ variant = 'primary', size = 'md', full = false, className } = {}) {
  return cn(base, variants[variant], sizes[size], full && 'w-full', className)
}

/**
 * One control, three elements. `to` and `href` exist so navigation never nests a
 * button inside an anchor, which is invalid and breaks keyboard users.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  full = false,
  to,
  href,
  type = 'button',
  className,
  children,
  ...props
}) {
  const classes = buttonClassName({ variant, size, full, className })

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
