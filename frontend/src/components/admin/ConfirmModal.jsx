import { motion, AnimatePresence } from 'framer-motion'
import { FaExclamationTriangle } from 'react-icons/fa'

const ConfirmModal = ({ open, title, message, onConfirm, onCancel, loading = false }) => (
  <AnimatePresence>
    {open && (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm"
          onClick={onCancel}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1,   y: 0 }}
          exit={{ opacity: 0, scale: 0.9,    y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed z-[201] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     w-full max-w-sm glass-card rounded-2xl p-6 shadow-2xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-red-500/30
                            flex items-center justify-center flex-shrink-0">
              <FaExclamationTriangle className="text-red-400" size={18} />
            </div>
            <h3 className="text-white font-bold text-lg">{title}</h3>
          </div>
          <p className="text-gray-400 text-sm mb-6">{message}</p>
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 py-2.5 rounded-xl border border-dark-border text-gray-300
                         hover:bg-white/5 transition-all duration-200 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600
                         text-white text-sm font-semibold transition-all duration-200
                         disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Deleting…' : 'Delete'}
            </button>
          </div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
)

export default ConfirmModal
