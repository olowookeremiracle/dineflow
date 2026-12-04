import { cn } from '../../lib/cn.js'

const tones = {
  page: 'bg-page',
  surface: 'bg-surface',
}

/**
 * Vertical rhythm for a page section: 48px mobile, 80px ≥768, 112px ≥1200
 * (DESIGN.md §5). Sections stack on a page background or a `surface` band.
 */
export default function Section({ id, tone = 'page', className, children }) {
  return (
    <section id={id} className={cn('py-12 md:py-20 lg:py-28', tones[tone], className)}>
      {children}
    </section>
  )
}
