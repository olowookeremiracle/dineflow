import { useEffect } from 'react'

const SUFFIX = ' · DineFlow'

/**
 * Per-route `<title>` and meta description. Mounted by a page, removed on
 * unmount so the next route starts from a clean document. Guarded for
 * non-browser environments; never throws.
 */
export function usePageMeta({ title, description } = {}) {
  useEffect(() => {
    if (typeof document === 'undefined') return

    const prevTitle = document.title
    if (title) document.title = title.endsWith(SUFFIX) ? title : `${title}${SUFFIX}`

    const tag = document.querySelector('meta[name="description"]')
    const prevDescription = tag?.getAttribute('content') ?? null
    if (description && tag) tag.setAttribute('content', description)

    return () => {
      document.title = prevTitle
      if (tag && prevDescription !== null) tag.setAttribute('content', prevDescription)
    }
  }, [title, description])
}
