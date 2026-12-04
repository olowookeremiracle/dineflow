import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { dishById } from '../config/menu.js'

const STORAGE_KEY = 'dineflow.cart.v1'
const MAX_QTY = 99

const CartContext = createContext(null)

function sanitize(raw) {
  if (!Array.isArray(raw)) return []
  const seen = new Set()
  const out = []
  for (const line of raw) {
    if (!line || typeof line.id !== 'string' || !dishById[line.id]) continue
    if (seen.has(line.id)) continue
    seen.add(line.id)
    const qty = Math.min(MAX_QTY, Math.max(1, Number.parseInt(line.qty, 10) || 1))
    const note = typeof line.note === 'string' ? line.note.slice(0, 140) : ''
    out.push({ id: line.id, qty, note })
  }
  return out
}

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? sanitize(JSON.parse(raw)) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStored)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage full or private mode: cart still works for this session */
    }
  }, [items])

  const addItem = useCallback((id, qty = 1, note = '') => {
    if (!dishById[id]) return
    setItems((prev) => {
      const existing = prev.find((l) => l.id === id)
      if (!existing) return [...prev, { id, qty: Math.min(MAX_QTY, Math.max(1, qty)), note: note.slice(0, 140) }]
      return prev.map((l) =>
        l.id === id
          ? {
              ...l,
              qty: Math.min(MAX_QTY, l.qty + Math.max(1, qty)),
              note: note ? note.slice(0, 140) : l.note,
            }
          : l,
      )
    })
  }, [])

  const setQty = useCallback((id, qty) => {
    setItems((prev) => {
      if (qty <= 0) return prev.filter((l) => l.id !== id)
      return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, qty) } : l))
    })
  }, [])

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((l) => l.id !== id))
  }, [])

  const setNote = useCallback((id, note) => {
    setItems((prev) => prev.map((l) => (l.id === id ? { ...l, note: note.slice(0, 140) } : l)))
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])

  const value = useMemo(() => {
    const count = items.reduce((n, l) => n + l.qty, 0)
    const subtotal = items.reduce((n, l) => n + (dishById[l.id]?.price ?? 0) * l.qty, 0)
    return {
      items,
      count,
      subtotal,
      isOpen,
      addItem,
      setQty,
      removeItem,
      setNote,
      clear,
      open,
      close,
    }
  }, [items, isOpen, addItem, setQty, removeItem, setNote, clear, open, close])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
