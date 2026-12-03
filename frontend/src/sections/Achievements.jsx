import { motion } from 'framer-motion'
import {
  FaTrophy, FaCertificate, FaCode, FaMedal,
  FaLaptopCode, FaAward,
} from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeading from '../components/SectionHeading'

/* ─── Achievement data ───────────────────────────────── */
const ACHIEVEMENTS = [
  {
    id: 1,
    icon: FaTrophy,
    gradient: 'from-yellow-400 to-orange-500',
    shadowColor: 'shadow-yellow-500/20',
    category: 'Hackathon',
    title: 'College Hackathon Participant',
    org: 'Vignan University',
    year: '2024',
    description:
      'Participated in the annual university hackathon, building a full-stack solution within 24 hours. Reached the finals with the Smart Irrigation System project.',
  },
  {
    id: 2,
    icon: FaCertificate,
    gradient: 'from-blue-500 to-cyan-500',
    shadowColor: 'shadow-blue-500/20',
    category: 'Certification',
    title: 'Full Stack Web Development',
    org: 'Coursera / Meta',
    year: '2024',
    description:
      'Completed the Meta Full-Stack Developer Professional Certificate covering React, Node.js, databases, and REST API design.',
  },
  {
    id: 3,
    icon: FaCode,
    gradient: 'from-purple-500 to-indigo-600',
    shadowColor: 'shadow-purple-500/20',
    category: 'Competitive Coding',
    title: 'LeetCode Problem Solver',
    org: 'LeetCode',
    year: '2023 – Present',
    description:
      'Solved 200+ problems on LeetCode covering arrays, strings, trees, graphs, and dynamic programming. Consistent daily practice.',
  },
  {
    id: 4,
    icon: FaMedal,
    gradient: 'from-green-500 to-teal-500',
    shadowColor: 'shadow-green-500/20',
    category: 'Technical Competition',
    title: 'Technical Quiz Winner',
    org: 'Vignan University Tech Fest',
    year: '2024',
    description:
      'Won the inter-department technical quiz competition covering computer science fundamentals, algorithms, and current trends in technology.',
  },
  {
    id: 5,
    icon: FaLaptopCode,
    gradient: 'from-pink-500 to-rose-600',
    shadowColor: 'shadow-pink-500/20',
    category: 'Certification',
    title: 'Python for Data Science',
    org: 'IBM / edX',
    year: '2024',
    description:
      'Earned the IBM Data Science with Python certificate, covering NumPy, Pandas, Matplotlib, and scikit-learn for ML applications.',
  },
  {
    id: 6,
    icon: FaAward,
    gradient: 'from-amber-500 to-yellow-600',
    shadowColor: 'shadow-amber-500/20',
    category: 'Recognition',
    title: 'Best Project Award',
    org: 'CSE Department, Vignan University',
    year: '2024',
    description:
      'Recognized for the Stress Detection via Online Interviews project, presented at the department-level project expo and rated best in the ML category.',
  },
]

/* ─── Single achievement card ────────────────────────── */
const AchievementCard = ({ item, index }) => {
  const Icon = item.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={`glass-card rounded-2xl p-6 group hover:shadow-xl ${item.shadowColor} transition-all duration-300`}
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient}
                         flex items-center justify-center shadow-lg
                         group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="text-white" size={22} />
        </div>

        {/* Year badge */}
        <span className="text-xs font-mono text-gray-500 bg-white/5 px-2 py-1 rounded-lg">
          {item.year}
        </span>
      </div>

      {/* Category */}
      <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full mb-3
                        bg-gradient-to-r ${item.gradient} bg-opacity-20 text-white`}
        style={{ background: 'transparent', border: `1px solid` }}
      >
        <span className={`bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent font-semibold`}>
          {item.category}
        </span>
      </span>

      {/* Title */}
      <h3 className="text-white font-bold text-base mb-1 group-hover:gradient-text transition-all duration-300 leading-snug">
        {item.title}
      </h3>

      {/* Org */}
      <p className="text-gray-500 text-xs mb-3 font-medium">{item.org}</p>

      {/* Description */}
      <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
    </motion.div>
  )
}

/* ─── Main component ─────────────────────────────────── */
const Achievements = () => {
  return (
    <SectionWrapper id="achievements">
      <SectionHeading
        title="Achievements"
        subtitle="Recognition, certifications, and milestones from my journey in tech."
      />

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {ACHIEVEMENTS.map((item, i) => (
          <AchievementCard key={item.id} item={item} index={i} />
        ))}
      </div>

      {/* Bottom banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="glass-card rounded-2xl p-8 text-center relative overflow-hidden"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10 pointer-events-none" />

        <HiSparkles className="text-yellow-400 text-3xl mx-auto mb-3" />
        <h3 className="text-xl font-bold text-white mb-2">Always Growing</h3>
        <p className="text-gray-400 text-sm max-w-md mx-auto">
          Continuously learning new technologies, participating in competitions, and earning
          certifications to stay sharp and relevant in the ever-evolving tech landscape.
        </p>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-6 mt-8 pt-6 border-t border-dark-border">
          {[
            { value: '6+', label: 'Achievements' },
            { value: '3+', label: 'Certifications' },
            { value: '200+', label: 'Problems Solved' },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-2xl font-black gradient-text">{value}</p>
              <p className="text-gray-500 text-xs mt-1">{label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}

export default Achievements
