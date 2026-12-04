import { useEffect } from 'react'

/**
 * /qr is a staff utility, not a public page, so it must never be indexed.
 * The meta tag is injected on mount and removed on unmount, keeping the
 * document clean for every other route.
 */
export function useNoindex() {
  useEffect(() => {
    if (typeof document === 'undefined') return
    const tag = document.querySelector('meta[name="robots"][content="noindex"]') ?? document.createElement('meta')
    tag.setAttribute('name', 'robots')
    tag.setAttribute('content', 'noindex')
    document.head.appendChild(tag)
    return () => tag.remove()
  }, [])
}
