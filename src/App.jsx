import { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing.jsx'
import Auth from './pages/Auth.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Builder from './pages/Builder.jsx'
import { getSession } from './utils/localStorage.js'

function ProtectedRoute({ children }) {
  const session = getSession()
  if (!session) return <Navigate to="/auth" replace />
  return children
}

function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem('rb_theme')
    if (savedTheme === 'dark') document.documentElement.classList.add('dark')
    if (savedTheme === 'light') document.documentElement.classList.remove('dark')
  }, [])

  return (
    <div className="min-h-dvh">
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/builder/:id"
          element={
            <ProtectedRoute>
              <Builder />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
