import Container from '../../components/layout/Container.jsx'
import Button from '../../components/ui/Button.jsx'
import { restaurant } from '../../config/restaurant.js'

/**
 * Full-bleed opening. The image is eager because it is the first paint. A flat
 * black overlay, not a brand tint, keeps the display copy legible everywhere.
 * Height comes from the centred copy, so the hero never leaves a dead band
 * above the headline.
 */
export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-footer">
      <img
        src="/images/hero/hero-main.jpg"
        alt="A table set with a whole roast fish, roast chicken, potatoes, Yorkshire puddings and greens."
        width={1600}
        height={1200}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 size-full object-cover object-right md:object-center"
      />

      <div aria-hidden="true" className="absolute inset-0 bg-hero-overlay" />

      <Container className="relative flex flex-col items-center py-32 text-center md:py-36 lg:py-40">
        <h1 id="hero-title" className="measure-display font-sans text-display font-medium text-on-dark df-on-media">
          {restaurant.tagline}
        </h1>
        <p className="mt-4 measure-lede text-body text-on-dark df-on-media">
          An all-day kitchen and dining room, open from breakfast until late.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button to="/menu" size="lg">
            View the menu
          </Button>
          {/* The ghost variant is brand-coloured for page surfaces; over the
              photograph it borrows the fixed on-dark ink instead. */}
          <Button to="/menu" variant="ghost" size="lg" className="df-on-media" style={{ color: 'var(--on-dark)' }}>
            Order for pickup
          </Button>
        </div>
      </Container>
    </section>
  )
}
