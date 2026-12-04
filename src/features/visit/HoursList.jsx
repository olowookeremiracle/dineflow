import { restaurant } from '../../config/restaurant.js'

export default function HoursList() {
  return (
    <div>
      <h2 className="label font-sans text-muted">Hours</h2>
      <dl className="mt-4 divide-y divide-line border-t border-line">
        {restaurant.hours.map((entry) => (
          <div key={entry.days} className="flex items-baseline justify-between gap-4 py-3">
            <dt className="text-sm text-ink">{entry.days}</dt>
            <dd className="price shrink-0 text-muted">
              {entry.open}–{entry.close}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
