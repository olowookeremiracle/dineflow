import { useEffect, useId, useRef } from 'react'
import { cn } from '../../lib/cn.js'

/**
 * Uses the native <dialog> element: modal focus trapping, inert background and
 * Esc handling come from the platform. Motion is CSS (see base.css .df-sheet).
 * Bottom sheet on mobile, right panel from 768px.
 */
export default function Sheet({ open, onClose, title, children, footer, className }) {
  const ref = useRef(null)
  const lastFocused = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return

    if (open && !dialog.open) {
      lastFocused.current = document.activeElement
      dialog.showModal()
      document.documentElement.classList.add('no-scroll')
    }

    if (!open && dialog.open) {
      dialog.close()
      document.documentElement.classList.remove('no-scroll')
      if (lastFocused.current instanceof HTMLElement) lastFocused.current.focus()
    }
  }, [open])

  useEffect(() => {
    return () => document.documentElement.classList.remove('no-scroll')
  }, [])

  return (
    <dialog
      ref={ref}
      className="df-sheet"
      aria-labelledby={title ? titleId : undefined}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
    >
      <div className={cn('df-sheet__panel', className)}>
        <div className="df-sheet__handle" />
        <header className="flex items-start justify-between gap-4 px-5 pt-4 pb-3 md:px-6">
          <h2 id={titleId} className="text-h4">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-11 shrink-0 place-items-center rounded-pill text-muted transition-colors dur-1 hover:bg-surface hover:text-ink"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6 md:px-6">{children}</div>
        {footer && <div className="border-t border-line p-5 md:p-6">{footer}</div>}
      </div>
    </dialog>
  )
}
