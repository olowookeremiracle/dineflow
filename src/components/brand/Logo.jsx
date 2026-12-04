import { cn } from '../../lib/cn.js'

/**
 * Block Mark (direction B).
 * Colours come from the --logo-* tokens, so the same component renders correctly
 * on light, on dark, and on the fixed forest footer (data-context="footer").
 */
export default function Logo({ variant = 'full', context = 'default', size = 'sm', className }) {
  return (
    <span className={cn('logo inline-flex items-center gap-2.5 select-none', className)} data-context={context} data-size={size}>
      <span aria-hidden="true" className="logo__badge grid shrink-0 place-items-center bg-logo-badge-bg">
        <svg
          viewBox="0 0 24 24"
          className="logo__glyph"
          fill="none"
          stroke="var(--logo-badge-fg)"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 4.5v5" />
          <path d="M10.5 4.5v5" />
          <path d="M14 4.5v5" />
          <path d="M7 9.5h7" />
          <path d="M10.5 9.5v3c0 2.6 1.8 4 4 4s4-1.4 4-4" />
        </svg>
      </span>

      {variant === 'full' && (
        <span className="logo__word font-sans font-bold uppercase leading-none">
          <span className="text-logo-dine">Dine</span>
          <span className="text-logo-flow">Flow</span>
        </span>
      )}
      <span className="sr-only">DineFlow</span>
    </span>
  )
}
