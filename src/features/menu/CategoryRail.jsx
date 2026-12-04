import Chip from '../../components/ui/Chip.jsx'
import { cn } from '../../lib/cn.js'
import { categories } from '../../config/restaurant.js'

const ALL = { id: 'all', label: 'Everything' }

export default function CategoryRail({ value, onChange, className }) {
  const options = [ALL, ...categories]

  return (
    <div
      role="group"
      aria-label="Filter by category"
      className={cn('-mx-1 flex gap-3 overflow-x-auto px-1 py-1', className)}
    >
      {options.map((option) => (
        <Chip key={option.id} active={value === option.id} onClick={() => onChange(option.id)}>
          {option.label}
        </Chip>
      ))}
    </div>
  )
}
