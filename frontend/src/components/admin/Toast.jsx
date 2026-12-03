import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaCheckCircle, FaTimesCircle, FaTimes } from 'react-icons/fa'

/**
 * Usage: <Toast message="Done!" type="success" onClose={() => setToast(null)} />
 * type: 'success' | 'error'
 */
const Toast = ({ message, type = 'success', onClose, duration = 3500 }) => {
  useEffect(() => {
    if (!message) return
    const t = setTimeout(onClose, duration)
    return () => clearTimeout(t)
  }, [message, duration, onClose])

  const isSuccess = type === 'success'

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0,  scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[300]
            flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-sm font-medium
            ${isSuccess
              ? 'bg-green-500/20 border border-green-500/30 text-green-300'
              : 'bg-red-500/20 border border-red-500/30 text-red-300'
            }`}
        >
          {isSuccess
            ? <FaCheckCircle size={16} className="text-green-400 flex-shrink-0" />
            : <FaTimesCircle size={16} className="text-red-400 flex-shrink-0" />
          }
          <span>{message}</span>
          <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100">
            <FaTimes size={12} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Toast
