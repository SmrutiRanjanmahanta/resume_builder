import { useEffect, useMemo, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import ResumeForm from '../components/ResumeForm.jsx'
import ResumePreview from '../components/ResumePreview.jsx'
import { getResumeById, listResumes, upsertResume } from '../utils/localStorage.js'

export default function Builder() {
  const { id } = useParams()
  const navigate = useNavigate()
  const initial = useMemo(() => (id ? getResumeById(id) : null), [id])

  const [resume, setResume] = useState(initial)
  const [status, setStatus] = useState('')
  const [printRestoreTheme, setPrintRestoreTheme] = useState(null)

  const toggleTheme = () => {
    const root = document.documentElement
    const nextDark = !root.classList.contains('dark')
    root.classList.toggle('dark', nextDark)
    localStorage.setItem('rb_theme', nextDark ? 'dark' : 'light')
  }

  useEffect(() => {
    setResume(initial)
  }, [initial])

  useEffect(() => {
    if (!resume) return
    setStatus('Saving…')
    const t = setTimeout(() => {
      upsertResume(resume)
      setStatus('Saved')
      setTimeout(() => setStatus(''), 900)
    }, 450)
    return () => clearTimeout(t)
  }, [resume])

  useEffect(() => {
    const before = () => {
      const root = document.documentElement
      const wasDark = root.classList.contains('dark')
      setPrintRestoreTheme(wasDark ? 'dark' : 'light')
      root.classList.remove('dark')
    }

    const after = () => {
      const root = document.documentElement
      if (printRestoreTheme === 'dark') root.classList.add('dark')
    }

    window.addEventListener('beforeprint', before)
    window.addEventListener('afterprint', after)
    return () => {
      window.removeEventListener('beforeprint', before)
      window.removeEventListener('afterprint', after)
    }
  }, [printRestoreTheme])

  if (!id) return <Navigate to="/dashboard" replace />
  if (!resume) return <Navigate to="/dashboard" replace />

  const setData = (updater) => {
    setResume((prev) => {
      const nextData = typeof updater === 'function' ? updater(prev.data) : updater
      return { ...prev, data: nextData }
    })
  }

  const onDownload = () => {
    window.print()
  }

  const onBack = () => {
    navigate('/dashboard')
  }

  const onRename = (name) => {
    setResume((prev) => ({ ...prev, name }))
  }

  const onManualSave = () => {
    upsertResume(resume)
    setStatus('Saved')
    setTimeout(() => setStatus(''), 900)
  }

  const onTemplateChange = (template) => {
    setData((d) => ({ ...d, template }))
  }

  const headerResumesCount = listResumes().length

  return (
    <div>
      <Navbar variant="app" onToggleTheme={toggleTheme} />

      <div className="no-print app-container py-6">
        <div className="glass rounded-3xl p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onBack}
                className="rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                ← Dashboard
              </button>
              <div>
                <input
                  value={resume.name}
                  onChange={(e) => onRename(e.target.value)}
                  className="w-full rounded-xl border border-transparent bg-transparent px-2 py-1 text-base font-semibold text-slate-900 outline-none ring-0 focus:border-slate-200 dark:text-white dark:focus:border-white/10"
                />
                <div className="px-2 text-xs text-slate-600 dark:text-slate-300">
                  {status || `${headerResumesCount} saved resumes`}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/70 px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Template</span>
                <select
                  value={resume.data.template}
                  onChange={(e) => onTemplateChange(e.target.value)}
                  className="rounded-xl bg-transparent text-sm font-semibold text-slate-900 outline-none dark:text-white"
                >
                  <option value="one">Template One</option>
                  <option value="two">Template Two</option>
                  <option value="three">Template Three</option>
                  <option value="four">Template Four</option>
                </select>
              </div>

              <button
                type="button"
                onClick={onManualSave}
                className="rounded-2xl border border-slate-200 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                Save
              </button>
              <button
                type="button"
                onClick={onDownload}
                className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-900"
              >
                Download Resume
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="app-container pb-10">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="no-print glass rounded-3xl p-4 sm:p-6">
            <div className="max-h-[calc(100dvh-220px)] overflow-auto pr-1">
              <ResumeForm data={resume.data} setData={setData} />
            </div>
          </div>

          <div className="lg:sticky lg:top-24">
            <ResumePreview data={resume.data} />
          </div>
        </div>
      </div>
    </div>
  )
}
