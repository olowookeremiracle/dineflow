import Section from '../../components/layout/Section.jsx'
import Container from '../../components/layout/Container.jsx'
import Reveal from '../../components/Reveal.jsx'
import Button from '../../components/ui/Button.jsx'
import { restaurant } from '../../config/restaurant.js'

export default function VisitBlock() {
  return (
    <Section tone="page">
      <Container>
        <Reveal>
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <p className="label text-muted">Visit</p>
              <h2 className="mt-3 measure-title text-h2">Come by for coffee, stay for dinner.</h2>

              <h3 className="label mt-8 font-sans text-muted">Hours</h3>
              <dl className="mt-4 divide-y divide-line border-y border-line">
                {restaurant.hours.map((entry) => (
                  <div key={entry.days} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-sm text-muted">{entry.days}</dt>
                    <dd className="text-sm tabular-nums text-ink">
                      {entry.open}–{entry.close}
                    </dd>
                  </div>
                ))}
              </dl>

              <h3 className="label mt-8 font-sans text-muted">Find us</h3>
              <address className="mt-4 not-italic text-body text-ink">
                <p>{restaurant.address.line1}</p>
                <p>{restaurant.address.line2}</p>
              </address>
              <a
                href={`tel:${restaurant.phoneDisplay.replaceAll(' ', '')}`}
                className="mt-3 inline-flex min-h-11 items-center text-sm text-ink underline-offset-4 transition-colors dur-1 hover:text-brand hover:underline"
              >
                {restaurant.phoneDisplay}
              </a>
            </div>

            <div className="md:self-center">
              <h3 className="label font-sans text-muted">Getting here</h3>
              <p className="mt-4 measure-body text-body text-muted">
                Two minutes from the waterfront, with tables inside and a few on the pavement.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={restaurant.address.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                >
                  Get directions
                </Button>
                <Button to="/visit" variant="secondary">
                  Visit page
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
