import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '../data/catalog'
import ProductCard from '../components/ProductCard'
import { Section } from '../components/Section'
import PageHeader from '../components/PageHeader'
import highlightImg from '../assets/highlight-real.jpg'

export default function Products() {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PRODUCTS
    return PRODUCTS.filter((p) => p.title.toLowerCase().includes(q))
  }, [query])

  return (
    <>
      <PageHeader
        eyebrow="Shop the drop"
        title="All products"
        description="Search the full Northloom drop, compare fits, and add your next staple in one click."
        image={highlightImg}
        actions={[
          { label: 'Collections', to: '/collections', variant: 'btn-ghost' },
          { label: 'Cart', to: '/cart', variant: 'btn-primary' },
        ]}
      />
      <Section title="Browse" description="Find your next daily staple.">
      <div className="products-top">
        <div className="search">
          <label className="sr-only" htmlFor="q">
            Search products
          </label>
          <input
            id="q"
            value={query}
            placeholder="Search products..."
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="products-count">{filtered.length} items</div>
      </div>

      <div className="grid grid-4 products">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <div className="note">
        Discount code: <b>WELCOME10</b> (10% off) - Go to <Link to="/cart">cart</Link>.
      </div>
      </Section>
    </>
  )
}
