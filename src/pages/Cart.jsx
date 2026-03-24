import { Link, useNavigate } from 'react-router-dom'
import { BRAND, PRODUCTS } from '../data/catalog'
import { useCart } from '../cart/CartContext'
import { formatMoney } from '../lib/money'
import { Section } from '../components/Section'
import ProductCard from '../components/ProductCard'

export default function Cart() {
  const cart = useCart()
  const navigate = useNavigate()

  function onApplyDiscount(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    cart.setDiscount(String(formData.get('code') || '').trim())
  }

  function checkout() {
    if (cart.itemCount === 0) return
    navigate('/checkout')
  }

  const upsells = PRODUCTS.filter((p) => !cart.lines.some((l) => l.product.id === p.id)).slice(
    0,
    4,
  )

  return (
    <Section title="Your cart" description="Review items, apply a discount, then checkout.">
      {cart.itemCount === 0 ? (
        <div className="empty">
          <p>Your cart is empty.</p>
          <Link className="btn btn-primary" to="/products">
            Browse products
          </Link>
        </div>
      ) : (
        <>
          <div className="cart">
            <div className="cart-lines">
              {cart.lines.map((l) => (
                <div key={l.key} className="cart-line">
                  <div className="cart-thumb">
                    <img src={l.product.image} alt="" aria-hidden="true" decoding="async" />
                  </div>
                  <div className="cart-info">
                    <div className="cart-title">{l.product.title}</div>
                    <div className="cart-meta">
                      {l.variant} · {l.size}
                    </div>
                    <div className="cart-price">
                      {formatMoney(l.product.price, BRAND.currency)}
                    </div>
                  </div>

                  <div className="cart-qty">
                    <button
                      className="qty-btn"
                      type="button"
                      onClick={() => cart.setQty(l.key, l.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <input
                      aria-label="Quantity"
                      type="number"
                      min="1"
                      max="99"
                      value={l.quantity}
                      onChange={(e) =>
                        cart.setQty(
                          l.key,
                          Math.max(1, Math.min(99, Number(e.target.value))),
                        )
                      }
                    />
                    <button
                      className="qty-btn"
                      type="button"
                      onClick={() => cart.setQty(l.key, l.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <div className="cart-line-total">
                    {formatMoney(l.lineTotal, BRAND.currency)}
                  </div>

                  <button
                    className="icon-btn"
                    type="button"
                    onClick={() => cart.remove(l.key)}
                    aria-label="Remove item"
                    title="Remove"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <aside className="cart-summary" aria-label="Order summary">
              <div className="summary-card">
                <div className="summary-title">Summary</div>

                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatMoney(cart.subtotal, BRAND.currency)}</span>
                </div>

                <div className="summary-row">
                  <span>Discount</span>
                  <span className={cart.discountAmount ? 'good' : ''}>
                    -{formatMoney(cart.discountAmount, BRAND.currency)}
                  </span>
                </div>

                <div className="summary-row">
                  <span>Shipping</span>
                  <span>
                    {cart.shipping === 0
                      ? 'Free'
                      : formatMoney(cart.shipping, BRAND.currency)}
                  </span>
                </div>

                <div className="summary-divider" />

                <div className="summary-row total">
                  <span>Total</span>
                  <span>{formatMoney(cart.total, BRAND.currency)}</span>
                </div>

                <form className="discount" onSubmit={onApplyDiscount}>
                  <label className="sr-only" htmlFor="code">
                    Discount code
                  </label>
                  <input
                    id="code"
                    name="code"
                    placeholder="Discount code (WELCOME10)"
                    defaultValue={cart.discountCode}
                  />
                  <button className="btn btn-ghost" type="submit">
                    Apply
                  </button>
                </form>

                {cart.discountCode ? (
                  <div className={`discount-note ${cart.isValidDiscount ? 'ok' : 'bad'}`}>
                    {cart.isValidDiscount
                      ? `Code ${cart.normalizedDiscountCode} applied.`
                      : 'Invalid code.'}
                  </div>
                ) : null}

                <button className="btn btn-primary btn-full" type="button" onClick={checkout}>
                  Continue to checkout
                </button>

                <button className="btn btn-ghost btn-full" type="button" onClick={cart.clear}>
                  Clear cart
                </button>

                <div className="fine">
                  Free shipping over {formatMoney(BRAND.freeShippingThreshold, BRAND.currency)}.
                </div>
              </div>
            </aside>
          </div>

          {upsells.length ? (
            <div className="upsell">
              <div className="upsell-title">You may also like</div>
              <div className="grid grid-4 products">
                {upsells.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          ) : null}
        </>
      )}
    </Section>
  )
}
