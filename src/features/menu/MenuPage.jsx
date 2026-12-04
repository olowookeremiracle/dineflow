import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Container from '../../components/layout/Container.jsx'
import Button from '../../components/ui/Button.jsx'
import CategoryRail from './CategoryRail.jsx'
import SearchField from './SearchField.jsx'
import DishCard from './DishCard.jsx'
import DishSheet from './DishSheet.jsx'
import { categories } from '../../config/restaurant.js'
import { menu } from '../../config/menu.js'
import { useCart } from '../../context/CartContext.jsx'
import { useToast } from '../../components/ui/Toast.jsx'
import { usePageMeta } from '../../lib/usePageMeta.js'

export default function MenuPage() {
  usePageMeta({
    title: 'Menu',
    description: 'Breakfast, lunch, dinner, drinks and desserts — everything on the pass today.',
  })
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const { addItem } = useCart()
  const { toast } = useToast()
  const navigate = useNavigate()

  const trimmed = query.trim()
  const isFiltered = trimmed !== '' || category !== 'all'

  const groups = useMemo(() => {
    const q = trimmed.toLowerCase()
    const searched = q
      ? menu.filter(
          (dish) => dish.name.toLowerCase().includes(q) || dish.description.toLowerCase().includes(q),
        )
      : menu
    const scoped = category === 'all' ? searched : searched.filter((d) => d.category === category)

    return categories
      .map((cat) => ({ ...cat, items: scoped.filter((d) => d.category === cat.id) }))
      .filter((group) => group.items.length > 0)
  }, [category, trimmed])

  const total = groups.reduce((n, group) => n + group.items.length, 0)
  const activeLabel = categories.find((cat) => cat.id === category)?.label
  const emptyHeading = trimmed
    ? `Nothing matches “${trimmed}”.`
    : activeLabel
      ? `Nothing on the ${activeLabel.toLowerCase()} menu today.`
      : 'Nothing on the menu today.'

  function clearFilters() {
    setQuery('')
    setCategory('all')
  }

  function handleAdd(dish) {
    addItem(dish.id, 1)
    toast({
      message: `${dish.name} added`,
      action: { label: 'View order', onClick: () => navigate('/cart') },
    })
  }

  return (
    <>
      <Container className="py-10 md:py-16">
        <p className="label text-muted">The menu</p>
        <h1 className="mt-3 measure-display text-h1">Everything on the pass today.</h1>
        <p className="mt-4 measure-copy text-body text-muted">
          Twenty-four dishes, cooked to order. Add what you like, then send the order to the kitchen
          on WhatsApp.
        </p>
        {/* Mobile and tablet search lives here; from 1024px it joins the sticky bar. */}
        <SearchField value={query} onChange={setQuery} className="mt-8 max-w-md lg:hidden" />
      </Container>

      <div className="sticky top-header z-20 border-b border-line bg-page">
        <Container className="flex items-center gap-4 py-2">
          <SearchField
            value={query}
            onChange={setQuery}
            className="hidden w-64 shrink-0 lg:block"
          />
          <CategoryRail value={category} onChange={setCategory} className="min-w-0 flex-1" />
          <p className="hidden shrink-0 text-meta text-muted xl:block">
            {total} {total === 1 ? 'dish' : 'dishes'}
          </p>
        </Container>
      </div>

      <Container className="py-8 md:py-12">
        {total === 0 ? (
          <div className="flex flex-col items-center py-16 text-center md:py-24">
            <p className="label text-muted">No results</p>
            <h2 className="mt-3 measure-title text-h2">{emptyHeading}</h2>
            <Button className="mt-6" onClick={clearFilters}>
              {trimmed ? 'Clear search' : 'Show everything'}
            </Button>
          </div>
        ) : (
          <>
            {isFiltered && (
              <p className="mb-6 text-meta text-muted">
                {total} {total === 1 ? 'dish' : 'dishes'}
                {trimmed ? ` matching “${trimmed}”` : activeLabel ? ` in ${activeLabel}` : ''}
              </p>
            )}

            <div className="flex flex-col gap-12 md:gap-16">
              {groups.map((group) => (
                <section key={group.id} aria-labelledby={`category-${group.id}`}>
                  <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                    <h2 id={`category-${group.id}`} className="text-h3">
                      {group.label}
                    </h2>
                    <p className="text-meta text-muted">
                      {group.items.length} {group.items.length === 1 ? 'dish' : 'dishes'}
                    </p>
                  </div>
                  <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                    {group.items.map((dish) => (
                      <DishCard key={dish.id} dish={dish} onAdd={handleAdd} />
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </>
        )}
      </Container>

      <DishSheet />
    </>
  )
}
