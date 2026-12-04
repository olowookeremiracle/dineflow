import { useState } from 'react'
import Container from '../../components/layout/Container.jsx'
import Logo from '../../components/brand/Logo.jsx'
import Reveal from '../../components/Reveal.jsx'
import Button from '../../components/ui/Button.jsx'
import IconButton from '../../components/ui/IconButton.jsx'
import Chip from '../../components/ui/Chip.jsx'
import Badge from '../../components/ui/Badge.jsx'
import Input from '../../components/ui/Input.jsx'
import Stepper from '../../components/ui/Stepper.jsx'
import Sheet from '../../components/ui/Sheet.jsx'
import Skeleton from '../../components/ui/Skeleton.jsx'
import ThemeToggle from '../../components/layout/ThemeToggle.jsx'
import { useToast } from '../../components/ui/Toast.jsx'

const swatches = [
  ['page', 'bg-page', 'Page'],
  ['surface', 'bg-surface', 'Surface'],
  ['card', 'bg-card', 'Card'],
  ['ink', 'bg-ink', 'Ink'],
  ['muted', 'bg-muted', 'Muted'],
  ['line', 'bg-line', 'Line'],
  ['brand', 'bg-brand', 'Brand'],
  ['brand-soft', 'bg-brand-soft', 'Brand soft'],
  ['accent', 'bg-accent', 'Accent'],
  ['accent-soft', 'bg-accent-soft', 'Accent soft'],
  ['success', 'bg-success', 'Success'],
  ['danger', 'bg-danger', 'Danger'],
]

const type = [
  ['text-display', 'Display', 'Slow mornings'],
  ['text-h1', 'Heading 1', 'The dining room'],
  ['text-h2', 'Heading 2', 'Today from the kitchen'],
  ['text-h3', 'Heading 3', 'Charred octopus'],
  ['text-h4', 'Heading 4', 'Serves two'],
  ['text-body', 'Body', 'Seasonal plates, made in-house, served from seven until late.'],
  ['text-sm', 'Small', 'Smoked paprika, salsa verde, charred lemon.'],
  ['text-meta', 'Meta', 'Gluten free · Serves 1'],
]

function Section({ title, hint, children }) {
  return (
    <section className="border-t border-line py-12">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-h3">{title}</h2>
        {hint && <p className="text-meta text-muted">{hint}</p>}
      </div>
      <div className="mt-8">{children}</div>
    </section>
  )
}

