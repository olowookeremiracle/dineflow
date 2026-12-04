import Container from '../../components/layout/Container.jsx'
import Section from '../../components/layout/Section.jsx'
import { restaurant } from '../../config/restaurant.js'
import { usePageMeta } from '../../lib/usePageMeta.js'
import PrivacySection from './PrivacySection.jsx'

const storageKeys = [
  {
    key: 'dineflow.cart.v1',
    holds: 'Your cart: which dishes you added, how many of each, and any notes on a line.',
  },
  {
    key: 'dineflow.table',
    holds: 'The last table number you entered, so checkout starts with it filled in.',
  },
  {
    key: 'dineflow.theme',
    holds: 'Your light or dark theme choice, so the page opens the way you left it.',
  },
]

export default function PrivacyPage() {
  usePageMeta({
    title: 'Privacy',
    description: 'What DineFlow collects, where it goes, and how to clear it.',
  })

  return (
    <>
      <Container className="pt-10 pb-10 md:pt-16 md:pb-14">
        <p className="label text-muted">Privacy</p>
        <h1 className="mt-3 measure-title text-h1">What we collect, and where it goes.</h1>
        <p className="mt-5 measure-lede text-body text-muted">
          DineFlow is a menu, not an account. There is no sign-up and no tracking, and nothing
          passes through a server of ours. Here is everything the site keeps, and how to remove
          it.
        </p>
        <p className="mt-8 text-meta text-muted">Last updated 3 December 2026</p>
      </Container>

      <Section tone="surface" className="border-t border-line">
        <Container>
          <article className="flex flex-col">
            <PrivacySection id="collect" title="What we collect">
              <p className="measure-copy text-body text-ink">
                Only what you type while ordering. There is no account and no password, so
                there is nothing to sign in to.
              </p>
              <ul className="measure-copy list-disc space-y-2 pl-5 text-body text-ink marker:text-muted">
                <li>Your name, so the kitchen knows whose order it is.</li>
                <li>Your table number, so the food finds you.</li>
                <li>
                  An optional note for the kitchen, either for the whole order or for a single
                  dish.
                </li>
                <li>The cart: the dishes you chose and how many of each.</li>
              </ul>
            </PrivacySection>

            <PrivacySection id="where" title="Where your order goes">
              <p className="measure-copy text-body text-ink">
                When you tap Send order on WhatsApp, the site opens WhatsApp with your order
                written out as a message, ready for you to send to {restaurant.name}. Until you
                tap that button, nothing leaves the page.
              </p>
              <p className="measure-copy text-body text-ink">
                The message goes straight to the restaurant. There is no server of ours in
                between, because this site has no server, no database and no order queue.
                WhatsApp handles the message under its own privacy terms.
              </p>
            </PrivacySection>

            <PrivacySection id="device" title="What stays on your device">
              <p className="measure-copy text-body text-ink">
                The site saves three small values in your browser's local storage, so a refresh
                does not lose your order. They stay on your device and are never sent anywhere.
              </p>

              <dl className="divide-y divide-line rounded-card border border-line bg-card">
                {storageKeys.map((entry) => (
                  <div
                    key={entry.key}
                    className="flex flex-col gap-2 p-4 sm:flex-row sm:items-baseline sm:gap-6 md:p-5"
                  >
                    <dt className="sm:w-56 sm:shrink-0">
                      <code className="rounded-field border border-line bg-surface px-2 py-1 text-sm text-ink">
                        {entry.key}
                      </code>
                    </dt>
                    <dd className="text-body text-ink">{entry.holds}</dd>
                  </div>
                ))}
              </dl>

              <p className="measure-copy text-body text-muted">
                To remove them, clear site data for this site in your browser settings, or
                browse in a private window. The menu still works either way; you just start with
                an empty cart and no remembered table.
              </p>
            </PrivacySection>

            <PrivacySection id="cookies" title="Cookies, analytics and tracking">
              <p className="measure-copy text-body text-ink">
                None. The page loads only its own files and stores nothing beyond the three keys
                above.
              </p>
              <ul className="measure-copy list-disc space-y-2 pl-5 text-body text-ink marker:text-muted">
                <li>No cookies are set by this site.</li>
                <li>No analytics and no tracking pixels.</li>
                <li>No advertising scripts and no third-party embeds.</li>
              </ul>
              <p className="measure-copy text-body text-ink">
                Fonts and images are served from this site rather than a third party, so
                browsing the menu does not contact another company. WhatsApp is only involved
                when you choose to send an order.
              </p>
            </PrivacySection>

            <PrivacySection id="payments" title="Payments">
              <p className="measure-copy text-body text-ink">
                There are no payments on this site. No card details are entered here and nothing
                is charged when you send an order. The restaurant confirms the order, and any
                payment, in WhatsApp or at the table.
              </p>
            </PrivacySection>

            <PrivacySection id="contact" title="Questions about this notice">
              <p className="measure-copy text-body text-ink">
                Write to {restaurant.legalName} at{' '}
                <a
                  href={`mailto:${restaurant.email}`}
                  className="text-brand underline underline-offset-4 transition-colors dur-1 hover:text-brand-strong"
                >
                  {restaurant.email}
                </a>{' '}
                with any question about this page. Since nothing is stored on our side, most
                privacy requests come down to clearing site data in your browser.
              </p>
            </PrivacySection>
          </article>
        </Container>
      </Section>
    </>
  )
}
