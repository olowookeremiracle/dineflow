import Input from '../../components/ui/Input.jsx'
import { useLocalStorage } from '../../lib/useLocalStorage.js'

/**
 * Controlled table-number field. Seeded from the last number entered
 * (`dineflow.table`), so a returning guest starts with their table
 * remembered. The parent owns validation: empty is allowed here, and
 * non-digits are stripped at the input boundary.
 */
export default function TableField({ value, onChange, error, onBlur, className }) {
  // Every change mirrors to `dineflow.table` so the next visit starts with
  // the guest's last table. The parent owns the field value, so `value` is
  // authoritative; the store is write-through only.
  const [, setStored] = useLocalStorage('dineflow.table', value ?? '')

  const handleChange = (event) => {
    const next = event.target.value.replace(/\D/g, '')
    onChange?.(next)
    setStored(next)
  }

  return (
    <Input
      label="Table number"
      required
      hint="The number on your table."
      error={error}
      value={value ?? ''}
      onChange={handleChange}
      onBlur={onBlur}
      type="text"
      inputMode="numeric"
      className={className}
    />
  )
}
