import { api } from './client'

export async function login(email, password) {
  const res = await api.post('/auth/login', { email, password })
  return res.data.user
}

export async function logout() {
  await api.post('/auth/logout', {}) // {} so Content-Type is application/json
}

export async function register(fields) {
  const res = await api.post('/auth/register', fields)
  return res.data
}

// React can't read the cookie, so it asks the server "who am I?".
// 401 is an expected answer here (not logged in), not an error
export async function getMe(signal) {
  try {
    const res = await api.get('/auth/me', { signal })
    return res.data
  } catch (error) {
    if (error.response?.status === 401) return null
    throw error
  }
}