import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { BRAND, findProductByHandle } from '../data/catalog'
import { formatMoney } from '../lib/money'
import { useCart } from '../cart/CartContext'
import { Section } from '../components/Section'

export default function ProductRoute() {
  const { handle } = useParams()
  if (!handle) return null
  return <ProductView key={handle} handle={handle} />
}

function ProductView({ handle }) {
  const navigate = useNavigate()
  const cart = useCart()

  const product = useMemo(() => findProductByHandle(handle), [handle])

  const [variant, setVariant] = useState(() => product?.variants?.[0] || '')
  const [size, setSize] = useState(() => product?.sizes?.[0] || '')
  const [qty, setQty] = useState(1)

  const ctaRef = useRef(null)
  const [showSticky, setShowSticky] = useState(false)

  useEffect(() => {
    const el = ctaRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        setShowSticky(!entry.isIntersecting)
      },
      { threshold: 0.6 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  if (!product) {
    return (
      <Section title="Product not found" description="Try browsing the catalog.">
        <Link className="btn btn-primary" to="/products">
          Go to products
        </Link>
      </Section>
    )
  }

  function addToCart(goToCart = true) {
    cart.addItem(product.id, { variant, size, quantity: qty })
    if (goToCart) navigate('/cart')
  }

  const reviews = [
    { who: 'Verified buyer', quote: 'Quality feels premium and the fit is clean.' },
    { who: 'Verified buyer', quote: 'Fast shipping and the fabric is seriously thick.' },
    { who: 'Verified buyer', quote: 'Easy to style, looks minimal, feels durable.' },
  ]

  return (
    <>
      <Section title={product.title} description={`${product.badge} · ${product.collection}`}>
        <div className="product-page">
          <div className="product-gallery">
            <div className="gallery-main">
              <img src={product.image} alt={product.title} loading="eager" decoding="async" />
            </div>
            <div className="gallery-row">
              <div className="gallery-thumb">
                <img src={product.image} alt="" aria-hidden="true" decoding="async" />
              </div>
              <div className="gallery-thumb">
                <img src={product.image} alt="" aria-hidden="true" decoding="async" />
              </div>
              <div className="gallery-thumb">
                <img src={product.image} alt="" aria-hidden="true" decoding="async" />
              </div>
            </div>
          </div>

          <div className="product-panel">
            <div className="product-panel-top">
              <div className="product-page-price">
                <span className="price-lg">
                  {formatMoney(product.price, BRAND.currency)}
                </span>
                {product.compareAt ? (
                  <span className="compare">
                    {formatMoney(product.compareAt, BRAND.currency)}
                  </span>
                ) : null}
              </div>
              <div className="chip">{product.badge}</div>
            </div>

            <div className="rating" aria-label="Rating">
              <span className="stars" aria-hidden="true">
                ★★★★★
              </span>
              <span className="muted">4.8 (1,284 reviews)</span>
            </div>

            <p className="muted">Clean finish, premium feel, and built for daily rotation.</p>

            <div className="selectors" aria-label="Product options">
              <div className="field">
                <label htmlFor="variant">Color</label>
                <select id="variant" value={variant} onChange={(e) => setVariant(e.target.value)}>
                  {product.variants.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="size">Size</label>
                <select id="size" value={size} onChange={(e) => setSize(e.target.value)}>
                  {product.sizes.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="qty">Qty</label>
                <input
                  id="qty"
                  type="number"
                  min="1"
                  max="99"
                  value={qty}
                  onChange={(e) =>
                    setQty(Math.max(1, Math.min(99, Number(e.target.value))))
                  }
                />
              </div>
            </div>

            <div className="product-cta" ref={ctaRef}>
              <button className="btn btn-primary btn-full" type="button" onClick={addToCart}>
                Add to cart
              </button>
              <Link className="btn btn-ghost btn-full" to="/checkout">
                Buy now
              </Link>
            </div>

            <div className="divider" />

            <div className="details">
              <div className="details-title">Details</div>
              <ul>
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="divider" />

            <div className="mini-trust" aria-label="Trust badges">
              <div className="mini-trust-item">✓ Secure checkout</div>
              <div className="mini-trust-item">↺ 30-day returns</div>
              <div className="mini-trust-item">⚡ Ships in 24–48h</div>
            </div>

            <div className="divider" />

            <div className="details">
              <div className="details-title">Reviews</div>
              <div className="review-grid">
                {reviews.map((r) => (
                  <div key={r.quote} className="review">
                    <div className="review-stars" aria-hidden="true">
                      ★★★★★
                    </div>
                    <div className="review-quote">“{r.quote}”</div>
                    <div className="review-who muted">{r.who}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {showSticky ? (
        <div className="sticky-atc" role="region" aria-label="Sticky add to cart">
          <div className="sticky-inner">
            <div className="sticky-left">
              <div className="sticky-title">{product.title}</div>
              <div className="sticky-meta">
                {variant} · {size} · {formatMoney(product.price, BRAND.currency)}
              </div>
            </div>
            <button
              className="btn btn-primary"
              type="button"
              onClick={() => addToCart(false)}
            >
              Add
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}
