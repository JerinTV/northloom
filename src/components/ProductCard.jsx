import { Link } from 'react-router-dom'
import { formatMoney } from '../lib/money'
import { BRAND } from '../data/catalog'
import { useCart } from '../cart/CartContext'

export default function ProductCard({ product }) {
  const cart = useCart()
  const discount =
    product.compareAt && product.compareAt > product.price
      ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
      : 0

  return (
    <article className="card product">
      <div className="product-media">
        <div className="product-badge">{product.badge}</div>
        {discount ? <div className="product-save">Save {discount}%</div> : null}
        <img
          className="product-photo"
          src={product.image}
          alt={product.title}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="product-body">
        <Link className="product-name-link" to={`/product/${product.handle}`}>
          <h3 className="product-name">{product.title}</h3>
        </Link>
        <p className="product-variant">
          {product.variants[0]} / {product.sizes[0]}
        </p>
        <div className="product-price">
          <span className="price">{formatMoney(product.price, BRAND.currency)}</span>
          {product.compareAt ? (
            <span className="compare">
              {formatMoney(product.compareAt, BRAND.currency)}
            </span>
          ) : null}
        </div>
        <div className="product-actions">
          <Link className="btn btn-ghost btn-full" to={`/product/${product.handle}`}>
            View
          </Link>
          <button
            className="btn btn-primary btn-full"
            type="button"
            onClick={() => cart.addItem(product.id)}
          >
            Add
          </button>
        </div>
      </div>
    </article>
  )
}
