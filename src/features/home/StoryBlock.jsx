import { Link } from 'react-router-dom'
import Section from '../../components/layout/Section.jsx'
import Container from '../../components/layout/Container.jsx'
import Reveal from '../../components/Reveal.jsx'

export default function StoryBlock() {
  return (
    <Section tone="surface">
      <Container>
        <Reveal>
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
            <div className="overflow-hidden rounded-card bg-card">
              <img
                src="/images/venue/venue-dining-room.jpg"
                alt="The dining room at dusk, with arched ceilings, pendant lights and set tables."
                width={1600}
                height={1067}
                loading="lazy"
                decoding="async"
                className="aspect-3/2 w-full object-cover"
              />
            </div>

            <div>
              <p className="label text-muted">The room</p>
              <h2 className="mt-3 measure-title text-h2">Breakfast through dinner, every day.</h2>
              <p className="mt-4 measure-body text-body text-muted">
                The dining room opens at seven and stays open all day. Coffee and pastries in the
                morning, a short lunch, then dinner until late.
              </p>
              <p className="mt-4 measure-body text-body text-muted">
                Everything is made in-house, from the bread to the stocks. The menu follows what the
                market has that week, so it changes more often than the calendar.
              </p>
              <Link
                to="/about"
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand underline-offset-4 transition-colors dur-1 hover:underline"
              >
                More about us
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
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
