import { Link, useLocation, useNavigate } from 'react-router-dom'
import { clearSession, getSession } from '../utils/localStorage.js'

function NavButton({ to, children }) {
  return (
    <Link
      to={to}
      className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-white/60 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-white/10"
    >
      {children}
    </Link>
  )
}

export default function Navbar({ variant = 'marketing', onToggleTheme }) {
  const session = getSession()
  const navigate = useNavigate()
  const location = useLocation()

  const onLogout = () => {
    clearSession()
    navigate('/')
  }

  const isDark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark')

  return (
    <div className="no-print sticky top-0 z-40 border-b border-white/10 bg-white/60 backdrop-blur-xl dark:bg-black/20">
      <div className="app-container">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-amber-400 shadow-sm">
              <span className="text-sm font-semibold text-white">RB</span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
                Resume Builder
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-300">Modern • Fast • Printable</div>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
              aria-label="Toggle dark mode"
            >
              {isDark ? 'Light' : 'Dark'}
            </button>

            {variant === 'marketing' && !session && (
              <div className="flex items-center gap-1">
                <NavButton to="/auth">Login</NavButton>
                <Link
                  to="/auth"
                  state={{ mode: 'register' }}
                  className="rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                >
                  Register
                </Link>
              </div>
            )}

            {session && (
              <>
                {location.pathname !== '/dashboard' && (
                  <NavButton to="/dashboard">Dashboard</NavButton>
                )}
                <button
                  type="button"
                  onClick={onLogout}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-white/60 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-white/10"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
