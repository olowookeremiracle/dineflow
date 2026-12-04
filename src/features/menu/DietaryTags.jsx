import Badge from '../../components/ui/Badge.jsx'
import { cn } from '../../lib/cn.js'

const TAGS = {
  gf: { label: 'Gluten free', tone: 'brand' },
  v: { label: 'Vegetarian', tone: 'brand' },
  vg: { label: 'Vegan', tone: 'brand' },
  spicy: { label: 'Spicy', tone: 'accent' },
}

export default function DietaryTags({ tags = [], className }) {
  const known = tags.filter((tag) => TAGS[tag])
  if (known.length === 0) return null

  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {known.map((tag) => (
        <li key={tag}>
          <Badge tone={TAGS[tag].tone}>{TAGS[tag].label}</Badge>
        </li>
      ))}
    </ul>
  )
}
