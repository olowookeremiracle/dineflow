import { useId } from 'react'
import { cn } from '../../lib/cn.js'

export default function Input({
  label,
  hint,
  error,
  id,
  className,
  wrapperClassName,
  required = false,
  ...props
}) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const hintId = hint ? `${fieldId}-hint` : undefined
  const errorId = error ? `${fieldId}-error` : undefined
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined

  return (
    <div className={cn('flex flex-col gap-2', wrapperClassName)}>
      {label && (
        <label htmlFor={fieldId} className="label text-muted">
          {label}
          {required && <span className="ml-1 text-accent">*</span>}
        </label>
      )}
      <input
        id={fieldId}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        required={required}
        className={cn(
          'h-12 w-full rounded-field border bg-card px-4 text-body text-ink transition-colors dur-1',
          'placeholder:text-muted/70',
          error ? 'border-danger' : 'border-line focus:border-accent',
          className,
        )}
        {...props}
      />
      {error ? (
        <p id={errorId} className="text-meta text-danger">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className="text-meta text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  )
}
