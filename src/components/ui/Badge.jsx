import { cn } from '../../lib/cn.js'

const tones = {
  neutral: 'bg-surface text-ink',
  brand: 'bg-brand-soft text-brand',
  accent: 'bg-accent-soft text-accent',
  success: 'bg-success/12 text-success',
  danger: 'bg-danger/12 text-danger',
}

export default function Badge({ tone = 'neutral', className, children }) {
  return (
    <span
      className={cn(
        'label inline-flex h-6 items-center rounded-pill px-2.5',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
