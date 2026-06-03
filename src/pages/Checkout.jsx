import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BRAND } from '../data/catalog'
import { useCart } from '../cart/CartContext'
import { formatMoney } from '../lib/money'
import { createOrderNumber } from '../lib/order'
import { saveOrder } from '../admin/orders'
import { Section } from '../components/Section'

const CHECKOUT_PROFILE_KEY = 'northloom_checkout_profile_v1'
const EMPTY_PROFILE = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  zip: '',
  country: '',
  state: '',
}

function getStoredProfile() {
  try {
    const stored = JSON.parse(localStorage.getItem(CHECKOUT_PROFILE_KEY) || 'null')
    if (!stored || typeof stored !== 'object') return EMPTY_PROFILE
    return { ...EMPTY_PROFILE, ...stored }
  } catch {
    return EMPTY_PROFILE
  }
}

function Field({
  label,
  id,
  type = 'text',
  autoComplete,
  required = true,
  inputMode,
  placeholder,
  maxLength,
  value,
  onChange,
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        type={type}
        inputMode={inputMode}
        placeholder={placeholder}
        maxLength={maxLength}
        autoComplete={autoComplete}
        required={required}
        value={value}
        onChange={onChange}
      />
    </div>
  )
}

function digitsOnly(value) {
  return String(value || '').replace(/\D+/g, '')
}

function formatCardNumber(value) {
  const d = digitsOnly(value).slice(0, 19)
  return d.replace(/(.{4})/g, '$1 ').trim()
}

function formatExpiry(value) {
  const d = digitsOnly(value).slice(0, 4)
  if (d.length <= 2) return d
  return `${d.slice(0, 2)}/${d.slice(2)}`
}

