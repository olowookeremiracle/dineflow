import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'

import { ThemeProvider } from './context/ThemeContext.jsx'
import { CartProvider, useCart } from './context/CartContext.jsx'
import { ToastProvider } from './components/ui/Toast.jsx'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import MobileBar from './components/layout/MobileBar.jsx'
import HomePage from './features/home/HomePage.jsx'
import MenuPage from './features/menu/MenuPage.jsx'
import CartPage from './features/cart/CartPage.jsx'
import CheckoutPage from './features/checkout/CheckoutPage.jsx'
import VisitPage from './features/visit/VisitPage.jsx'
import AboutPage from './features/about/AboutPage.jsx'
import PrivacyPage from './features/legal/PrivacyPage.jsx'
import QrPage from './features/qr/QrPage.jsx'
import NotFoundPage from './features/errors/NotFoundPage.jsx'
import { cn } from './lib/cn.js'

/**
 * The style guide is a build-time artifact, not a page. In a production build
 * `import.meta.env.DEV` is the literal `false`, so this resolves to null and the
 * dynamic import is dropped before the bundle is written.
 */
const DevStyleguide = import.meta.env.DEV
  ? lazy(() => import('./features/dev/StyleguidePage.jsx'))
  : null

/** New route = top of page, unless the link carried an in-page hash. */
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

function Shell() {
  const { count } = useCart()
  const { pathname } = useLocation()
  // The mobile bar is the only thing that overlaps content, so only pad when it shows.
  const showMobileBar = count > 0 && pathname !== '/checkout'

  return (
    <div className="flex min-h-screen flex-col bg-page text-ink">
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1} className={cn('flex-1 outline-none', showMobileBar && 'pb-24 md:pb-0')}>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/visit" element={<VisitPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/qr" element={<QrPage />} />
            {DevStyleguide && <Route path="/styleguide" element={<DevStyleguide />} />}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <MobileBar />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/*" element={<Shell />} />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </CartProvider>
    </ThemeProvider>
  )
}
