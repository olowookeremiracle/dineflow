import { Link } from 'react-router-dom'
import Section from '../../components/layout/Section.jsx'
import Container from '../../components/layout/Container.jsx'
import Reveal from '../../components/Reveal.jsx'
import FeaturedCard from './FeaturedCard.jsx'
import { featuredDishes } from '../../config/menu.js'

export default function FeaturedRail() {
  return (
    <Section tone="page">
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label text-muted">From the kitchen</p>
              <h2 className="mt-3 text-h2">Featured today</h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand underline-offset-4 transition-colors dur-1 hover:underline"
            >
              See the full menu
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

          <ul className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0">
            {featuredDishes.map((dish) => (
              <FeaturedCard key={dish.id} dish={dish} />
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  )
}
