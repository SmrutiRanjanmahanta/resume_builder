import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import {
  createBlankResume,
  deleteResumeById,
  getSession,
  listResumes,
  upsertResume,
} from '../utils/localStorage.js'

function Card({ title, subtitle, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="glass group w-full rounded-3xl p-6 text-left transition hover:-translate-y-0.5 hover:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.45)]"
    >
      <div className="text-base font-semibold text-slate-900 dark:text-white">{title}</div>
      <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">{subtitle}</div>
      <div className="mt-5 text-sm font-semibold text-indigo-600 transition group-hover:translate-x-0.5 dark:text-indigo-300">
        Open →
      </div>
    </button>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const session = useMemo(() => getSession(), [])
  const [resumes, setResumes] = useState([])

  const toggleTheme = () => {
    const root = document.documentElement
    const nextDark = !root.classList.contains('dark')
    root.classList.toggle('dark', nextDark)
    localStorage.setItem('rb_theme', nextDark ? 'dark' : 'light')
  }

  useEffect(() => {
    setResumes(listResumes())
  }, [])

  const createResume = () => {
    const next = createBlankResume({ name: `Resume ${new Date().toLocaleDateString()}` })
    const saved = upsertResume(next)
    setResumes(listResumes())
    navigate(`/builder/${saved.id}`)
  }

  const openResume = (id) => {
    navigate(`/builder/${id}`)
  }

  const removeResume = (id) => {
    deleteResumeById(id)
    setResumes(listResumes())
  }

  return (
    <div>
      <Navbar variant="app" onToggleTheme={toggleTheme} />

      <div className="app-container py-8 sm:py-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Welcome{session?.email ? `, ${session.email}` : ''}. Create and manage your resumes.
            </p>
          </div>
          <button
            type="button"
            onClick={createResume}
            className="no-print inline-flex h-11 items-center justify-center rounded-2xl bg-slate-900 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-900"
          >
            + Create Resume
          </button>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <Card
            title="➕ Create Resume"
            subtitle="Start from a clean professional template and fill details on the left with live preview on the right."
            onClick={createResume}
          />
          <div className="glass rounded-3xl p-6">
            <div className="text-base font-semibold text-slate-900 dark:text-white">📄 My Resumes</div>
            <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Stored in localStorage. Open any resume to edit.
            </div>

            <div className="mt-5 grid gap-3">
              {resumes.length === 0 ? (
                <div className="rounded-2xl border border-white/20 bg-white/50 px-4 py-4 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                  No resumes yet. Create one to get started.
                </div>
              ) : (
                resumes.map((r) => (
                  <div
                    key={r.id}
                    className="flex flex-col gap-3 rounded-2xl border border-white/20 bg-white/50 p-4 dark:border-white/10 dark:bg-white/5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">{r.name}</div>
                      <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        Updated {new Date(r.updatedAt || r.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openResume(r.id)}
                        className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                      >
                        Open
                      </button>
                      <button
                        type="button"
                        onClick={() => removeResume(r.id)}
                        className="rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
