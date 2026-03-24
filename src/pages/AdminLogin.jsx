import { useMemo, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { adminLogin, isAdminAuthed } from '../admin/auth'
import { ADMIN_EMAIL } from '../admin/adminConfig'
import { Section } from '../components/Section'

export default function AdminLogin() {
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState(ADMIN_EMAIL)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const nextPath = useMemo(() => {
    const params = new URLSearchParams(location.search)
    return params.get('next') || '/admin/dashboard'
  }, [location.search])

  if (isAdminAuthed()) return <Navigate to="/admin/dashboard" replace />

  function submit(event) {
    event.preventDefault()
    setError('')
    const ok = adminLogin(email, password)
    if (!ok) {
      setError('Invalid email or password.')
      return
    }
    navigate(nextPath)
  }

  return (
    <Section
      title="Admin login"
      description="Demo admin panel (client-side). Use the credentials provided in your submission form."
    >
      <div className="admin-wrap">
        <form className="admin-card" onSubmit={submit}>
          <div className="summary-title">Sign in</div>

          <div className="field">
            <label htmlFor="adminEmail">Email</label>
            <input
              id="adminEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="adminPassword">Password</label>
            <input
              id="adminPassword"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          {error ? <div className="form-error">{error}</div> : null}

          <button className="btn btn-primary btn-full" type="submit">
            Login
          </button>

          <div className="fine">
            Back to <Link to="/">storefront</Link>.
          </div>
        </form>
      </div>
    </Section>
  )
}

