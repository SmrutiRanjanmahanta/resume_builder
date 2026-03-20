import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'

export default function Landing() {
  const toggleTheme = () => {
    const root = document.documentElement
    const nextDark = !root.classList.contains('dark')
    root.classList.toggle('dark', nextDark)
    localStorage.setItem('rb_theme', nextDark ? 'dark' : 'light')
  }

  return (
    <div>
      <Navbar variant="marketing" onToggleTheme={toggleTheme} />

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-br from-indigo-400/30 via-fuchsia-400/20 to-amber-300/20 blur-3xl dark:from-indigo-400/20 dark:via-fuchsia-400/10 dark:to-amber-300/10" />
        </div>

        <div className="app-container relative py-14 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                Live preview • 2 templates • Print ready
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
                Build Your Resume in Minutes
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                A modern, premium resume builder with live preview, multiple templates, and one-click PDF
                download. Save your versions and iterate fast.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/auth"
                  className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                >
                  Get Started
                </Link>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
                >
                  See Features
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-3 text-xs text-slate-600 dark:text-slate-300">
                <div className="glass rounded-2xl p-3">
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">Instant</div>
                  <div className="mt-1">Real-time updates</div>
                </div>
                <div className="glass rounded-2xl p-3">
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">Polished</div>
                  <div className="mt-1">Premium templates</div>
                </div>
                <div className="glass rounded-2xl p-3">
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">Printable</div>
                  <div className="mt-1">Clean A4 layout</div>
                </div>
              </div>
            </div>

            <div className="lg:justify-self-end">
              <div className="glass rounded-3xl p-4 sm:p-6">
                <div className="rounded-2xl border border-white/20 bg-gradient-to-b from-white/60 to-white/30 p-6 dark:border-white/10 dark:from-white/10 dark:to-white/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">Live Preview</div>
                      <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        Edit on the left, preview on the right
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="h-2 w-2 rounded-full bg-emerald-400" />
                      <div className="h-2 w-2 rounded-full bg-amber-400" />
                      <div className="h-2 w-2 rounded-full bg-rose-400" />
                    </div>
                  </div>
                  <div className="mt-6 grid gap-3">
                    <div className="h-10 rounded-xl bg-white/70 dark:bg-white/5" />
                    <div className="h-10 rounded-xl bg-white/70 dark:bg-white/5" />
                    <div className="h-24 rounded-xl bg-white/70 dark:bg-white/5" />
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-24 rounded-xl bg-white/70 dark:bg-white/5" />
                      <div className="h-24 rounded-xl bg-white/70 dark:bg-white/5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="features" className="mt-16 sm:mt-24">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  Everything you need
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
                  Built with a clean, real-world workflow so you can focus on writing a great resume.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: 'Live Preview',
                  desc: 'Instant rendering while you type — no refresh needed.',
                },
                {
                  title: 'Multiple Templates',
                  desc: 'Switch designs anytime without losing your content.',
                },
                {
                  title: 'One-click PDF Download',
                  desc: 'Print-ready layout designed for A4 and ATS-friendly formatting.',
                },
              ].map((f) => (
                <div key={f.title} className="glass rounded-3xl p-6">
                  <div className="text-base font-semibold text-slate-900 dark:text-white">{f.title}</div>
                  <div className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {f.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <footer className="mt-16 border-t border-white/10 py-10 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div>© {new Date().getFullYear()} Resume Builder</div>
              <div className="flex gap-4">
                <a className="transition hover:text-slate-900 dark:hover:text-white" href="#features">
                  Features
                </a>
                <Link className="transition hover:text-slate-900 dark:hover:text-white" to="/auth">
                  Login
                </Link>
                <a
                  className="transition hover:text-slate-900 dark:hover:text-white"
                  href="https://vite.dev"
                  target="_blank"
                  rel="noreferrer"
                >
                  Built with Vite
                </a>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  )
}
