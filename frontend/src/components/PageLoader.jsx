import { motion } from 'framer-motion'

const PageLoader = () => (
  <div className="fixed inset-0 z-[999] bg-dark flex flex-col items-center justify-center gap-6">
    {/* Spinning ring */}
    <div className="relative w-16 h-16">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary border-r-accent"
      />
      <div className="absolute inset-2 rounded-full bg-dark-card flex items-center justify-center">
        <span className="text-primary-light font-black text-sm">AS</span>
      </div>
    </div>

    {/* Loading text */}
    <motion.p
      animate={{ opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className="text-gray-500 text-sm font-mono"
    >
      Loading portfolio…
    </motion.p>
  </div>
)

export default PageLoader
