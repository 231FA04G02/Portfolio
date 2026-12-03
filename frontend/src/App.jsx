import { useState, useEffect, Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageLoader from './components/PageLoader'
import ProtectedRoute from './components/ProtectedRoute'

// Lazy-load pages
const Home            = lazy(() => import('./pages/Home'))
const AdminLogin      = lazy(() => import('./pages/AdminLogin'))
const AdminDashboard  = lazy(() => import('./pages/AdminDashboard'))
const AdminProjects   = lazy(() => import('./pages/AdminProjects'))
const AdminSkills     = lazy(() => import('./pages/AdminSkills'))
const AdminMessages   = lazy(() => import('./pages/AdminMessages'))
const NotFound        = lazy(() => import('./pages/NotFound'))

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
)

const App = () => {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(t)
  }, [])

  if (loading) return <PageLoader />

  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="min-h-screen bg-dark text-white">
          <Suspense fallback={<PageLoader />}>
            <AnimatePresence mode="wait">
              <Routes>
                {/* ── Public ── */}
                <Route
                  path="/"
                  element={
                    <PageTransition>
                      <Navbar />
                      <Home />
                      <Footer />
                    </PageTransition>
                  }
                />

                {/* ── Admin auth ── */}
                <Route path="/admin/login" element={
                  <PageTransition><AdminLogin /></PageTransition>
                } />

                {/* ── Protected admin routes ── */}
                <Route path="/admin/dashboard" element={
                  <ProtectedRoute><PageTransition><AdminDashboard /></PageTransition></ProtectedRoute>
                } />
                <Route path="/admin/projects" element={
                  <ProtectedRoute><PageTransition><AdminProjects /></PageTransition></ProtectedRoute>
                } />
                <Route path="/admin/skills" element={
                  <ProtectedRoute><PageTransition><AdminSkills /></PageTransition></ProtectedRoute>
                } />
                <Route path="/admin/messages" element={
                  <ProtectedRoute><PageTransition><AdminMessages /></PageTransition></ProtectedRoute>
                } />

                {/* ── 404 ── */}
                <Route path="*" element={
                  <PageTransition><NotFound /></PageTransition>
                } />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </div>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