export default function StyleguidePage() {
  const { toast } = useToast()
  const [qty, setQty] = useState(1)
  const [sheet, setSheet] = useState(false)
  const [chip, setChip] = useState('dinner')

  return (
    <Container wide className="py-12">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="label text-muted">Phase 2 · component contract</p>
          <h1 className="mt-3 text-h1">Style guide</h1>
          <p className="mt-4 measure-copy text-body text-muted">
            Every primitive in every state. Dev-only route — it is not part of the production bundle.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-meta text-muted">Theme</span>
          <ThemeToggle />
        </div>
      </div>

      <Section title="Logo" hint="three backgrounds, one component">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="flex items-center justify-center rounded-card border border-line bg-page py-10">
            <Logo size="md" />
          </div>
          <div className="flex items-center justify-center rounded-card border border-line bg-footer py-10">
            <Logo size="md" context="footer" />
          </div>
          <div className="flex items-center justify-center gap-6 rounded-card border border-line bg-surface py-10">
            <Logo variant="mark" size="md" />
            <Logo variant="mark" />
          </div>
        </div>
      </Section>

      <Section title="Colour" hint="tokens only">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {swatches.map(([name, cls, role]) => (
            <li key={name} className="overflow-hidden rounded-card border border-line bg-card">
              <div className={`h-16 w-full border-b border-line ${cls}`} />
              <div className="p-3">
                <p className="text-sm font-medium">{name}</p>
                <p className="text-meta text-muted">{role}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Type" hint="Playfair for display, DM Sans for everything else">
        <div className="divide-y divide-line border-y border-line">
          {type.map(([size, name, sample]) => (
            <div key={size} className="grid gap-2 py-5 md:grid-cols-4 md:gap-8">
              <p className="label pt-2 text-muted md:col-span-1">{name}</p>
              <p className={`${size} md:col-span-3 ${size.startsWith('text-h') || size === 'text-display' ? 'font-serif' : 'font-sans'}`}>
                {sample}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Buttons" hint="one primary per view">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Remove</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button size="lg" full className="max-w-64">
            Full width
          </Button>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <IconButton label="Search">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <circle cx="11" cy="11" r="6" />
              <path d="M20 20l-4.2-4.2" />
            </svg>
          </IconButton>
          <IconButton label="Add" variant="solid">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <path d="M12 6v12M6 12h12" />
            </svg>
          </IconButton>
          <IconButton label="Disabled" disabled>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="12" cy="12" r="8" />
            </svg>
          </IconButton>
        </div>
      </Section>

      <Section title="Chips" hint="44px, horizontal rail on mobile">
        <div className="flex flex-wrap gap-2">
          {[
            ['breakfast', 'Breakfast'],
            ['lunch', 'Lunch'],
            ['dinner', 'Dinner'],
            ['drinks', 'Drinks'],
            ['desserts', 'Desserts'],
          ].map(([id, label]) => (
            <Chip key={id} active={chip === id} onClick={() => setChip(id)}>
              {label}
            </Chip>
          ))}
        </div>
      </Section>

      <Section title="Badges" hint="dietary and state">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="brand">Gluten free</Badge>
          <Badge tone="brand">Vegetarian</Badge>
          <Badge tone="accent">Spicy</Badge>
          <Badge tone="success">Order sent</Badge>
          <Badge tone="danger">Sold out</Badge>
          <Badge>New</Badge>
        </div>
      </Section>

      <Section title="Inputs" hint="48px, labelled, error wired to aria-describedby">
        <div className="grid max-w-2xl gap-6 md:grid-cols-2">
          <Input label="Name" placeholder="Ada" hint="So the kitchen knows who to call." />
          <Input label="Table number" placeholder="12" inputMode="numeric" required />
          <Input label="Table number" defaultValue="0" error="Enter a table between 1 and 40." />
          <Input label="Disabled" placeholder="Unavailable" disabled />
        </div>
      </Section>

      <Section title="Stepper" hint="44px targets, minus at 1 removes the line">
        <div className="flex flex-wrap items-center gap-6">
          <Stepper value={qty} onDecrease={() => setQty((q) => Math.max(1, q - 1))} onIncrease={() => setQty((q) => Math.min(99, q + 1))} />
          <span className="text-meta text-muted">Value: {qty}</span>
        </div>
      </Section>

      <Section title="Feedback" hint="skeleton, toast, sheet">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-3">
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-4 w-3/4" rounded="rounded-field" />
            <Skeleton className="h-4 w-1/2" rounded="rounded-field" />
          </div>
          <div className="flex flex-col items-start gap-3">
            <Button variant="secondary" onClick={() => toast({ message: 'Added to your order' })}>
              Show toast
            </Button>
            <Button variant="secondary" onClick={() => setSheet(true)}>
              Open sheet
            </Button>
          </div>
        </div>
      </Section>

      <Section title="Reveal" hint="opacity + 16px, once, reduced-motion aware">
        <Reveal className="rounded-card border border-line bg-surface p-8">
          <p className="text-h4 font-serif">This block rose into place.</p>
          <p className="mt-2 text-meta text-muted">Scroll it out and back to see it once only.</p>
        </Reveal>
      </Section>

      <Sheet open={sheet} onClose={() => setSheet(false)} title="Sheet" footer={<Button full>Primary action</Button>}>
        <p className="text-body text-muted">
          Bottom sheet on mobile, right panel from 768px. Native <code className="text-sm">dialog</code>, so focus is
          trapped, the background is inert and Esc closes it.
        </p>
        <div className="mt-6 space-y-3">
          <Stepper value={2} onDecrease={() => {}} onIncrease={() => {}} />
          <Input label="Note" placeholder="No onions" />
        </div>
      </Sheet>
    </Container>
  )
}
