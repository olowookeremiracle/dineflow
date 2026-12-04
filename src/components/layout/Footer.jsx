import { Link } from 'react-router-dom'
import Container from './Container.jsx'
import Logo from '../brand/Logo.jsx'
import { restaurant } from '../../config/restaurant.js'

const exploreLinks = [
  { to: '/menu', label: 'Menu' },
  { to: '/visit', label: 'Visit' },
  { to: '/about', label: 'About' },
  { to: '/qr', label: 'QR code' },
  { to: '/privacy', label: 'Privacy' },
]

function SocialIcon({ label }) {
  if (label === 'Instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (label === 'TikTok') {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5" />
        <path d="M14 4c.5 2.6 2.3 4.4 5 4.7" />
      </svg>
    )
  }

  return null
}

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-footer-line bg-footer text-on-dark">
      <Container wide className="py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="DineFlow home" className="inline-block rounded-field">
              <Logo context="footer" size="md" />
            </Link>
            <p className="mt-5 measure-tagline text-sm text-on-dark-muted">{restaurant.tagline}</p>

            <a
              href={`https://wa.me/${restaurant.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-pill border border-footer-line px-4 text-sm text-on-dark transition-colors dur-1 hover:border-accent-bright hover:text-accent-bright"
            >
              Order on WhatsApp
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </a>

            <div className="mt-6 flex flex-wrap gap-2">
              {restaurant.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${restaurant.name} on ${s.label}`}
                  className="grid size-11 place-items-center rounded-full border border-footer-line text-on-dark-muted transition-colors dur-1 hover:border-on-dark hover:text-on-dark"
                >
                  <SocialIcon label={s.label} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="label text-on-dark-muted">Explore</h2>
            <ul className="mt-4 text-sm">
              {exploreLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="inline-flex min-h-11 items-center text-on-dark transition-colors dur-1 hover:text-accent-bright"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="label text-on-dark-muted">Find us</h2>
            <address className="mt-4 text-sm leading-relaxed text-on-dark-muted not-italic">
              {restaurant.address.line1}
              <br />
              {restaurant.address.line2}
            </address>
            <a
              href={`https://wa.me/${restaurant.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex min-h-11 items-center text-sm text-on-dark transition-colors dur-1 hover:text-accent-bright"
            >
              {restaurant.phoneDisplay}
            </a>
          </div>

          <div className="lg:col-span-3">
            <h2 className="label text-on-dark-muted">Hours</h2>
            <dl className="mt-4 space-y-3 text-sm">
              {restaurant.hours.map((h) => (
                <div key={h.days} className="flex items-baseline justify-between gap-3">
                  <dt className="whitespace-nowrap text-on-dark-muted">{h.days}</dt>
                  <dd className="tabular-nums whitespace-nowrap text-on-dark">
                    {h.open}–{h.close}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-footer-line pt-6 text-xs text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {restaurant.legalName}. All rights reserved.</p>
          <p>Ordering by WhatsApp · No account needed</p>
        </div>
      </Container>
    </footer>
  )
}
