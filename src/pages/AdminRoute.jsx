import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { isAdminAuthed } from '../admin/auth'

export default function AdminRoute() {
  const location = useLocation()
  if (isAdminAuthed()) return <Outlet />
  const next = encodeURIComponent(location.pathname + location.search)
  return <Navigate to={`/admin/login?next=${next}`} replace />
}

