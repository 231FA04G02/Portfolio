import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaEdit, FaTrash, FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa'
import AdminLayout from '../components/admin/AdminLayout'
import ConfirmModal from '../components/admin/ConfirmModal'
import Toast from '../components/admin/Toast'
import { projectsAPI } from '../services/api'

const EMPTY = {
  title: '', description: '', longDescription: '',
  tags: '', github: '', live: '', category: 'Web',
  featured: false, order: 0,
}

const AdminProjects = () => {
  const [projects, setProjects] = useState([])
  const [loading, setLoading]   = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing]   = useState(null)   // project being edited
  const [form, setForm]         = useState(EMPTY)
  const [saving, setSaving]     = useState(false)
  const [deleteId, setDeleteId] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [toast, setToast]       = useState(null)   // { message, type }

  const fetchProjects = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await projectsAPI.getAll()
      setProjects(data.data)
    } catch { setToast({ message: 'Failed to load projects.', type: 'error' }) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchProjects() }, [fetchProjects])

  const openAdd  = () => { setEditing(null); setForm(EMPTY); setShowForm(true) }
  const openEdit = (p) => {
    setEditing(p)
    setForm({ ...p, tags: p.tags.join(', ') })
    setShowForm(true)
  }
  const closeForm = () => { setShowForm(false); setEditing(null); setForm(EMPTY) }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = {
        ...form,
        tags:  form.tags.split(',').map(t => t.trim()).filter(Boolean),
        order: Number(form.order) || 0,
      }
      if (editing) {
        await projectsAPI.update(editing._id, payload)
        setToast({ message: 'Project updated successfully.', type: 'success' })
      } else {
        await projectsAPI.create(payload)
        setToast({ message: 'Project added successfully.', type: 'success' })
      }
      closeForm()
      fetchProjects()
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Save failed.', type: 'error' })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await projectsAPI.delete(deleteId)
      setToast({ message: 'Project deleted.', type: 'success' })
      setProjects(prev => prev.filter(p => p._id !== deleteId))
    } catch {
      setToast({ message: 'Delete failed.', type: 'error' })
    } finally {
      setDeleting(false)
      setDeleteId(null)
    }
  }

  return (
    <AdminLayout>
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-white">Projects</h1>
            <p className="text-gray-400 text-sm">{projects.length} project{projects.length !== 1 && 's'}</p>
          </div>
          <button onClick={openAdd} className="btn-primary text-sm">
            <FaPlus size={13} /> Add Project
          </button>
        </div>

        {/* Table */}
        {loading ? (
          <div className="text-gray-500 text-sm text-center py-20">Loading…</div>
        ) : projects.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center text-gray-500">
            No projects yet. Click "Add Project" to get started.
          </div>
        ) : (
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-dark-border">
                    {['Title', 'Category', 'Tags', 'Featured', 'Order', 'Actions'].map(h => (
                      <th key={h} className="text-left px-5 py-4 text-gray-400 font-medium text-xs uppercase tracking-wider">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {projects.map((p, i) => (
                    <motion.tr
                      key={p._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-b border-dark-border/50 hover:bg-white/3 transition-colors"
                    >
                      <td className="px-5 py-4">
                        <div>
                          <p className="text-white font-medium">{p.title}</p>
                          <p className="text-gray-500 text-xs mt-0.5 truncate max-w-xs">{p.description}</p>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="tech-tag">{p.category}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-1">
                          {p.tags.slice(0, 3).map(t => (
                            <span key={t} className="text-xs px-2 py-0.5 bg-white/5 rounded text-gray-400">{t}</span>
                          ))}
                          {p.tags.length > 3 && <span className="text-xs text-gray-500">+{p.tags.length - 3}</span>}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-xs font-medium ${p.featured ? 'text-yellow-400' : 'text-gray-600'}`}>
                          {p.featured ? '★ Yes' : 'No'}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-gray-400">{p.order}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          {p.github && (
                            <a href={p.github} target="_blank" rel="noopener noreferrer"
                               className="text-gray-500 hover:text-white transition-colors">
                              <FaGithub size={15} />
                            </a>
                          )}
                          {p.live && (
                            <a href={p.live} target="_blank" rel="noopener noreferrer"
                               className="text-gray-500 hover:text-accent transition-colors">
                              <FaExternalLinkAlt size={13} />
                            </a>
                          )}
                          <button onClick={() => openEdit(p)}
                            className="p-1.5 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors">
                            <FaEdit size={14} />
                          </button>
                          <button onClick={() => setDeleteId(p._id)}
                            className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                            <FaTrash size={13} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Add / Edit modal */}
        <AnimatePresence>
          {showForm && (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm" onClick={closeForm} />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1,   y: 0 }}
                exit={{ opacity: 0, scale: 0.9,    y: 20 }}
                className="fixed z-[201] top-4 left-1/2 -translate-x-1/2 w-full max-w-2xl
                           glass-card rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white">
                      {editing ? 'Edit Project' : 'Add New Project'}
                    </h2>
                    <button onClick={closeForm} className="text-gray-400 hover:text-white p-1">
                      <FaTimes size={18} />
                    </button>
                  </div>
                  <form onSubmit={handleSave} className="space-y-4">
                    <FormRow label="Title *">
                      <input name="title" value={form.title} onChange={handleChange}
                        required placeholder="Project Name" className="form-input" />
                    </FormRow>
                    <FormRow label="Description *">
                      <textarea name="description" value={form.description} onChange={handleChange}
                        required rows={3} placeholder="Short description" className="form-input resize-none" />
                    </FormRow>
                    <FormRow label="Long Description">
                      <textarea name="longDescription" value={form.longDescription} onChange={handleChange}
                        rows={3} placeholder="Detailed description shown on expand" className="form-input resize-none" />
                    </FormRow>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormRow label="Category">
                        <select name="category" value={form.category} onChange={handleChange} className="form-input">
                          {['Web','ML','IoT','Mobile','Other'].map(c => <option key={c}>{c}</option>)}
                        </select>
                      </FormRow>
                      <FormRow label="Order">
                        <input name="order" type="number" value={form.order} onChange={handleChange}
                          min={0} className="form-input" />
                      </FormRow>
                    </div>
                    <FormRow label="Tags (comma-separated)">
                      <input name="tags" value={form.tags} onChange={handleChange}
                        placeholder="React, Node.js, MongoDB" className="form-input" />
                    </FormRow>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormRow label="GitHub URL">
                        <input name="github" value={form.github} onChange={handleChange}
                          placeholder="https://github.com/…" className="form-input" />
                      </FormRow>
                      <FormRow label="Live URL">
                        <input name="live" value={form.live} onChange={handleChange}
                          placeholder="https://…" className="form-input" />
                      </FormRow>
                    </div>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange}
                        className="w-4 h-4 accent-purple-500" />
                      <span className="text-gray-300 text-sm">Mark as Featured</span>
                    </label>
                    <div className="flex gap-3 pt-2">
                      <button type="button" onClick={closeForm}
                        className="flex-1 py-3 rounded-xl border border-dark-border text-gray-300
                                   hover:bg-white/5 transition-all duration-200 text-sm font-medium">
                        Cancel
                      </button>
                      <button type="submit" disabled={saving}
                        className="flex-1 py-3 rounded-xl bg-gradient-to-r from-primary to-accent
                                   text-white text-sm font-semibold disabled:opacity-50">
                        {saving ? 'Saving…' : editing ? 'Update Project' : 'Add Project'}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <ConfirmModal
          open={!!deleteId}
          title="Delete Project"
          message="This action is permanent and cannot be undone."
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
          loading={deleting}
        />

        <Toast
          message={toast?.message}
          type={toast?.type}
          onClose={() => setToast(null)}
        />
      </div>
    </AdminLayout>
  )
}

const FormRow = ({ label, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">{label}</label>
    {children}
  </div>
)

export default AdminProjects
