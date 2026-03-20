import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { setSession } from '../utils/localStorage.js'

function Field({ label, type = 'text', value, onChange, placeholder }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-2xl border border-slate-200 bg-white/70 px-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-200/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-indigo-300/50 dark:focus:ring-indigo-300/20"
      />
    </label>
  )
}

export default function Auth() {
  const navigate = useNavigate()
  const location = useLocation()

  const initialMode = useMemo(() => {
    return location.state?.mode === 'register' ? 'register' : 'login'
  }, [location.state])

  const [mode, setMode] = useState(initialMode)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')

  const toggleTheme = () => {
    const root = document.documentElement
    const nextDark = !root.classList.contains('dark')
    root.classList.toggle('dark', nextDark)
    localStorage.setItem('rb_theme', nextDark ? 'dark' : 'light')
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all required fields.')
      return
    }

    if (mode === 'register') {
      if (!confirmPassword.trim()) {
        setError('Please confirm your password.')
        return
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.')
        return
      }
    }

    setSession({ email: email.trim(), createdAt: Date.now() })
    navigate('/dashboard')
  }

  return (
    <div>
      <Navbar variant="auth" onToggleTheme={toggleTheme} />

      <div className="app-container py-10 sm:py-16">
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2">
          <div className="glass hidden rounded-3xl p-8 lg:block">
            <div className="text-sm font-semibold text-slate-900 dark:text-white">Welcome</div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              {mode === 'login' ? 'Login to continue' : 'Create your account'}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Your session is stored locally (frontend-only). Build multiple resumes, switch templates, and
              download a print-ready version.
            </p>
            <div className="mt-8 grid gap-3">
              {[
                'Split-screen builder with sticky preview',
                'Dynamic experience and projects',
                'Save & load from localStorage',
              ].map((t) => (
                <div
                  key={t}
                  className="rounded-2xl border border-white/20 bg-white/50 px-4 py-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  {t}
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {mode === 'login' ? 'Login' : 'Register'}
                </div>
                <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  Use any email and password (frontend only).
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setError('')
                  setMode((m) => (m === 'login' ? 'register' : 'login'))
                }}
                className="rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                {mode === 'login' ? 'Register' : 'Login'}
              </button>
            </div>

            <form onSubmit={onSubmit} className="mt-6 grid gap-4">
              <Field
                label="Email"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="you@example.com"
              />
              <Field
                label="Password"
                type="password"
                value={password}
                onChange={setPassword}
                placeholder="••••••••"
              />
              {mode === 'register' && (
                <Field
                  label="Confirm Password"
                  type="password"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  placeholder="••••••••"
                />
              )}

              {error && (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-200">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="mt-2 inline-flex h-11 items-center justify-center rounded-2xl bg-slate-900 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-900"
              >
                {mode === 'login' ? 'Continue' : 'Create Account'}
              </button>

              <div className="text-center text-xs text-slate-600 dark:text-slate-300">
                By continuing, you accept this is a demo app using localStorage only.{' '}
                <Link className="underline hover:text-slate-900 dark:hover:text-white" to="/">
                  Back to landing
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
