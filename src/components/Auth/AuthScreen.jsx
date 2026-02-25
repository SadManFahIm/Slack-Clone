import { useState } from 'react'
import styles from './AuthScreen.module.css'

export default function AuthScreen({ onLogin, onRegister, loading, error }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ email: 'demo@nexchat.io', password: 'demo123', name: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (mode === 'login') {
      onLogin({ email: form.email, password: form.password })
    } else {
      onRegister({ email: form.email, password: form.password, name: form.name })
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Logo */}
        <div className={styles.logoWrap}>
          <div className={styles.logoIcon}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect x="2" y="2" width="10" height="10" rx="3" fill="#fff"/>
              <rect x="16" y="2" width="10" height="10" rx="3" fill="rgba(255,255,255,0.5)"/>
              <rect x="2" y="16" width="10" height="10" rx="3" fill="rgba(255,255,255,0.5)"/>
              <rect x="16" y="16" width="10" height="10" rx="3" fill="#fff"/>
            </svg>
          </div>
          <span className={styles.logoText}>NexChat</span>
        </div>
        <p className={styles.tagline}>Your modern team workspace</p>

        {/* Tabs */}
        <div className={styles.tabs}>
          {['login', 'register'].map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`${styles.tab} ${mode === m ? styles.tabActive : ''}`}
            >
              {m === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className={styles.form}>
          {mode === 'register' && (
            <input
              className={styles.input}
              placeholder="Full Name"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
          )}
          <input
            className={styles.input}
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
          />
          <input
            className={styles.input}
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
          />

          {error && <p className={styles.error}>{error}</p>}

          <button type="submit" disabled={loading} className={styles.submitBtn}>
            {loading ? 'Please wait...' : (mode === 'login' ? 'Sign In →' : 'Create Account →')}
          </button>
        </form>

        <p className={styles.demo}>Demo: demo@nexchat.io / demo123</p>
      </div>
    </div>
  )
}
