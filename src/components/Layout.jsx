import { useMemo } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCart } from '../cart/CartContext'
import { BRAND } from '../data/catalog'
import { formatMoney } from '../lib/money'
import NewsletterModal from './NewsletterModal'
import { useReveal } from '../hooks/useReveal'

function NavItem({ to, children }) {
  return (
    <NavLink className={({ isActive }) => (isActive ? 'active' : undefined)} to={to}>
      {children}
    </NavLink>
  )
}

export default function Layout({ children }) {
  const cart = useCart()
  const location = useLocation()
  useReveal(location.pathname)

  const toastText = useMemo(() => {
    if (!cart.lastEvent) return ''
    if (cart.lastEvent.type === 'added') return 'Added to cart'
    if (cart.lastEvent.type === 'cleared') return 'Cart cleared'
    return ''
  }, [cart.lastEvent])

  function openNewsletter() {
    window.dispatchEvent(new CustomEvent('northloom:open-newsletter'))
  }

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="header">
        <div className="announcement" role="status" aria-live="polite">
          <div className="container announcement-inner">
            <span>
              Free shipping over {formatMoney(BRAND.freeShippingThreshold, BRAND.currency)} · 30-day
              returns
            </span>
            <span className="announcement-right">
              <button className="announcement-link" type="button" onClick={openNewsletter}>
                Get 10% off
              </button>
              <span className="announcement-sep" aria-hidden="true">
                ·
              </span>
              Use code <b>WELCOME10</b>
            </span>
          </div>
        </div>
        <div className="container header-inner">
          <Link className="brand" aria-label={`${BRAND.name} home`} to="/">
            <span className="brand-mark" aria-hidden="true">
              N
            </span>
            <span className="brand-name">{BRAND.name}</span>
          </Link>

          <nav className="nav" aria-label="Primary">
            <NavItem to="/collections">Collections</NavItem>
            <NavItem to="/products">Products</NavItem>
            <NavItem to="/about">About</NavItem>
            <NavItem to="/contact">Contact</NavItem>
            <NavItem to="/track-order">Track order</NavItem>
          </nav>

          <div className="header-actions">
            <Link className="link subtle" to="/checkout">
              Checkout
            </Link>
            <Link className="btn btn-primary" to="/cart" aria-label="View cart">
              Cart ({cart.itemCount})
            </Link>
          </div>
        </div>
      </header>

      <main id="main">{children}</main>

      <NewsletterModal />

      {toastText ? (
        <div key={cart.lastEvent?.at || 'toast'} className="toast" role="status" aria-live="polite">
          <div className="toast-inner">{toastText}</div>
        </div>
      ) : null}

      <footer className="footer" aria-label="Footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <div className="brand brand-footer" aria-label={BRAND.name}>
              <span className="brand-mark" aria-hidden="true">
                N
              </span>
              <span className="brand-name">{BRAND.name}</span>
            </div>
            <p className="footer-sub">Streetwear essentials designed for daily wear.</p>
          </div>

          <div className="footer-cols" aria-label="Footer links">
            <div className="footer-col">
              <div className="footer-title">Help</div>
              <Link to="/track-order">Track order</Link>
              <Link to="/shipping">Shipping</Link>
              <Link to="/returns">Returns</Link>
              <Link to="/faq">FAQ</Link>
            </div>
            <div className="footer-col">
              <div className="footer-title">Company</div>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/admin/login">Admin</Link>
            </div>
            <div className="footer-col">
              <div className="footer-title">Policies</div>
              <Link to="/privacy">Privacy policy</Link>
              <Link to="/terms">Terms of service</Link>
              <button className="link-btn" type="button" onClick={openNewsletter}>
                Newsletter
              </button>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>(c) {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
          <span className="footer-bottom-right">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>{' '}
            -{' '}
            <a href="https://tiktok.com" target="_blank" rel="noreferrer">
              TikTok
            </a>{' '}
            -{' '}
            <a href="https://x.com" target="_blank" rel="noreferrer">
              X
            </a>
          </span>
        </div>
      </footer>
    </>
  )
}
