import { useCallback, useState } from 'react'

/**
 * useState, seeded from localStorage and kept in sync with it.
 * Never throws or blocks render: corrupt JSON and storage failures fall back
 * to `initial`, matching the cart's silent-fallback contract.
 */
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw === null) return initial
      const parsed = JSON.parse(raw)
      // Only fall back on type mismatch: JSON "null" is a valid value.
      return parsed === null ? initial : parsed
    } catch {
      return initial
    }
  })

  const set = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? next(prev) : next
        try {
          localStorage.setItem(key, JSON.stringify(resolved))
        } catch {
          /* storage full or private mode: state still updates for this session */
        }
        return resolved
      })
    },
    [key],
  )

  return [value, set]
}
