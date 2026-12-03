import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaProjectDiagram, FaTools, FaEnvelope,
  FaSignOutAlt, FaBars, FaTimes, FaTachometerAlt,
} from 'react-icons/fa'
import { useAuth } from '../../context/AuthContext'

const NAV_ITEMS = [
  { label: 'Overview',  icon: FaTachometerAlt, to: '/admin/dashboard' },
  { label: 'Projects',  icon: FaProjectDiagram, to: '/admin/projects' },
  { label: 'Skills',    icon: FaTools,          to: '/admin/skills' },
  { label: 'Messages',  icon: FaEnvelope,       to: '/admin/messages' },
]

const AdminLayout = ({ children }) => {
  const { admin, logout } = useAuth()
  const navigate          = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/admin/login')
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-dark-border">
        <span className="text-xl font-black gradient-text">&lt;Ayush /&gt;</span>
        <p className="text-gray-500 text-xs mt-0.5">Admin Dashboard</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 space-y-1">
        {NAV_ITEMS.map(({ label, icon: Icon, to }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/admin/dashboard'}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
              ${isActive
                ? 'bg-primary/20 text-white border border-primary/30'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Admin info + logout */}
      <div className="px-4 py-5 border-t border-dark-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent
                          flex items-center justify-center text-white text-sm font-black flex-shrink-0">
            {admin?.email?.[0]?.toUpperCase() || 'A'}
          </div>
          <div className="min-w-0">
            <p className="text-white text-sm font-medium truncate">{admin?.email}</p>
            <p className="text-gray-500 text-xs capitalize">{admin?.role}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium
                     text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200"
        >
          <FaSignOutAlt size={14} />
          Log Out
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-dark flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-60 flex-shrink-0 bg-dark-card border-r border-dark-border">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 z-50 w-60 bg-dark-card border-r border-dark-border lg:hidden"
            >
              <button
                onClick={() => setSidebarOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white"
              >
                <FaTimes size={18} />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-dark-nav border-b border-dark-border px-5 py-4 flex items-center justify-between lg:justify-end">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 text-gray-400 hover:text-white"
          >
            <FaBars size={20} />
          </button>
          <div className="flex items-center gap-3">
            <NavLink
              to="/"
              target="_blank"
              className="text-xs text-gray-400 hover:text-white transition-colors px-3 py-1.5
                         rounded-lg border border-dark-border hover:border-primary/40"
            >
              ↗ View Site
            </NavLink>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent
                            flex items-center justify-center text-white text-xs font-black">
              {admin?.email?.[0]?.toUpperCase() || 'A'}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-5 sm:p-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
