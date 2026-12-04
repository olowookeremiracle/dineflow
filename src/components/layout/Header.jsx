import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Container from './Container.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import Logo from '../brand/Logo.jsx'
import IconButton from '../ui/IconButton.jsx'
import Sheet from '../ui/Sheet.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { cn } from '../../lib/cn.js'

const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/visit', label: 'Visit' },
  { to: '/about', label: 'About' },
]

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8h12l-1 12H7L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  )
}

export default function Header() {
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-page">
        <Container wide className="relative flex h-header items-center justify-between gap-4">
          <Link to="/" aria-label="DineFlow home" className="rounded-field">
            <Logo />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 md:absolute md:left-1/2 md:flex md:-translate-x-1/2"
          >
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'text-sm transition-colors dur-1 hover:text-brand',
                    isActive ? 'font-medium text-brand' : 'text-ink',
                    location.pathname === item.to && 'font-medium text-brand',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              to="/cart"
              aria-label={count > 0 ? `Cart, ${count} items` : 'Cart, empty'}
              className="relative inline-grid size-11 place-items-center rounded-pill border border-line bg-card text-ink transition-colors dur-1 hover:border-brand hover:text-brand"
            >
              <BagIcon />
              <span
                aria-live="polite"
                className={cn(
                  'absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-pill bg-accent px-1 text-xs font-bold leading-5 text-on-accent',
                  count === 0 && 'hidden',
                )}
              >
                {count > 99 ? '99+' : count}
              </span>
            </Link>
            <IconButton
              label="Open menu"
              className="md:hidden"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </IconButton>
          </div>
        </Container>
      </header>

      <Sheet open={menuOpen} onClose={() => setMenuOpen(false)} title="Explore">
        <nav aria-label="Mobile" className="flex flex-col">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMenuOpen(false)}
              className="flex h-14 items-center border-b border-line text-h4 font-serif text-ink"
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/cart"
            onClick={() => setMenuOpen(false)}
            className="flex h-14 items-center border-b border-line text-h4 font-serif text-ink"
          >
            Cart{count > 0 ? ` (${count})` : ''}
          </Link>
        </nav>
      </Sheet>
    </>
  )
}
