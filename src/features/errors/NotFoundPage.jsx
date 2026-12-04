import { Link } from 'react-router-dom'
import Container from '../../components/layout/Container.jsx'
import Button from '../../components/ui/Button.jsx'
import Logo from '../../components/brand/Logo.jsx'
import { usePageMeta } from '../../lib/usePageMeta.js'

export default function NotFoundPage() {
  usePageMeta({ title: 'Page not found' })
  return (
    <Container className="flex min-h-96 flex-col items-center justify-center py-20 text-center">
      <Logo variant="mark" size="md" />
      <p className="label mt-8 text-muted">Error 404</p>
      <h1 className="mt-3 text-h1">This table isn’t set.</h1>
      <p className="mt-4 measure-body text-body text-muted">
        The page you were looking for has moved or never existed. The kitchen is still open.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button to="/menu" size="lg">
          Back to the menu
        </Button>
        <Button to="/" size="lg" variant="secondary">
          Home
        </Button>
      </div>
      <p className="mt-10 text-meta text-muted">
        Or{' '}
        <Link to="/visit" className="underline underline-offset-4 hover:text-ink">
          find the dining room
        </Link>
        .
      </p>
    </Container>
  )
}
