import { Link } from 'react-router-dom'
import Badge from '../../components/ui/Badge.jsx'
import DietaryTags from './DietaryTags.jsx'
import { formatCurrency } from '../../lib/formatCurrency.js'
import { cn } from '../../lib/cn.js'

export default function DishCard({ dish, onAdd }) {
  const href = `?item=${dish.slug}`
  const soldOut = !dish.available
  const hasTags = soldOut || (dish.tags?.length ?? 0) > 0

  return (
    <li className="group">
      <article className="relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-card transition-colors dur-2 focus-within:border-brand hover:border-brand">
        <div className="overflow-hidden bg-surface">
          <img
            src={dish.image}
            alt=""
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            className={cn('df-media-zoom aspect-4/3 w-full object-cover', soldOut && 'opacity-55')}
          />
        </div>

        {/* Dietary badges ride the photo, top-left, the way delivery cards read. */}
        {hasTags && (
          <div className="absolute top-3 right-3 left-3 flex flex-wrap items-center gap-1.5">
            {soldOut && <Badge>Sold out</Badge>}
            <DietaryTags tags={dish.tags} />
          </div>
        )}

        <div className="flex flex-1 flex-col gap-2 p-4 md:p-5">
          <h3 className="text-h4">{dish.name}</h3>
          <p className="line-clamp-2 text-sm text-muted">{dish.description}</p>
          {dish.serves && <p className="text-sm font-semibold text-ink">Serves {dish.serves}</p>}

          <div className="mt-auto flex items-end justify-between gap-3 pt-4">
            <p className="font-serif text-h3 leading-none tabular-nums text-ink">
              {formatCurrency(dish.price)}
            </p>

            <button
              type="button"
              onClick={() => onAdd(dish)}
              disabled={soldOut}
              aria-label={soldOut ? `${dish.name} is sold out` : `Add ${dish.name} to your cart`}
              className="relative z-10 grid size-11 shrink-0 place-items-center rounded-pill bg-accent text-on-accent transition-colors dur-1 hover:bg-accent-strong disabled:pointer-events-none disabled:opacity-40"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 4h2l2.2 10.1a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L19.5 8H6.2" />
                <circle cx="9.5" cy="19.5" r="1.2" />
                <circle cx="17" cy="19.5" r="1.2" />
              </svg>
            </button>
          </div>
        </div>

        {/* One stretched link: the whole card opens the sheet, and the cart sits above it. */}
        <Link to={href} className="df-card-link absolute inset-0 rounded-card">
          <span className="sr-only">{dish.name} — details</span>
        </Link>
      </article>
    </li>
  )
}
