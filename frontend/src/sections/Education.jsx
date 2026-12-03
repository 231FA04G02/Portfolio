import { motion } from 'framer-motion'
import { FaGraduationCap, FaCalendarAlt, FaStar, FaMapMarkerAlt } from 'react-icons/fa'
import { HiAcademicCap } from 'react-icons/hi'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeading from '../components/SectionHeading'

/* ─── Timeline data ───────────────────────────────────── */
const TIMELINE = [
  {
    id: 1,
    type: 'university',
    icon: HiAcademicCap,
    iconColor: 'from-purple-500 to-indigo-600',
    degree: 'B.Tech — Computer Science Engineering',
    institution: 'Vignan University',
    location: 'Guntur, Andhra Pradesh',
    period: 'Aug 2023 – Aug 2027',
    status: 'In Progress',
    statusColor: 'bg-green-500/20 text-green-400 border-green-500/30',
    cgpa: '8.02 / 10.0',
    highlights: [
      'Core subjects: Data Structures, Algorithms, DBMS, OS, Computer Networks',
      'Specialization in full-stack web development',
      'Active participant in college hackathons and coding contests',
      'Member of the university tech club',
    ],
    courses: ['DSA', 'DBMS', 'OS', 'CN', 'Software Engineering', 'ML Fundamentals'],
  },
  {
    id: 2,
    type: 'school',
    icon: FaGraduationCap,
    iconColor: 'from-blue-500 to-cyan-600',
    degree: 'Higher Secondary (12th) — PCM',
    institution: 'UP State Board',
    location: 'Uttar Pradesh',
    period: '2021 – 2023',
    status: 'Completed',
    statusColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    cgpa: null,
    highlights: [
      'Physics, Chemistry, Mathematics stream',
      'Strong foundation in analytical thinking and problem-solving',
    ],
    courses: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'],
  },
]

/* ─── Relevant courses component ─────────────────────── */
const CourseTag = ({ label }) => (
  <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-primary/15 text-primary-light border border-primary/25">
    {label}
  </span>
)

/* ─── Single timeline item ────────────────────────────── */
const TimelineItem = ({ item, index, isLast }) => {
  const Icon = item.icon

  return (
    <div className="relative flex gap-6 md:gap-10">
      {/* Vertical line */}
      {!isLast && (
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.3 + 0.4 }}
          style={{ originY: 0 }}
          className="absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b from-primary/60 to-transparent z-0"
        />
      )}

      {/* Timeline node */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.2, type: 'spring', stiffness: 200 }}
        className="flex-shrink-0 z-10"
      >
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.iconColor}
                         flex items-center justify-center shadow-lg`}>
          <Icon className="text-white" size={22} />
        </div>
      </motion.div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.2 + 0.1 }}
        whileHover={{ x: 4, transition: { duration: 0.2 } }}
        className="flex-1 glass-card rounded-2xl p-6 mb-8 group"
      >
        {/* Header row */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="text-lg font-bold text-white group-hover:gradient-text transition-all duration-300 leading-tight">
              {item.degree}
            </h3>
            <div className="flex flex-wrap items-center gap-3 mt-1.5">
              <span className="text-primary-light font-semibold text-sm">{item.institution}</span>
              <span className="flex items-center gap-1 text-gray-500 text-xs">
                <FaMapMarkerAlt size={10} />
                {item.location}
              </span>
            </div>
          </div>

          {/* Status badge */}
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${item.statusColor} flex-shrink-0`}>
            {item.status}
          </span>
        </div>

        {/* Meta row */}
        <div className="flex flex-wrap gap-4 mb-4">
          <div className="flex items-center gap-1.5 text-gray-400 text-sm">
            <FaCalendarAlt size={12} className="text-primary-light" />
            {item.period}
          </div>
          {item.cgpa && (
            <div className="flex items-center gap-1.5 text-gray-400 text-sm">
              <FaStar size={12} className="text-yellow-400" />
              CGPA: <span className="text-white font-semibold ml-1">{item.cgpa}</span>
            </div>
          )}
        </div>

        {/* Highlights */}
        <ul className="space-y-2 mb-5">
          {item.highlights.map((h, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 + i * 0.08 + 0.3 }}
              className="flex items-start gap-2 text-gray-400 text-sm"
            >
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-light flex-shrink-0" />
              {h}
            </motion.li>
          ))}
        </ul>

        {/* Courses */}
        <div>
          <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider">Key Subjects</p>
          <div className="flex flex-wrap gap-2">
            {item.courses.map(c => <CourseTag key={c} label={c} />)}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

/* ─── CGPA visual meter ───────────────────────────────── */
const CgpaMeter = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.5 }}
    className="glass-card rounded-2xl p-8 text-center"
  >
    <p className="text-sm text-gray-400 mb-4 font-medium uppercase tracking-widest">Current Academic Performance</p>

    {/* Circular meter */}
    <div className="relative w-36 h-36 mx-auto mb-4">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="42" fill="none" stroke="#1A1A2E" strokeWidth="10" />
        <motion.circle
          cx="50" cy="50" r="42" fill="none"
          stroke="url(#cgpaGrad)" strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${2 * Math.PI * 42}`}
          initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
          whileInView={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - 0.802) }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.6 }}
        />
        <defs>
          <linearGradient id="cgpaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-black gradient-text">8.02</span>
        <span className="text-xs text-gray-500">/ 10.0</span>
      </div>
    </div>

    <p className="text-white font-semibold">B.Tech CSE — Vignan University</p>
    <p className="text-gray-500 text-sm mt-1">Expected Graduation: August 2027</p>
  </motion.div>
)

/* ─── Main component ─────────────────────────────────── */
const Education = () => {
  return (
    <SectionWrapper id="education" className="bg-dark-card/30">
      <SectionHeading
        title="Education"
        subtitle="My academic journey and the foundations that drive my technical thinking."
      />

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Timeline — takes 2/3 */}
        <div className="lg:col-span-2">
          {TIMELINE.map((item, i) => (
            <TimelineItem
              key={item.id}
              item={item}
              index={i}
              isLast={i === TIMELINE.length - 1}
            />
          ))}
        </div>

        {/* CGPA card — takes 1/3 */}
        <div className="flex flex-col gap-6">
          <CgpaMeter />

          {/* Quick facts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="glass-card rounded-2xl p-6 space-y-4"
          >
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Quick Facts</h4>
            {[
              { label: 'Current Year',  value: '3rd Year' },
              { label: 'Semester',      value: '5th Sem' },
              { label: 'Specialization',value: 'Full Stack' },
              { label: 'Goal',          value: 'SWE @ Top Tech' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center">
                <span className="text-gray-500 text-sm">{label}</span>
                <span className="text-white text-sm font-medium">{value}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default Education
