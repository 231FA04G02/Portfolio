import { motion } from 'framer-motion'

/**
 * Reusable fade-in-up wrapper driven by whileInView.
 * Props:
 *  delay    – stagger offset in seconds (default 0)
 *  duration – animation duration (default 0.5)
 *  y        – start offset pixels (default 30)
 *  className – extra classes passed to the wrapper div
 */
const FadeIn = ({ children, delay = 0, duration = 0.5, y = 30, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration, delay, ease: 'easeOut' }}
    className={className}
  >
    {children}
  </motion.div>
)

export default FadeIn