export default function Checkout() {
  const cart = useCart()
  const navigate = useNavigate()
  const [placing, setPlacing] = useState(false)
  const [error, setError] = useState('')
  const [saveInfo, setSaveInfo] = useState(true)
  const [billingSame, setBillingSame] = useState(true)
  const [paymentMethod, setPaymentMethod] = useState('card') // card | cod

  const [profile, setProfile] = useState(getStoredProfile)

  const [card, setCard] = useState({
    number: '',
    name: '',
    exp: '',
    cvc: '',
  })

  const orderNumber = useMemo(() => createOrderNumber(), [])

  if (cart.itemCount === 0) {
    return (
      <Section title="Checkout" description="Your cart is empty.">
        <Link className="btn btn-primary" to="/products">
          Browse products
        </Link>
      </Section>
    )
  }

  async function placeOrder(event) {
    event.preventDefault()
    setError('')
    setPlacing(true)
    try {
      const customer = {
        firstName: String(profile.firstName || '').trim(),
        lastName: String(profile.lastName || '').trim(),
        email: String(profile.email || '').trim(),
        phone: String(profile.phone || '').trim(),
        address: String(profile.address || '').trim(),
        city: String(profile.city || '').trim(),
        zip: String(profile.zip || '').trim(),
        country: String(profile.country || '').trim(),
        state: String(profile.state || '').trim(),
      }

      if (!customer.firstName || !customer.lastName || !customer.email) {
        setError('Please enter your contact details.')
        setPlacing(false)
        return
      }

      if (!customer.address || !customer.city || !customer.zip || !customer.country) {
        setError('Please enter a complete shipping address.')
        setPlacing(false)
        return
      }

      if (paymentMethod === 'card') {
        const numberDigits = digitsOnly(card.number)
        const expDigits = digitsOnly(card.exp)
        const cvcDigits = digitsOnly(card.cvc)

        if (numberDigits.length < 12) {
          setError('Please enter a valid card number.')
          setPlacing(false)
          return
        }
        if (expDigits.length !== 4) {
          setError('Please enter expiry as MM/YY.')
          setPlacing(false)
          return
        }
        const mm = Number(expDigits.slice(0, 2))
        if (mm < 1 || mm > 12) {
          setError('Please enter a valid expiry month.')
          setPlacing(false)
          return
        }
        if (cvcDigits.length < 3) {
          setError('Please enter a valid CVC.')
          setPlacing(false)
          return
        }
      }

      if (saveInfo) {
        try {
          localStorage.setItem(CHECKOUT_PROFILE_KEY, JSON.stringify(profile))
        } catch {
          // ignore
        }
      }

      // Simulated checkout
      await new Promise((r) => setTimeout(r, 600))

      saveOrder({
        orderNumber,
        createdAt: Date.now(),
        customer,
        paymentMethod,
        billingSameAsShipping: billingSame,
        itemCount: cart.itemCount,
        subtotal: cart.subtotal,
        discountAmount: cart.discountAmount,
        shipping: cart.shipping,
        total: cart.total,
        lines: cart.lines.map((l) => ({
          productId: l.product.id,
          title: l.product.title,
          variant: l.variant,
          size: l.size,
          quantity: l.quantity,
          price: l.product.price,
          lineTotal: l.lineTotal,
        })),
      })

      cart.clear()
      navigate(`/order/${encodeURIComponent(orderNumber)}`)
    } catch {
      setError('Something went wrong. Please try again.')
      setPlacing(false)
    }
  }

  return (
    <Section title="Checkout" description={`Secure checkout / Order ${orderNumber}`}>
      <div className="checkout">
        <form className="checkout-form" onSubmit={placeOrder}>
          <div className="checkout-steps" aria-label="Checkout steps">
            <div className="step active">
              <div className="step-dot">1</div>
              <div>
                <div className="step-title">Delivery</div>
                <div className="step-sub">Contact + address</div>
              </div>
            </div>
            <div className="step active">
              <div className="step-dot">2</div>
              <div>
                <div className="step-title">Payment</div>
                <div className="step-sub">Card or COD</div>
              </div>
            </div>
            <div className="step">
              <div className="step-dot">3</div>
              <div>
                <div className="step-title">Confirm</div>
                <div className="step-sub">Place order</div>
              </div>
            </div>
          </div>

          <div className="summary-title">Delivery</div>
          <div className="grid grid-2">
            <Field
              label="First name"
              id="firstName"
              autoComplete="given-name"
              value={profile.firstName}
              onChange={(e) => setProfile((p) => ({ ...p, firstName: e.target.value }))}
            />
            <Field
              label="Last name"
              id="lastName"
              autoComplete="family-name"
              value={profile.lastName}
              onChange={(e) => setProfile((p) => ({ ...p, lastName: e.target.value }))}
            />
          </div>
          <Field
            label="Email"
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={profile.email}
            onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
          />
          <Field
            label="Phone (optional)"
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required={false}
            value={profile.phone}
            onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
          />
          <Field
            label="Address"
            id="address"
            autoComplete="street-address"
            placeholder="House no, Street, Area"
            value={profile.address}
            onChange={(e) => setProfile((p) => ({ ...p, address: e.target.value }))}
          />
          <div className="grid grid-2">
            <Field
              label="City"
              id="city"
              autoComplete="address-level2"
              value={profile.city}
              onChange={(e) => setProfile((p) => ({ ...p, city: e.target.value }))}
            />
            <Field
              label="Postal code"
              id="zip"
              autoComplete="postal-code"
              inputMode="numeric"
              value={profile.zip}
              onChange={(e) => setProfile((p) => ({ ...p, zip: e.target.value }))}
            />
          </div>
          <div className="grid grid-2">
            <Field
              label="Country"
              id="country"
              autoComplete="country-name"
              value={profile.country}
              onChange={(e) => setProfile((p) => ({ ...p, country: e.target.value }))}
            />
            <Field
              label="State"
              id="state"
              autoComplete="address-level1"
              required={false}
              value={profile.state}
              onChange={(e) => setProfile((p) => ({ ...p, state: e.target.value }))}
            />
          </div>

          <div className="divider" />

          <div className="summary-title">Payment</div>
          <div className="pay-note">Demo checkout: no real payment is taken.</div>

          <div className="pay-methods" role="radiogroup" aria-label="Payment method">
            <button
              className={`pay-method ${paymentMethod === 'card' ? 'active' : ''}`}
              type="button"
              onClick={() => setPaymentMethod('card')}
              aria-checked={paymentMethod === 'card'}
              role="radio"
            >
              <span className="pay-pill">Card</span>
              <span className="muted">Visa / Mastercard / AmEx</span>
            </button>
            <button
              className={`pay-method ${paymentMethod === 'cod' ? 'active' : ''}`}
              type="button"
              onClick={() => setPaymentMethod('cod')}
              aria-checked={paymentMethod === 'cod'}
              role="radio"
            >
              <span className="pay-pill">Cash on delivery</span>
              <span className="muted">Pay at your doorstep</span>
            </button>
          </div>

          {paymentMethod === 'card' ? (
            <>
              <div className="grid grid-2">
                <Field
                  label="Card number"
                  id="cardNumber"
                  inputMode="numeric"
                  placeholder="1234 1234 1234 1234"
                  autoComplete="cc-number"
                  maxLength={23}
                  value={card.number}
                  onChange={(e) =>
                    setCard((c) => ({ ...c, number: formatCardNumber(e.target.value) }))
                  }
                />
                <Field
                  label="Name on card"
                  id="cardName"
                  placeholder="Name"
                  autoComplete="cc-name"
                  value={card.name}
                  onChange={(e) => setCard((c) => ({ ...c, name: e.target.value }))}
                />
              </div>
              <div className="grid grid-2">
                <Field
                  label="Expiry"
                  id="cardExp"
                  inputMode="numeric"
                  placeholder="MM/YY"
                  autoComplete="cc-exp"
                  maxLength={5}
                  value={card.exp}
                  onChange={(e) =>
                    setCard((c) => ({ ...c, exp: formatExpiry(e.target.value) }))
                  }
                />
                <Field
                  label="CVC"
                  id="cardCvc"
                  inputMode="numeric"
                  placeholder="123"
                  autoComplete="cc-csc"
                  maxLength={4}
                  value={card.cvc}
                  onChange={(e) =>
                    setCard((c) => ({ ...c, cvc: digitsOnly(e.target.value).slice(0, 4) }))
                  }
                />
              </div>
            </>
          ) : (
            <div className="pay-note">
              You'll receive an order confirmation now, and pay when the package arrives.
            </div>
          )}

          <div className="checkout-options">
            <label className="check">
              <input
                type="checkbox"
                checked={billingSame}
                onChange={(e) => setBillingSame(e.target.checked)}
              />
              <span>Billing address same as shipping</span>
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={saveInfo}
                onChange={(e) => setSaveInfo(e.target.checked)}
              />
              <span>Save my details for next time</span>
            </label>
          </div>

          {error ? <div className="form-error">{error}</div> : null}

          <button className="btn btn-primary btn-full" type="submit" disabled={placing}>
            {placing
              ? 'Placing order...'
              : `Place order (${formatMoney(cart.total, BRAND.currency)})`}
          </button>

          <div className="fine">
            By placing your order, you agree to our <Link to="/terms">Terms</Link> and{' '}
            <Link to="/privacy">Privacy Policy</Link>.
          </div>
        </form>

        <aside className="checkout-summary" aria-label="Order summary">
          <div className="summary-card">
            <div className="summary-title">Order summary</div>
            <div className="mini-lines">
              {cart.lines.map((l) => (
                <div key={l.key} className="mini-line">
                  <div className="mini-thumb">
                    <img src={l.product.image} alt="" aria-hidden="true" decoding="async" />
                  </div>
                  <div>
                    <div className="mini-title">
                      {l.product.title} <span className="muted">x {l.quantity}</span>
                    </div>
                    <div className="mini-meta muted">
                      {l.variant} - {l.size}
                    </div>
                  </div>
                  <div className="mini-total">{formatMoney(l.lineTotal, BRAND.currency)}</div>
                </div>
              ))}
            </div>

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
                {cart.shipping === 0 ? 'Free' : formatMoney(cart.shipping, BRAND.currency)}
              </span>
            </div>
            <div className="summary-divider" />
            <div className="summary-row total">
              <span>Total</span>
              <span>{formatMoney(cart.total, BRAND.currency)}</span>
            </div>

            <Link className="btn btn-ghost btn-full" to="/cart">
              Edit cart
            </Link>
          </div>
        </aside>
      </div>
    </Section>
  )
}
