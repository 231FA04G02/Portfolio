import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { FaTrash, FaEnvelope, FaEnvelopeOpen, FaReply } from 'react-icons/fa'
import AdminLayout from '../components/admin/AdminLayout'
import ConfirmModal from '../components/admin/ConfirmModal'
import Toast from '../components/admin/Toast'
import { contactAPI } from '../services/api'
import { formatDate } from '../utils/helpers'

const AdminMessages = () => {
  const [messages, setMessages]   = useState([])
  const [loading, setLoading]     = useState(true)
  const [selected, setSelected]   = useState(null)
  const [deleteId, setDeleteId]   = useState(null)
  const [deleting, setDeleting]   = useState(false)
  const [toast, setToast]         = useState(null)
  const [filter, setFilter]       = useState('all') // all | unread | read

  const fetchMessages = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await contactAPI.getAll()
      setMessages(data.data)
    } catch { setToast({ message: 'Failed to load messages.', type: 'error' }) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchMessages() }, [fetchMessages])

  const markRead = async (id) => {
    try {
      await contactAPI.markRead(id)
      setMessages(prev => prev.map(m => m._id === id ? { ...m, read: true } : m))
    } catch { /* non-critical */ }
  }

  const handleOpen = (msg) => {
    setSelected(msg)
    if (!msg.read) markRead(msg._id)
  }

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await contactAPI.delete(deleteId)
      setToast({ message: 'Message deleted.', type: 'success' })
      setMessages(prev => prev.filter(m => m._id !== deleteId))
      if (selected?._id === deleteId) setSelected(null)
    } catch { setToast({ message: 'Delete failed.', type: 'error' }) }
    finally { setDeleting(false); setDeleteId(null) }
  }

  const displayed = messages.filter(m => {
    if (filter === 'unread') return !m.read
    if (filter === 'read')   return m.read
    return true
  })

  const unreadCount = messages.filter(m => !m.read).length

  return (
    <AdminLayout>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-white">Messages</h1>
            <p className="text-gray-400 text-sm">
              {messages.length} total · {' '}
              <span className="text-yellow-400">{unreadCount} unread</span>
            </p>
          </div>
          <div className="flex gap-2">
            {['all', 'unread', 'read'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all
                  ${filter === f
                    ? 'bg-gradient-to-r from-primary to-accent text-white'
                    : 'glass-card text-gray-400 hover:text-white'
                  }`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-5 flex-1 min-h-0">
          {/* Message list */}
          <div className="flex flex-col gap-2 w-full lg:w-80 xl:w-96 flex-shrink-0 overflow-y-auto">
            {loading ? (
              <div className="text-gray-500 text-sm text-center py-20">Loading…</div>
            ) : displayed.length === 0 ? (
              <div className="glass-card rounded-2xl p-8 text-center text-gray-500 text-sm">
                No messages.
              </div>
            ) : displayed.map((msg, i) => (
              <motion.div
                key={msg._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => handleOpen(msg)}
                className={`glass-card rounded-xl p-4 cursor-pointer transition-all duration-200
                  hover:border-primary/40
                  ${selected?._id === msg._id ? 'border-primary/50 bg-primary/5' : ''}
                  ${!msg.read ? 'border-l-2 border-l-yellow-500' : ''}`}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    {msg.read
                      ? <FaEnvelopeOpen size={12} className="text-gray-500 flex-shrink-0" />
                      : <FaEnvelope size={12} className="text-yellow-400 flex-shrink-0" />
                    }
                    <span className={`text-sm truncate ${msg.read ? 'text-gray-300' : 'text-white font-semibold'}`}>
                      {msg.name}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 flex-shrink-0">
                    {formatDate(msg.createdAt)}
                  </span>
                </div>
                <p className="text-xs text-gray-400 truncate">{msg.subject}</p>
                <p className="text-xs text-gray-600 truncate mt-0.5">{msg.message}</p>
              </motion.div>
            ))}
          </div>

          {/* Message detail */}
          <div className="hidden lg:block flex-1 min-w-0">
            {selected ? (
              <div className="glass-card rounded-2xl p-6 h-full overflow-y-auto">
                {/* Top */}
                <div className="flex items-start justify-between gap-4 mb-5 pb-5 border-b border-dark-border">
                  <div>
                    <h2 className="text-lg font-bold text-white mb-1">{selected.subject}</h2>
                    <p className="text-gray-400 text-sm">
                      From: <span className="text-white">{selected.name}</span>
                      {' · '}
                      <a href={`mailto:${selected.email}`} className="text-primary-light hover:underline">
                        {selected.email}
                      </a>
                    </p>
                    <p className="text-gray-500 text-xs mt-1">{formatDate(selected.createdAt)}</p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <a href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium
                                 border border-dark-border text-gray-300 hover:text-white hover:bg-white/5
                                 transition-all">
                      <FaReply size={12} /> Reply
                    </a>
                    <button onClick={() => setDeleteId(selected._id)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium
                                 text-red-400 hover:bg-red-500/10 border border-red-500/20 transition-all">
                      <FaTrash size={12} /> Delete
                    </button>
                  </div>
                </div>

                {/* Body */}
                <div className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                  {selected.message}
                </div>
              </div>
            ) : (
              <div className="glass-card rounded-2xl h-full flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <FaEnvelope size={40} className="mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Select a message to read it</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <ConfirmModal open={!!deleteId} title="Delete Message"
          message="This contact message will be permanently deleted."
          loading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
        <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      </div>
    </AdminLayout>
  )
}

export default AdminMessages
