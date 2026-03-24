import { Link, useSearchParams } from 'react-router-dom'
import { COLLECTIONS, PRODUCTS } from '../data/catalog'
import ProductCard from '../components/ProductCard'
import { Section } from '../components/Section'
import PageHeader from '../components/PageHeader'
import heroImg from '../assets/hero-home.jpg'

export default function Collections() {
  const [params, setParams] = useSearchParams()
  const active = params.get('c') || 'all'

  const filtered =
    active === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.collection === active)

  function setActive(handle) {
    if (handle === 'all') setParams({})
    else setParams({ c: handle })
  }

  return (
    <>
      <PageHeader
        eyebrow="Curated categories"
        title="Collections"
        description="Browse by category and build your fit with clean essentials."
        image={heroImg}
        actions={[
          { label: 'Shop best-sellers', href: '/#bestsellers', variant: 'btn-primary' },
          { label: 'All products', to: '/products', variant: 'btn-ghost' },
        ]}
      />
      <Section
        title="Filter"
        description="Tap a collection to refine the grid."
      >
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
    </>
  )
}
