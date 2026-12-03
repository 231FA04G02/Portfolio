import { motion } from 'framer-motion'

const StatCard = ({ icon: Icon, label, value, gradient, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
    className="glass-card rounded-2xl p-5 flex items-center gap-4"
  >
    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0`}>
      <Icon className="text-white" size={22} />
    </div>
    <div>
      <p className="text-2xl font-black gradient-text">{value}</p>
      <p className="text-gray-400 text-sm">{label}</p>
    </div>
  </motion.div>
)

export default StatCard
