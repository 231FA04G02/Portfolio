import { useEffect, useState } from 'react'
import { FaProjectDiagram, FaTools, FaEnvelope, FaStar } from 'react-icons/fa'
import AdminLayout from '../components/admin/AdminLayout'
import StatCard from '../components/admin/StatCard'
import { projectsAPI, skillsAPI, contactAPI } from '../services/api'

const AdminDashboard = () => {
  const [stats, setStats] = useState({ projects: 0, skills: 0, messages: 0, unread: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const [pRes, sRes, cRes] = await Promise.all([
          projectsAPI.getAll(),
          skillsAPI.getAll(),
          contactAPI.getAll(),
        ])
        const unread = cRes.data.data.filter(m => !m.read).length
        setStats({
          projects: pRes.data.count,
          skills:   sRes.data.count,
          messages: cRes.data.data.length,
          unread,
        })
      } catch (err) {
        console.error('Failed to load stats', err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-gray-500 text-sm">Loading dashboard…</div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div>
        <h1 className="text-2xl font-black text-white mb-2">Dashboard</h1>
        <p className="text-gray-400 text-sm mb-8">Overview of your portfolio content.</p>

        {/* Stats grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <StatCard
            icon={FaProjectDiagram}
            label="Total Projects"
            value={stats.projects}
            gradient="from-blue-500 to-cyan-600"
            delay={0}
          />
          <StatCard
            icon={FaTools}
            label="Skills Listed"
            value={stats.skills}
            gradient="from-purple-500 to-indigo-600"
            delay={0.1}
          />
          <StatCard
            icon={FaEnvelope}
            label="Contact Messages"
            value={stats.messages}
            gradient="from-green-500 to-teal-600"
            delay={0.2}
          />
          <StatCard
            icon={FaStar}
            label="Unread Messages"
            value={stats.unread}
            gradient="from-yellow-500 to-orange-600"
            delay={0.3}
          />
        </div>

        {/* Quick links */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-3 gap-3">
            <QuickLink to="/admin/projects" label="Manage Projects" />
            <QuickLink to="/admin/skills" label="Manage Skills" />
            <QuickLink to="/admin/messages" label="View Messages" />
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

const QuickLink = ({ to, label }) => (
  <a
    href={to}
    className="block px-4 py-3 rounded-xl border border-dark-border text-gray-300
               hover:text-white hover:bg-white/5 hover:border-primary/40 transition-all duration-200 text-sm font-medium text-center"
  >
    {label}
  </a>
)

export default AdminDashboard
