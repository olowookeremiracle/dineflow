/**
 * Joins class names. Falsy values are dropped, nested arrays are flattened.
 * Deliberately dependency-free: we do not merge conflicting Tailwind classes,
 * so components must not pass conflicting utilities to the same element.
 */
export function cn(...parts) {
  return parts.flat(Infinity).filter(Boolean).join(' ')
}
