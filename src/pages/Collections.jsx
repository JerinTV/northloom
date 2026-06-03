import { Link, useSearchParams } from 'react-router-dom'
import { COLLECTIONS, PRODUCTS } from '../data/catalog'
import ProductCard from '../components/ProductCard'
import { Section } from '../components/Section'
import PageHeader from '../components/PageHeader'
import heroImg from '../assets/hero-home.jpg'

export default function Collections() {
  const [params, setParams] = useSearchParams()
  const active = params.get('c') || 'all'

  const activeCollection = COLLECTIONS.find((c) => c.handle === active)
  const filtered =
    active === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.collection === active)
  const totalValue = filtered.reduce((sum, p) => sum + p.price, 0)
  const averagePrice = filtered.length ? Math.round(totalValue / filtered.length) : 0

  function setActive(handle) {
    if (handle === 'all') setParams({})
    else setParams({ c: handle })
  }

  return (
    <>
      <PageHeader
        eyebrow="Curated categories"
        title="Premium collections"
        description="Explore a refined wardrobe system built around heavyweight fabrics, clean silhouettes, and daily rotation pieces."
        image={heroImg}
        actions={[
          { label: 'Shop best-sellers', href: '/#bestsellers', variant: 'btn-primary' },
          { label: 'All products', to: '/products', variant: 'btn-ghost' },
        ]}
      />

      <Section
        title="Shop by mood"
        description="Each collection is designed to work alone or layer into a complete Northloom fit."
      >
        <div className="collections-showcase">
          {COLLECTIONS.map((c) => {
            const count = PRODUCTS.filter((p) => p.collection === c.handle).length
            return (
              <button
                key={c.handle}
                className={`collection-feature ${active === c.handle ? 'active' : ''}`}
                type="button"
                onClick={() => setActive(c.handle)}
              >
                <img src={c.image} alt="" loading="lazy" decoding="async" />
                <span className="collection-feature-shade" aria-hidden="true" />
                <span className="collection-feature-copy">
                  <span className="chip">{c.tag}</span>
                  <strong>{c.title}</strong>
                  <span>{c.description}</span>
                  <small>{count} pieces</small>
                </span>
              </button>
            )
          })}
        </div>
      </Section>

      <Section
        className="section-alt"
        title={activeCollection ? activeCollection.title : 'All collections'}
        description={
          activeCollection
            ? activeCollection.description
            : 'Browse the full edit of essential layers, bottoms, and accessories.'
        }
      >
        <div className="collection-toolbar">
          <div className="collection-stats" aria-label="Collection summary">
            <div>
              <span>{filtered.length}</span>
              <small>Pieces</small>
            </div>
            <div>
              <span>${averagePrice}</span>
              <small>Avg price</small>
            </div>
            <div>
              <span>24-48h</span>
              <small>Dispatch</small>
            </div>
          </div>
        </div>

        <div className="filters">
          <button
            className={`filter ${active === 'all' ? 'active' : ''}`}
            type="button"
            onClick={() => setActive('all')}
          >
            All
          </button>
          {COLLECTIONS.map((c) => (
            <button
              key={c.handle}
              className={`filter ${active === c.handle ? 'active' : ''}`}
              type="button"
              onClick={() => setActive(c.handle)}
            >
              {c.title}
            </button>
          ))}
        </div>

        <div className="grid grid-4 products">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="note">
          Want product details? Open any item or go to <Link to="/products">all products</Link>.
        </div>
      </Section>

      <Section title={null}>
        <div className="collection-service">
          <div>
            <span className="chip chip-accent">Premium promise</span>
            <h2>Clean styling, clear buying, no friction.</h2>
          </div>
          <div className="collection-service-grid">
            <div>
              <strong>Fit-first essentials</strong>
              <span>Relaxed silhouettes designed for layering.</span>
            </div>
            <div>
              <strong>Confident checkout</strong>
              <span>Secure cart, order tracking, and easy returns.</span>
            </div>
            <div>
              <strong>Fast fulfillment</strong>
              <span>Most pieces ship within 24-48 hours.</span>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
