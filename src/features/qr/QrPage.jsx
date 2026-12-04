import { useSearchParams } from 'react-router-dom'
import Container from '../../components/layout/Container.jsx'
import Logo from '../../components/brand/Logo.jsx'
import Button from '../../components/ui/Button.jsx'
import QrCode from '../../components/ui/QrCode.jsx'
import { restaurant } from '../../config/restaurant.js'
import { useNoindex } from '../../lib/useNoindex.js'
import { usePageMeta } from '../../lib/usePageMeta.js'
// Print rules ship with the page so a printed sheet never depends on a themed token.
import '../../styles/print.css'

/**
 * Staff utility: a printable QR card for the table. The code points at the live
 * origin so the scanned link always reaches this deployment, and ?table=<n>
 * carries the table number through to the menu.
 */
export default function QrPage() {
  useNoindex()
  usePageMeta({ title: 'Table QR code' })
  const [params] = useSearchParams()
  const table = params.get('table')

  const encodedUrl = `${window.location.origin}/menu${table ? `?table=${encodeURIComponent(table)}` : ''}`

  return (
    <Container className="flex flex-col items-center py-16 md:py-24">
      <div className="qr-card flex w-full max-w-xs flex-col items-center gap-5 rounded-card border border-line bg-card p-8 text-center shadow-2">
        <Logo variant="full" context="default" size="md" className="no-print" />

        <p className="label text-muted">For the table</p>

        <h1 className="text-h4 text-ink">Scan for the menu</h1>

        {/* Dark modules fill with currentColor, so the wrapper sets the ink colour.
            A fixed light surface keeps the code scannable in dark mode too. */}
        <div className="rounded-field bg-qr-surface p-3 text-qr-ink">
          <QrCode value={encodedUrl} size={280} />
        </div>

        <p className="text-body text-ink">{restaurant.name}</p>

        {table && <p className="label text-muted">Table {table}</p>}

        <div className="no-print mt-2 flex w-full flex-col items-center gap-2">
          <Button variant="secondary" onClick={() => window.print()}>
            Print
          </Button>
          <p className="max-w-48 text-meta text-muted">
            This page is for the table — print it or show it on a screen.
          </p>
        </div>
      </div>
    </Container>
  )
}
