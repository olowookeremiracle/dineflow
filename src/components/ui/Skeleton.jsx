import { cn } from '../../lib/cn.js'

export default function Skeleton({ className, rounded = 'rounded-card' }) {
  return (
    <div aria-hidden="true" className={cn('animate-pulse bg-line/70', rounded, className)} />
  )
}
