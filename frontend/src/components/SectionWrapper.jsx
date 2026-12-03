import { motion } from 'framer-motion'

/**
 * Wraps any section with:
 *  - correct id anchor
 *  - standard padding
 *  - fade-up entrance animation (triggered when in viewport)
 */
const SectionWrapper = ({ id, className = '', children }) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`py-20 px-4 sm:px-6 lg:px-8 ${className}`}
    >
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </motion.section>
  )
}

export default SectionWrapper
