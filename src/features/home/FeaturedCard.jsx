import { Link } from 'react-router-dom'
import Badge from '../../components/ui/Badge.jsx'
import { formatCurrency } from '../../lib/formatCurrency.js'
import { cn } from '../../lib/cn.js'

export default function FeaturedCard({ dish }) {
  const soldOut = !dish.available

  return (
    <li className="w-72 shrink-0 snap-start lg:w-auto">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-card transition-colors dur-2 focus-within:border-brand hover:border-brand">
        <div className="overflow-hidden bg-surface">
          <img
            src={dish.image}
            alt={dish.name}
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            className={cn('df-media-zoom aspect-4/3 w-full object-cover', soldOut && 'opacity-55')}
          />
        </div>

        {soldOut && <Badge className="absolute top-3 left-3">Sold out</Badge>}

        <div className="flex flex-1 flex-col gap-2 p-4">
          <h3 className="text-h4">{dish.name}</h3>
          <p className="line-clamp-2 text-sm text-muted">{dish.description}</p>
          <p className="mt-auto pt-3 font-serif text-h3 leading-none tabular-nums text-accent">
            {formatCurrency(dish.price)}
          </p>
        </div>

        {/* One stretched link: the whole card opens the dish, with no nested controls. */}
        <Link to={`/menu?item=${dish.slug}`} className="df-card-link absolute inset-0 rounded-card">
          <span className="sr-only">{dish.name} — details</span>
        </Link>
      </article>
    </li>
  )
}
