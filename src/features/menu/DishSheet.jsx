import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Sheet from '../../components/ui/Sheet.jsx'
import Button from '../../components/ui/Button.jsx'
import Input from '../../components/ui/Input.jsx'
import Stepper from '../../components/ui/Stepper.jsx'
import DietaryTags from './DietaryTags.jsx'
import { dishBySlug } from '../../config/menu.js'
import { useCart } from '../../context/CartContext.jsx'
import { useToast } from '../../components/ui/Toast.jsx'
import { formatCurrency } from '../../lib/formatCurrency.js'

/**
 * Dish details as a sheet, deep-linkable through ?item=<slug>. The URL is the
 * source of truth, so Back closes the sheet and a shared link opens the dish.
 */
export default function DishSheet() {
  const [params, setParams] = useSearchParams()
  const slug = params.get('item')
  const dish = slug ? dishBySlug[slug] : undefined

  const [qty, setQty] = useState(1)
  const [note, setNote] = useState('')
  const { addItem } = useCart()
  const { toast } = useToast()
  const navigate = useNavigate()

  useEffect(() => {
    setQty(1)
    setNote('')
  }, [slug])

  function close() {
    const next = new URLSearchParams(params)
    next.delete('item')
    setParams(next, { replace: true })
  }

  function handleAdd() {
    if (!dish) return
    addItem(dish.id, qty, note.trim())
    toast({
      message: `${qty > 1 ? `${qty}\u00D7 ` : ''}${dish.name} added`,
      action: { label: 'View order', onClick: () => navigate('/cart') },
    })
    close()
  }

  return (
    <Sheet
      open={Boolean(dish)}
      onClose={close}
      title={dish ? dish.name : ''}
      footer={
        dish && (
          <div className="flex items-center gap-3">
            <Stepper
              value={qty}
              label={`${dish.name} quantity`}
              onDecrease={() => setQty((q) => Math.max(1, q - 1))}
              onIncrease={() => setQty((q) => Math.min(99, q + 1))}
            />
            <Button full size="lg" onClick={handleAdd} disabled={!dish.available}>
              {dish.available ? `Add · ${formatCurrency(dish.price * qty)}` : 'Sold out'}
            </Button>
          </div>
        )
      }
    >
      {dish && (
        <div className="flex flex-col gap-4">
          <img
            src={dish.image}
            alt=""
            width={800}
            height={600}
            className="aspect-4/3 w-full rounded-card bg-surface object-cover"
          />

          <span className="price text-accent">{formatCurrency(dish.price)}</span>

          <div className="flex flex-col gap-1.5">
            <p className="text-body text-muted">{dish.description}</p>
            {dish.serves && <p className="text-sm font-semibold text-ink">Serves {dish.serves}</p>}
          </div>

          <DietaryTags tags={dish.tags} />

          <Input
            label="Note for the kitchen"
            hint="Allergies, swaps, anything we should know."
            placeholder="No onions"
            maxLength={140}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            wrapperClassName="mt-2"
          />
        </div>
      )}
    </Sheet>
  )
}
