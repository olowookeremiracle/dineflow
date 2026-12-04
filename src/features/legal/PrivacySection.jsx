/**
 * One row of the privacy notice: the heading sits in a left rail from `lg` and
 * the content runs beside it, so the long text stays scannable without turning
 * each section into a card. A hairline separates rows instead.
 */
export default function PrivacySection({ id, title, children }) {
  const headingId = `${id}-heading`

  return (
    <section
      aria-labelledby={headingId}
      className="border-t border-line py-8 first:border-t-0 first:pt-0 last:pb-0 md:py-10"
    >
      <div className="grid gap-y-4 lg:grid-cols-3 lg:gap-x-12">
        <h2 id={headingId} className="text-h3 text-ink lg:col-span-1">
          {title}
        </h2>
        <div className="flex flex-col gap-4 lg:col-span-2">{children}</div>
      </div>
    </section>
  )
}
