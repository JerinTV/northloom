import { useEffect, useState } from 'react'
import { BRAND } from '../data/catalog'
import { formatMoney } from '../lib/money'

const STORAGE_KEY = 'northloom_newsletter_modal_seen_v1'

export default function NewsletterModal() {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('')
  const [seen, setSeen] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    const onOpen = () => {
      setStatus('')
      setOpen(true)
    }
    window.addEventListener('northloom:open-newsletter', onOpen)
    return () => window.removeEventListener('northloom:open-newsletter', onOpen)
  }, [])

  function close() {
    setOpen(false)
    setSeen(true)
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // ignore
    }
  }

  function onSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') || '').trim()
    if (email.length < 4) {
      setStatus('Enter a valid email.')
      return
    }
    setStatus('Thanks — your code is WELCOME10.')
    setSeen(true)
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // ignore
    }
    window.setTimeout(() => setOpen(false), 900)
    event.currentTarget.reset()
  }

  if (!open) return null

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Get 10% off">
      <button className="modal-backdrop" type="button" aria-label="Close" onClick={close} />
      <div className="modal-card">
        <div className="modal-top">
          <div className="modal-title">Get 10% off</div>
          <button className="icon-btn" type="button" aria-label="Close" onClick={close}>
            ×
          </button>
        </div>
        <p className="modal-sub">
          Join for early access to drops. Free shipping over{' '}
          <b>{formatMoney(BRAND.freeShippingThreshold, BRAND.currency)}</b>.
        </p>
        <form className="modal-form" onSubmit={onSubmit}>
          <label className="sr-only" htmlFor="modalEmail">
            Email
          </label>
          <input
            id="modalEmail"
            name="email"
            type="email"
            placeholder="you@example.com"
            required
            autoComplete="email"
          />
          <button className="btn btn-primary" type="submit">
            Unlock code
          </button>
          <div className="modal-status" aria-live="polite">
            {status}
          </div>
        </form>
        <div className="fine">Code: WELCOME10 · Unsubscribe anytime.</div>
      </div>
    </div>
  )
}
