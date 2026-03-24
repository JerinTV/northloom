import { Link, useParams } from 'react-router-dom'
import { Section } from '../components/Section'

export default function Order() {
  const { orderNumber } = useParams()

  return (
    <Section
      title="Order confirmed"
      description="Thanks for your order. A confirmation email would be sent in a real store."
    >
      <div className="order">
        <div className="order-card">
          <div className="order-badge" aria-hidden="true">
            ✓
          </div>
          <div className="order-number">Order: {orderNumber}</div>
          <div className="muted">
            Demo storefront checkout completed successfully.
          </div>
          <div className="order-actions">
            <Link className="btn btn-primary" to="/products">
              Continue shopping
            </Link>
            <Link className="btn btn-ghost" to="/">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </Section>
  )
}

