import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaEdit, FaTrash, FaTimes } from 'react-icons/fa'
import AdminLayout from '../components/admin/AdminLayout'
import ConfirmModal from '../components/admin/ConfirmModal'
import Toast from '../components/admin/Toast'
import { skillsAPI } from '../services/api'

const CATEGORIES = ['programming', 'frontend', 'backend', 'database', 'tools']
const EMPTY = { name: '', level: 50, category: 'frontend', color: '#7C3AED', order: 0 }

const AdminSkills = () => {
  const [skills, setSkills]   = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm]       = useState(EMPTY)
  const [saving, setSaving]   = useState(false)
  const [deleteId, setDeleteId] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [toast, setToast]     = useState(null)
  const [filterCat, setFilterCat] = useState('all')

  const fetchSkills = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await skillsAPI.getAll()
      setSkills(data.data)
    } catch { setToast({ message: 'Failed to load skills.', type: 'error' }) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchSkills() }, [fetchSkills])

  const openAdd  = () => { setEditing(null); setForm(EMPTY); setShowForm(true) }
  const openEdit = (s) => { setEditing(s); setForm(s); setShowForm(true) }
  const closeForm = () => { setShowForm(false); setEditing(null) }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: name === 'level' || name === 'order' ? Number(value) : value }))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editing) {
        await skillsAPI.update(editing._id, form)
        setToast({ message: 'Skill updated.', type: 'success' })
      } else {
        await skillsAPI.create(form)
        setToast({ message: 'Skill added.', type: 'success' })
      }
      closeForm()
      fetchSkills()
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Save failed.', type: 'error' })
    } finally { setSaving(false) }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await skillsAPI.delete(deleteId)
      setToast({ message: 'Skill deleted.', type: 'success' })
      setSkills(prev => prev.filter(s => s._id !== deleteId))
    } catch { setToast({ message: 'Delete failed.', type: 'error' }) }
    finally { setDeleting(false); setDeleteId(null) }
  }

  const displayed = filterCat === 'all' ? skills : skills.filter(s => s.category === filterCat)

  return (
    <AdminLayout>
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-white">Skills</h1>
            <p className="text-gray-400 text-sm">{skills.length} skill{skills.length !== 1 && 's'}</p>
          </div>
          <button onClick={openAdd} className="btn-primary text-sm">
            <FaPlus size={13} /> Add Skill
          </button>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['all', ...CATEGORIES].map(c => (
            <button key={c} onClick={() => setFilterCat(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all
                ${filterCat === c
                  ? 'bg-gradient-to-r from-primary to-accent text-white'
                  : 'glass-card text-gray-400 hover:text-white'
                }`}>
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="text-gray-500 text-sm text-center py-20">Loading…</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {displayed.map((skill, i) => (
              <motion.div key={skill._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="glass-card rounded-2xl p-4 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${skill.color}25` }}>
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: skill.color }} />
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">{skill.name}</p>
                      <p className="text-gray-500 text-xs capitalize">{skill.category}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openEdit(skill)}
                      className="p-1.5 text-blue-400 hover:bg-blue-500/10 rounded-lg">
                      <FaEdit size={12} />
                    </button>
                    <button onClick={() => setDeleteId(skill._id)}
                      className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg">
                      <FaTrash size={11} />
                    </button>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mb-1">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500">Level</span>
                    <span className="font-mono" style={{ color: skill.color }}>{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-dark-border overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${skill.level}%`, backgroundColor: skill.color }} />
                  </div>
                </div>
              </motion.div>
            ))}

            {displayed.length === 0 && (
              <div className="col-span-full text-gray-500 text-sm text-center py-12">
                No skills in this category.
              </div>
            )}
          </div>
        )}

        {/* Form modal */}
        <AnimatePresence>
          {showForm && (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm" onClick={closeForm} />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1,   y: 0 }}
                exit={{ opacity: 0, scale: 0.9,    y: 20 }}
                className="fixed z-[201] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                           w-full max-w-md glass-card rounded-2xl shadow-2xl"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-xl font-bold text-white">{editing ? 'Edit Skill' : 'Add Skill'}</h2>
                    <button onClick={closeForm} className="text-gray-400 hover:text-white p-1">
                      <FaTimes size={18} />
                    </button>
                  </div>
                  <form onSubmit={handleSave} className="space-y-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-gray-400 uppercase tracking-wider">Skill Name *</label>
                      <input name="name" value={form.name} onChange={handleChange}
                        required placeholder="React.js" className="form-input" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs text-gray-400 uppercase tracking-wider">Category *</label>
                        <select name="category" value={form.category} onChange={handleChange} className="form-input capitalize">
                          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs text-gray-400 uppercase tracking-wider">Color</label>
                        <div className="flex items-center gap-2 form-input px-3">
                          <input type="color" name="color" value={form.color} onChange={handleChange}
                            className="w-7 h-7 rounded cursor-pointer bg-transparent border-none" />
                          <span className="text-sm font-mono text-gray-300">{form.color}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between">
                        <label className="text-xs text-gray-400 uppercase tracking-wider">Proficiency Level</label>
                        <span className="text-primary-light font-mono text-sm">{form.level}%</span>
                      </div>
                      <input type="range" name="level" min={0} max={100} step={5} value={form.level}
                        onChange={handleChange} className="w-full accent-purple-500 cursor-pointer" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-gray-400 uppercase tracking-wider">Order</label>
                      <input name="order" type="number" value={form.order} onChange={handleChange}
                        min={0} className="form-input" />
                    </div>
                    <div className="flex gap-3 pt-1">
                      <button type="button" onClick={closeForm}
                        className="flex-1 py-3 rounded-xl border border-dark-border text-gray-300
                                   hover:bg-white/5 text-sm font-medium">
                        Cancel
                      </button>
                      <button type="submit" disabled={saving}
                        className="flex-1 py-3 rounded-xl bg-gradient-to-r from-primary to-accent
                                   text-white text-sm font-semibold disabled:opacity-50">
                        {saving ? 'Saving…' : editing ? 'Update' : 'Add Skill'}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <ConfirmModal open={!!deleteId} title="Delete Skill"
          message="This will permanently remove the skill." loading={deleting}
          onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
        <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      </div>
    </AdminLayout>
  )
}

export default AdminSkills
