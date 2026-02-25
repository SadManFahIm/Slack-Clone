import { useState } from 'react'
import { MOCK_USER } from '../lib/mockData'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState('')

  const login = async ({ email, password }) => {
    if (!email || !password) { setError('সব field পূরণ করুন'); return }
    setLoading(true)
    setError('')
    // TODO: supabase.auth.signInWithPassword({ email, password })
    await new Promise(r => setTimeout(r, 900))
    setUser(MOCK_USER)
    setLoading(false)
  }

  const register = async ({ email, password, name }) => {
    if (!email || !password || !name) { setError('সব field পূরণ করুন'); return }
    setLoading(true)
    setError('')
    // TODO: supabase.auth.signUp(...)
    await new Promise(r => setTimeout(r, 900))
    setUser({ ...MOCK_USER, displayName: name, email })
    setLoading(false)
  }

  const logout = () => {
    // TODO: supabase.auth.signOut()
    setUser(null)
  }

  return { user, loading, error, login, register, logout }
}
