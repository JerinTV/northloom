import { ADMIN_EMAIL, ADMIN_PASSWORD } from './adminConfig'

const SESSION_KEY = 'northloom_admin_session_v1'

export function isAdminAuthed() {
  try {
    return localStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

export function adminLogin(email, password) {
  const ok =
    String(email || '').trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
    String(password || '') === ADMIN_PASSWORD
  if (!ok) return false
  try {
    localStorage.setItem(SESSION_KEY, '1')
  } catch {
    // ignore
  }
  return true
}

export function adminLogout() {
  try {
    localStorage.removeItem(SESSION_KEY)
  } catch {
    // ignore
  }
}

