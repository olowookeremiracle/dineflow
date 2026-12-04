import Container from '../../components/layout/Container.jsx'
import Section from '../../components/layout/Section.jsx'
import Reveal from '../../components/Reveal.jsx'
import Badge from '../../components/ui/Badge.jsx'
import Button from '../../components/ui/Button.jsx'
import ContactLinks from './ContactLinks.jsx'
import HoursList from './HoursList.jsx'
import { restaurant } from '../../config/restaurant.js'
import { usePageMeta } from '../../lib/usePageMeta.js'

export default function VisitPage() {
  usePageMeta({
    title: 'Visit',
    description: 'Opening hours, address, phone and directions for the DineFlow dining room.',
  })

  return (
    <>
      <Section>
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <p className="label text-muted">Visit</p>
              <Badge tone="brand">Open daily</Badge>
            </div>
            <h1 className="mt-3 measure-heading text-h1">Find the dining room.</h1>
            <p className="mt-4 measure-lede text-body text-muted">
              Breakfast from seven, dinner until late. Walk in, or send an order from your table.
            </p>

            <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-2 md:items-start md:gap-12 lg:gap-16">
              <figure>
                <div className="overflow-hidden rounded-card border border-line bg-surface">
                  <img
                    src="/images/venue/venue-dining-room.jpg"
                    alt="The dining room at DineFlow, with timber tables, low pendant lights and an arched opening to the back room."
                    width={1600}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="aspect-4/3 w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-meta text-muted">The dining room, midday.</figcaption>
              </figure>

              <div className="flex flex-col gap-8">
                <div>
                  <h2 className="label font-sans text-muted">Address</h2>
                  <address className="mt-3 not-italic text-body text-ink">
                    {restaurant.address.line1}
                    <br />
                    {restaurant.address.line2}
                    <br />
                    {restaurant.address.country}
                  </address>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button href={restaurant.address.mapsUrl} target="_blank" rel="noreferrer">
                      Get directions
                    </Button>
                    <Button to="/menu" variant="secondary">
                      View the menu
                    </Button>
                  </div>
                </div>

                <div className="border-t border-line pt-8">
                  <HoursList />
                </div>

                <div className="border-t border-line pt-8">
                  <ContactLinks />
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone="surface">
        <Container>
          <Reveal>
            <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-12 lg:gap-16">
              <figure className="md:order-2">
                <div className="overflow-hidden rounded-card border border-line bg-card">
                  <img
                    src="/images/venue/venue-bar.jpg"
                    alt="Three cocktails on a dark bar top: a green highball with a dried orange wheel, an amber martini and a yellow tumbler."
                    width={1600}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="aspect-4/3 w-full object-cover"
                  />
                </div>
              </figure>

              <div>
                <p className="label text-muted">Getting here</p>
                <h2 className="mt-3 measure-title text-h2">
                  Ground floor, straight through the front door.
                </h2>
                <p className="mt-4 measure-body text-body text-muted">
                  Street parking runs along the street outside, and taxis drop off at the main
                  entrance. The dining room is on the ground floor, a few steps from the door.
                </p>
                <p className="mt-4 measure-body text-body text-muted">
                  Every table carries a QR code that opens the menu. For anything else, call or
                  email and we will help.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  )
}
