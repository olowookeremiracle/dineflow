import Container from '../../components/layout/Container.jsx'
import Section from '../../components/layout/Section.jsx'
import Reveal from '../../components/Reveal.jsx'
import Badge from '../../components/ui/Badge.jsx'
import Button from '../../components/ui/Button.jsx'
import { usePageMeta } from '../../lib/usePageMeta.js'

const stats = [
  { label: 'Breakfast', value: 'From 7' },
  { label: 'Dinner', value: 'Until late' },
  { label: 'Kitchen', value: 'Everything in-house' },
]

const values = [
  {
    title: 'The market decides',
    body: 'The board follows what is good that week. If the produce is not there, the dish waits.',
  },
  {
    title: 'Made in the kitchen',
    body: 'Bread, stocks, sauces and desserts are made here each morning, not bought in.',
  },
  {
    title: 'One kitchen, all day',
    body: 'The same team cooks breakfast, lunch and dinner, so the standard does not slip between services.',
  },
]

export default function AboutPage() {
  usePageMeta({
    title: 'About',
    description:
      'Inside DineFlow: a short, seasonal menu cooked from breakfast to late dinner, with everything made in-house.',
  })

  return (
    <>
      <Section>
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <p className="label text-muted">About</p>
              <Badge tone="brand">All-day kitchen</Badge>
            </div>
            <h1 className="mt-3 measure-heading text-h1">
              A kitchen with a short menu and long hours.
            </h1>
            <p className="mt-4 measure-lede text-body text-muted">
              A short menu, cooked from breakfast to late dinner, in a room made for staying.
            </p>

            <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-2 md:items-center md:gap-12 lg:gap-16">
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
              </figure>

              <div className="flex flex-col gap-4">
                <p className="measure-copy text-body text-ink">
                  DineFlow is an all-day kitchen with one short menu. We open at seven for coffee
                  and eggs, cook through lunch, and keep the pass running until the last dinner
                  order.
                </p>
                <p className="measure-copy text-body text-muted">
                  Produce comes in from the market each morning, and what looks best that day
                  decides what goes on the board. Bread, stocks, sauces and desserts are made
                  in-house.
                </p>
                <p className="measure-copy text-body text-muted">
                  The room is built for long tables and slow mornings: timber, low light, and
                  enough space to stay for a second coffee.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone="surface">
        <Container>
          <Reveal>
            <dl className="grid gap-8 border-b border-line pb-10 sm:grid-cols-3 md:gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="label text-muted">{stat.label}</dt>
                  <dd className="mt-3 font-serif text-h2 text-balance">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-12 md:mt-16">
              <h2 className="measure-title text-h2">Three things we do not change.</h2>
              <ul className="mt-8 grid gap-6 sm:grid-cols-3 md:gap-8">
                {values.map((value) => (
                  <li key={value.title} className="border-t border-line pt-5">
                    <h3 className="text-h4">{value.title}</h3>
                    <p className="mt-2 text-sm text-muted">{value.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal>
            <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-12 lg:gap-16">
              <figure className="md:order-2">
                <div className="overflow-hidden rounded-card border border-line bg-surface">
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
                <p className="label text-muted">Next</p>
                <h2 className="mt-3 measure-title text-h2">Start with the menu.</h2>
                <p className="mt-4 measure-body text-body text-muted">
                  Everything is cooked to order. Build your order here and send it to the kitchen
                  on WhatsApp, or come and find us in the dining room.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button to="/menu">View the menu</Button>
                  <Button to="/visit" variant="secondary">
                    Plan a visit
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  )
}
