import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeading from '../components/SectionHeading'
import { projectsAPI } from '../services/api'

/* ─── Static fallback data (shown when API is unavailable) ── */
const FALLBACK_PROJECTS = [
  {
    _id: '1',
    title: 'Smart Irrigation System',
    description: 'An IoT-based smart irrigation system with real-time GPS tracking and weather API integration.',
    longDescription: 'Built using Arduino, Raspberry Pi, and a React dashboard. Integrates OpenWeather API for forecast-based decisions and stores sensor data in MongoDB.',
    image: null,
    tags: ['IoT', 'React', 'Node.js', 'MongoDB', 'Python', 'REST API'],
    github: 'https://github.com/ayushsingh/smart-irrigation',
    live: null, featured: true, category: 'IoT', gradient: 'from-green-500 to-teal-600', icon: '🌱',
  },
  {
    _id: '2',
    title: 'Stress Detection via Interviews',
    description: 'A machine learning project that detects stress levels in online interview candidates using audio features and Random Forest classification.',
    longDescription: 'Extracts MFCC, chroma, and mel-spectrogram features from audio recordings. Trained on RAVDESS dataset achieving 84% accuracy.',
    image: null,
    tags: ['Python', 'Machine Learning', 'scikit-learn', 'Flask', 'Audio Processing'],
    github: 'https://github.com/ayushsingh/stress-detection',
    live: null, featured: true, category: 'ML', gradient: 'from-purple-500 to-indigo-600', icon: '🧠',
  },
  {
    _id: '3',
    title: 'Where Is My Bus',
    description: 'A full-stack web application for real-time tracking of bus locations and routes.',
    longDescription: 'React frontend with Leaflet.js for maps, Node.js/Express backend, and MongoDB for route data.',
    image: null,
    tags: ['React', 'Node.js', 'MongoDB', 'Leaflet.js', 'Express', 'JWT'],
    github: 'https://github.com/ayushsingh/where-is-my-bus',
    live: 'https://whereismybus.vercel.app',
    featured: true, category: 'Web', gradient: 'from-blue-500 to-cyan-600', icon: '🚌',
  },
  {
    _id: '4',
    title: 'Diagnosis Center',
    description: 'A healthcare management web application for diagnosis centers.',
    longDescription: 'MERN stack with role-based access for doctors, lab technicians, and receptionists. PDF report generation and billing module.',
    image: null,
    tags: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS', 'JWT'],
    github: 'https://github.com/ayushsingh/diagnosis-center',
    live: null, featured: false, category: 'Web', gradient: 'from-red-500 to-rose-600', icon: '🏥',
  },
]

/* Assign display metadata by category */
const CATEGORY_STYLES = {
  IoT:    { gradient: 'from-green-500 to-teal-600',   icon: '🌱' },
  ML:     { gradient: 'from-purple-500 to-indigo-600', icon: '🧠' },
  Web:    { gradient: 'from-blue-500 to-cyan-600',    icon: '💻' },
  Mobile: { gradient: 'from-orange-500 to-red-600',   icon: '📱' },
  Other:  { gradient: 'from-gray-500 to-gray-700',    icon: '⚙️' },
}

const enrichProject = (p) => ({
  ...p,
  gradient: CATEGORY_STYLES[p.category]?.gradient || CATEGORY_STYLES.Other.gradient,
  icon:     CATEGORY_STYLES[p.category]?.icon     || CATEGORY_STYLES.Other.icon,
})

const FILTERS = ['All', 'Web', 'ML', 'IoT']

/* ─── Skeleton loader ────────────────────────────────── */
const ProjectSkeleton = () => (
  <div className="glass-card rounded-2xl overflow-hidden animate-pulse">
    <div className="h-48 bg-white/5" />
    <div className="p-6 space-y-3">
      <div className="h-5 bg-white/5 rounded w-3/4" />
      <div className="h-3 bg-white/5 rounded w-full" />
      <div className="h-3 bg-white/5 rounded w-5/6" />
      <div className="flex gap-2 pt-2">
        <div className="h-5 bg-white/5 rounded-full w-16" />
        <div className="h-5 bg-white/5 rounded-full w-20" />
      </div>
    </div>
  </div>
)

/* ─── Project Card ───────────────────────────────────── */
const ProjectCard = ({ project, index }) => {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="glass-card rounded-2xl overflow-hidden group flex flex-col"
    >
      {/* Banner */}
      <div className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`, backgroundSize: '30px 30px' }} />
        <span className="text-7xl filter drop-shadow-lg">{project.icon}</span>
        {project.featured && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full text-xs text-yellow-400 font-medium">
            <HiSparkles size={12} /> Featured
          </div>
        )}
        <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full text-xs text-white font-medium">
          {project.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:gradient-text transition-all duration-300">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-2">
          {expanded ? (project.longDescription || project.description) : project.description}
        </p>
        {project.longDescription && project.longDescription !== project.description && (
          <button onClick={() => setExpanded(e => !e)}
            className="text-primary-light text-xs font-medium mb-4 text-left hover:underline">
            {expanded ? '↑ Show less' : '↓ Read more'}
          </button>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {project.tags.map(tag => <span key={tag} className="tech-tag">{tag}</span>)}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          {project.github && (
            <motion.a href={project.github} target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl
                         border border-dark-border text-gray-300 hover:text-white
                         hover:bg-white/5 hover:border-primary/40 transition-all duration-200 text-sm font-medium">
              <FaGithub size={15} /> Code
            </motion.a>
          )}
          {project.live ? (
            <motion.a href={project.live} target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl
                         bg-gradient-to-r from-primary to-accent text-white
                         hover:shadow-lg hover:shadow-primary/30 transition-all duration-200 text-sm font-medium">
              <FaExternalLinkAlt size={13} /> Live Demo
            </motion.a>
          ) : (
            <div className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl
                            border border-dark-border text-gray-600 text-sm font-medium cursor-not-allowed">
              <FaCode size={13} /> In Progress
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}

/* ─── Main component ─────────────────────────────────── */
const Projects = () => {
  const [projects, setProjects] = useState([])
  const [loading, setLoading]   = useState(true)
  const [filter, setFilter]     = useState('All')

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await projectsAPI.getAll()
        const enriched = data.data.map(enrichProject)
        setProjects(enriched.length > 0 ? enriched : FALLBACK_PROJECTS)
      } catch {
        // Backend not available — use fallback data so the page never breaks
        setProjects(FALLBACK_PROJECTS)
      } finally {
        setLoading(false)
      }
    }
    fetchProjects()
  }, [])

  const displayed = filter === 'All' ? projects : projects.filter(p => p.category === filter)

  return (
    <SectionWrapper id="projects">
      <SectionHeading
        title="My Projects"
        subtitle="A selection of real-world applications I've designed and built from scratch."
      />

      {/* Filter tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {FILTERS.map(f => (
          <motion.button key={f} onClick={() => setFilter(f)}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200
              ${filter === f
                ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/30'
                : 'glass-card text-gray-400 hover:text-white hover:border-primary/40'
              }`}>
            {f}
          </motion.button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => <ProjectSkeleton key={i} />)}
        </div>
      ) : (
        <motion.div layout className="grid sm:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {displayed.map((project, i) => (
              <ProjectCard key={project._id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ delay: 0.4 }}
        className="text-center mt-12"
      >
        <p className="text-gray-400 mb-4">Want to see more of my work?</p>
        <motion.a href="https://github.com/ayushsingh" target="_blank" rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-primary inline-flex">
          <FaGithub size={16} /> View GitHub Profile
        </motion.a>
      </motion.div>
    </SectionWrapper>
  )
}

export default Projects
