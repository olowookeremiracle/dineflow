import { restaurant } from '../../config/restaurant.js'

const telHref = `tel:${restaurant.phoneDisplay.replace(/[^\d+]/g, '')}`

export default function ContactLinks() {
  return (
    <div>
      <h2 className="label font-sans text-muted">Contact</h2>
      <address className="mt-2 flex flex-col items-start not-italic">
        <a
          href={telHref}
          className="inline-flex min-h-11 items-center text-sm text-ink underline-offset-4 transition-colors dur-1 hover:text-brand hover:underline"
        >
          {restaurant.phoneDisplay}
        </a>
        <a
          href={`mailto:${restaurant.email}`}
          className="inline-flex min-h-11 items-center text-sm text-ink underline-offset-4 transition-colors dur-1 hover:text-brand hover:underline"
        >
          {restaurant.email}
        </a>
      </address>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
        {restaurant.socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center text-sm text-brand underline-offset-4 transition-colors dur-1 hover:underline"
            >
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
