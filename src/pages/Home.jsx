import heroImg from '../assets/hero-home.jpg'
import { Link } from 'react-router-dom'
import { BRAND, COLLECTIONS, PRODUCTS } from '../data/catalog'
import { Section } from '../components/Section'
import ProductCard from '../components/ProductCard'
import { formatMoney } from '../lib/money'
import highlightImg from '../assets/highlight-real.jpg'
import lookbookMain from '../assets/lookbook-main.jpg'
import lookbookTile1 from '../assets/lookbook-tile-1.jpg'
import lookbookTile2 from '../assets/lookbook-tile-2.jpg'
import InfiniteCarousel from '../components/InfiniteCarousel'

export default function Home() {
  const testimonials = [
    {
      quote:
        'The hoodie feels premium—thick, soft, and the fit is exactly what I wanted.',
      name: 'Aarav M.',
      detail: 'Verified buyer',
    },
    {
      quote:
        'Shipping was fast and the tee drapes really nicely. Simple branding, great quality.',
      name: 'Sophia K.',
      detail: 'Verified buyer',
    },
    {
      quote:
        'Cargos are clean and comfy. The details feel thoughtful without being loud.',
      name: 'Noah R.',
      detail: 'Verified buyer',
    },
  ]

  function onNewsletterSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') || '').trim()
    const message =
      email.length > 3 ? 'Thanks — check your inbox soon.' : 'Enter a valid email.'
    const statusEl = event.currentTarget.querySelector('[data-status]')
    if (statusEl) statusEl.textContent = message
    if (email.length > 3) event.currentTarget.reset()
  }

  return (
    <>
      <section className="hero" aria-label="Hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Unisex streetwear essentials</p>
            <h1>Clean fits. Heavyweight comfort. Built for daily wear.</h1>
            <p className="lead">
              Premium basics designed with a minimal look and a confident fit.
              Easy returns, fast shipping, and limited drops.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#bestsellers">
                Shop best-sellers
              </a>
              <a className="btn btn-secondary" href="#collections">
                Browse collections
              </a>
            </div>
            <div className="hero-proof" aria-label="Trust highlights">
              <div className="pill">4.8★ avg rating</div>
              <div className="pill">10k+ customers</div>
              <div className="pill">Secure checkout</div>
            </div>
          </div>

          <div className="hero-media" aria-hidden="true">
            <img
              src={heroImg}
              alt=""
              width="960"
              height="720"
              loading="eager"
              decoding="async"
            />
            <div className="hero-media-overlay" />
          </div>
        </div>
      </section>

      <Section title={null} className="section-tight" id="perks">
        <InfiniteCarousel
          ariaLabel="Store perks"
          speedSeconds={34}
          items={[
            { label: 'Free shipping over $60' },
            { label: '30-day returns' },
            { label: 'Secure checkout' },
            { label: 'Limited drops' },
            { label: 'Tracked delivery' },
            { label: 'Premium fabrics' },
          ]}
          renderItem={(p) => <div className="perk-pill">{p.label}</div>}
        />
      </Section>

      <Section
        id="collections"
        title="Featured collections"
        description="Shop the core pieces that define the Northloom look."
      >
        <div className="grid grid-4">
          {COLLECTIONS.map((c) => (
            <Link
              key={c.handle}
              className="card collection"
              to={`/collections?c=${encodeURIComponent(c.handle)}`}
            >
              <div className="collection-media" aria-hidden="true">
                <img src={c.image} alt="" loading="lazy" decoding="async" />
                <div className="collection-overlay" />
              </div>
              <div className="collection-body">
                <div className="card-top">
                  <span className="chip">{c.tag}</span>
                </div>
                <h3>{c.title}</h3>
                <p>{c.description}</p>
                <span className="card-link">Shop now →</span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section
        className="section-alt"
        id="bestsellers"
        title="Best-sellers"
        description="Easy-to-style essentials with premium feel."
      >
        <div className="grid grid-4 products">
          {PRODUCTS.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Section>

      <Section
        id="trending"
        title="Trending now"
        description="Fast-moving pieces people add to cart the most."
      >
        <InfiniteCarousel
          ariaLabel="Trending products"
          speedSeconds={44}
          items={PRODUCTS.slice(0, 8)}
          renderItem={(p) => (
            <Link className="rail-card" to={`/product/${p.handle}`}>
              <div className="rail-img">
                <img src={p.image} alt="" aria-hidden="true" loading="lazy" decoding="async" />
              </div>
              <div className="rail-title">{p.title}</div>
              <div className="rail-meta">{p.badge}</div>
            </Link>
          )}
        />
      </Section>

      <Section
        id="story"
        title="Why Northloom"
        description="Simple design, strong materials, and a clean customer experience."
      >
        <div className="grid grid-3">
          <div className="card benefit">
            <h3>Heavyweight fabrics</h3>
            <p>Premium feel, better drape, and long-lasting shape.</p>
          </div>
          <div className="card benefit">
            <h3>Clean fit system</h3>
            <p>Relaxed essentials designed to layer effortlessly.</p>
          </div>
          <div className="card benefit">
            <h3>Easy returns</h3>
            <p>30-day returns so you can shop confidently.</p>
          </div>
        </div>
      </Section>

      <Section
        className="section-alt"
        id="lookbook"
        title="Lookbook"
        description="A clean palette, confident silhouettes, and premium textures."
      >
        <div className="lookbook">
          <div className="lookbook-main">
            <img src={lookbookMain} alt="" loading="lazy" decoding="async" />
          </div>
          <div className="lookbook-side">
            <div className="lookbook-tile">
              <img src={lookbookTile1} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="lookbook-tile">
              <img src={lookbookTile2} alt="" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </Section>

      <section className="section section-split" aria-label="Product highlights">
        <div className="container split">
          <div className="split-copy">
            <h2>Built like your favorite piece</h2>
            <p>
              Our essentials are designed to become repeat-wear staples—minimal
              branding, thoughtful fit, and comfort that holds up.
            </p>
            <ul className="checklist">
              <li>Soft-touch finish and structured feel</li>
              <li>True-to-size relaxed silhouette</li>
              <li>Fast dispatch and tracked delivery</li>
            </ul>
            <a className="btn btn-primary" href="#collections">
              Explore the drop
            </a>
          </div>

          <div className="split-media" aria-hidden="true">
            <div className="media-card">
              <div className="media-top">
                <span className="chip">Limited drop</span>
                <span className="chip chip-accent">Ships in 24–48h</span>
              </div>
              <div className="media-block">
                <img src={highlightImg} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="media-lines">
                <div className="line" />
                <div className="line short" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section
        className="section-alt"
        id="reviews"
        title="Customer reviews"
        description="Real feedback from people who wear Northloom daily."
      >
        <div className="grid grid-3 testimonials">
          {testimonials.map((t) => (
            <figure key={t.name} className="card testimonial">
              <div className="t-stars" aria-hidden="true">
                ★★★★★
              </div>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <div className="avatar" aria-hidden="true">
                  {t.name.slice(0, 1)}
                </div>
                <div>
                  <div className="who">{t.name}</div>
                  <div className="meta">{t.detail}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section title={null}>
        <div className="trust">
          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              ✓
            </span>
            <div>
              <div className="trust-title">Secure checkout</div>
              <div className="trust-sub">Protected payments</div>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              ↺
            </span>
            <div>
              <div className="trust-title">30-day returns</div>
              <div className="trust-sub">No stress sizing</div>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              ⚡
            </span>
            <div>
              <div className="trust-title">Fast dispatch</div>
              <div className="trust-sub">Ships in 24–48h</div>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              ★
            </span>
            <div>
              <div className="trust-title">4.8★ rating</div>
              <div className="trust-sub">Loved by customers</div>
            </div>
          </div>
        </div>
      </Section>

      <section className="section section-cta" id="newsletter" aria-label="Newsletter signup">
        <div className="container cta">
          <div className="cta-copy">
            <h2>Get 10% off your first order</h2>
            <p>
              Join for early access to drops, restocks, and members-only offers.
            </p>
            <p className="cta-small">
              Free shipping over {formatMoney(BRAND.freeShippingThreshold, BRAND.currency)}.
            </p>
          </div>
          <form className="cta-form" onSubmit={onNewsletterSubmit}>
            <label className="sr-only" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
            <button className="btn btn-primary" type="submit">
              Subscribe
            </button>
            <div className="cta-status" data-status aria-live="polite" />
          </form>
        </div>
      </section>
    </>
  )
}
