import { auth } from './Firebase'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api'

// fetchJSON(path, options?)
// - Automatically attaches Firebase ID token if a user is signed in
// - Defaults Content-Type to application/json (can be overridden)
export async function fetchJSON(path, options = {}) {
  const { headers = {}, ...rest } = options

  // Try to get a Firebase ID token if the user is signed in
  let authHeader = {}
  try {
    const user = auth.currentUser
    if (user) {
      const token = await user.getIdToken()
      authHeader = { Authorization: `Bearer ${token}` }
    }
  } catch (e) {
    // Non-fatal: proceed without auth header
  }

  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...headers, ...authHeader },
    ...rest,
  })

  if (!res.ok) {
    let detail = ''
    try { detail = await res.text() } catch {}
    throw new Error(`API error ${res.status}${detail ? `: ${detail.slice(0, 200)}` : ''}`)
  }

  const ct = res.headers.get('content-type') || ''
  return ct.includes('application/json') ? res.json() : res.text()
}
