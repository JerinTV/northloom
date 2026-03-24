import { useMemo, useState } from 'react'
import { Section } from '../components/Section'

function normalize(input) {
  return String(input || '').trim().toUpperCase()
}

export default function TrackOrder() {
  const [order, setOrder] = useState('')
  const [submitted, setSubmitted] = useState('')

  const status = useMemo(() => {
    const code = normalize(submitted)
    if (!code) return null
    const hash = code.split('').reduce((n, ch) => (n + ch.charCodeAt(0)) % 3, 0)
    if (hash === 0) return { label: 'Processing', detail: 'We are preparing your order.' }
    if (hash === 1) return { label: 'Shipped', detail: 'Your order is on the way (tracked).' }
    return { label: 'Delivered', detail: 'Delivered successfully. Enjoy your fit.' }
  }, [submitted])

  function submit(event) {
    event.preventDefault()
    setSubmitted(order)
  }

  return (
    <Section
      title="Track order"
      description="Enter your order number to see the latest status (demo)."
    >
      <form className="track" onSubmit={submit}>
        <label className="sr-only" htmlFor="order">
          Order number
        </label>
        <input
          id="order"
          value={order}
          onChange={(e) => setOrder(e.target.value)}
          placeholder="e.g. NL-ABC123-XYZ789"
          required
        />
        <button className="btn btn-primary" type="submit">
          Track
        </button>
      </form>

      {status ? (
        <div className="track-result" aria-label="Order status">
          <div className="track-badge">{status.label}</div>
          <div className="track-detail">{status.detail}</div>
          <div className="fine">Order: {normalize(submitted)}</div>
        </div>
      ) : null}
    </Section>
  )
}

