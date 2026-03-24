import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loadOrders, clearOrders } from '../admin/orders'
import { adminLogout } from '../admin/auth'
import { BRAND, PRODUCTS } from '../data/catalog'
import { formatMoney } from '../lib/money'
import { Section } from '../components/Section'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [refreshKey, setRefreshKey] = useState(0)

  const orders = loadOrders()

  const stats = useMemo(() => {
    const revenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0)
    const count = orders.length
    const items = orders.reduce((sum, o) => sum + Number(o.itemCount || 0), 0)
    return { revenue, count, items }
  }, [orders])

  function logout() {
    adminLogout()
    navigate('/admin/login')
  }

  function wipeOrders() {
    clearOrders()
    setRefreshKey((n) => n + 1)
  }

  return (
    <Section title="Admin dashboard" description="Orders + quick catalog overview.">
      <div className="admin-top">
        <div className="admin-stats">
          <div className="stat">
            <div className="stat-label">Orders</div>
            <div className="stat-value">{stats.count}</div>
          </div>
          <div className="stat">
            <div className="stat-label">Items sold</div>
            <div className="stat-value">{stats.items}</div>
          </div>
          <div className="stat">
            <div className="stat-label">Revenue</div>
            <div className="stat-value">{formatMoney(stats.revenue, BRAND.currency)}</div>
          </div>
        </div>

        <div className="admin-actions">
          <Link className="btn btn-ghost" to="/">
            View storefront
          </Link>
          <button className="btn btn-ghost" type="button" onClick={wipeOrders}>
            Clear orders
          </button>
          <button className="btn btn-primary" type="button" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      <div className="admin-grid">
        <div key={refreshKey} className="admin-panel">
          <div className="summary-title">Recent orders</div>
          {orders.length === 0 ? (
            <div className="muted">No orders yet. Place an order in checkout to see it here.</div>
          ) : (
            <div className="orders">
              {orders.slice(0, 10).map((o) => (
                <div key={o.orderNumber} className="order-row">
                  <div>
                    <div className="order-no">{o.orderNumber}</div>
                    <div className="muted">
                      {new Date(o.createdAt).toLocaleString()} · {o.customer?.email || '—'}
                    </div>
                  </div>
                  <div className="order-total">
                    {formatMoney(o.total, BRAND.currency)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="admin-panel">
          <div className="summary-title">Products</div>
          <div className="muted">Showing {PRODUCTS.length} products.</div>
          <div className="product-table">
            {PRODUCTS.map((p) => (
              <div key={p.id} className="product-row">
                <img className="product-row-img" src={p.image} alt="" aria-hidden="true" />
                <div className="product-row-title">
                  <div className="order-no">{p.title}</div>
                  <div className="muted">{p.collection}</div>
                </div>
                <div className="product-row-price">
                  {formatMoney(p.price, BRAND.currency)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
