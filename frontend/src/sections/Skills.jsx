import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  SiPython, SiJavascript, SiReact, SiNodedotjs, SiExpress,
  SiMongodb, SiMysql, SiHtml5, SiCss, SiTailwindcss,
  SiGit, SiGithub, SiDocker, SiCplusplus,
} from 'react-icons/si'
import { FaJava, FaDatabase } from 'react-icons/fa'
import { VscVscode } from 'react-icons/vsc'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeading from '../components/SectionHeading'
import { skillsAPI } from '../services/api'

/* ─── Icon map — matches the skill "name" from DB ───────── */
const ICON_MAP = {
  'Python':      { icon: SiPython },
  'Java':        { icon: FaJava },
  'C':           { icon: SiCplusplus, displayIcon: 'C' },
  'C++':         { icon: SiCplusplus },
  'HTML':        { icon: SiHtml5 },
  'CSS':         { icon: SiCss },
  'JavaScript':  { icon: SiJavascript },
  'React.js':    { icon: SiReact },
  'Tailwind CSS':{ icon: SiTailwindcss },
  'Node.js':     { icon: SiNodedotjs },
  'Express.js':  { icon: SiExpress },
  'REST APIs':   { icon: FaDatabase },
  'MongoDB':     { icon: SiMongodb },
  'MySQL':       { icon: SiMysql },
  'Git':         { icon: SiGit },
  'GitHub':      { icon: SiGithub },
  'VS Code':     { icon: VscVscode },
  'Docker':      { icon: SiDocker },
}

/* ─── Static fallback data ───────────────────────────── */
const FALLBACK_SKILLS = [
  { _id: 'f1',  name: 'Python',      level: 85, category: 'programming', color: '#3776AB' },
  { _id: 'f2',  name: 'Java',        level: 75, category: 'programming', color: '#ED8B00' },
  { _id: 'f3',  name: 'C++',         level: 72, category: 'programming', color: '#00599C' },
  { _id: 'f4',  name: 'HTML',        level: 92, category: 'frontend',    color: '#E34F26' },
  { _id: 'f5',  name: 'CSS',         level: 88, category: 'frontend',    color: '#1572B6' },
  { _id: 'f6',  name: 'JavaScript',  level: 85, category: 'frontend',    color: '#F7DF1E' },
  { _id: 'f7',  name: 'React.js',    level: 80, category: 'frontend',    color: '#61DAFB' },
  { _id: 'f8',  name: 'Tailwind CSS',level: 82, category: 'frontend',    color: '#06B6D4' },
  { _id: 'f9',  name: 'Node.js',     level: 78, category: 'backend',     color: '#339933' },
  { _id: 'f10', name: 'Express.js',  level: 75, category: 'backend',     color: '#FFFFFF' },
  { _id: 'f11', name: 'MongoDB',     level: 76, category: 'database',    color: '#47A248' },
  { _id: 'f12', name: 'MySQL',       level: 70, category: 'database',    color: '#4479A1' },
  { _id: 'f13', name: 'Git',         level: 82, category: 'tools',       color: '#F05032' },
  { _id: 'f14', name: 'GitHub',      level: 85, category: 'tools',       color: '#FFFFFF' },
  { _id: 'f15', name: 'Docker',      level: 55, category: 'tools',       color: '#2496ED' },
]

const FILTER_TABS = [
  { label: 'All',         key: 'all' },
  { label: 'Programming', key: 'programming' },
  { label: 'Frontend',    key: 'frontend' },
  { label: 'Backend',     key: 'backend' },
  { label: 'Database',    key: 'database' },
  { label: 'Tools',       key: 'tools' },
]

/* ─── Helpers ────────────────────────────────────────── */
const getLevelLabel = (l) => l >= 85 ? 'Expert' : l >= 70 ? 'Proficient' : l >= 55 ? 'Intermediate' : 'Learning'
const getLevelStyle = (l) =>
  l >= 85 ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
  l >= 70 ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
  l >= 55 ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
            'bg-gray-500/20 text-gray-400 border border-gray-500/30'

/* ─── Skeleton ───────────────────────────────────────── */
const SkillSkeleton = () => (
  <div className="glass-card p-5 rounded-2xl animate-pulse flex flex-col items-center gap-3">
    <div className="w-14 h-14 rounded-xl bg-white/5" />
    <div className="h-4 bg-white/5 rounded w-20" />
    <div className="h-1.5 bg-white/5 rounded w-full" />
  </div>
)

/* ─── Skill card ─────────────────────────────────────── */
const SkillCard = ({ skill, index }) => {
  const meta = ICON_MAP[skill.name] || {}
  const Icon = meta.icon

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="glass-card p-5 rounded-2xl group flex flex-col items-center gap-3 cursor-default"
    >
      <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-bold
                      group-hover:scale-110 transition-transform duration-300"
           style={{ backgroundColor: `${skill.color}18`, color: skill.color }}>
        {meta.displayIcon
          ? <span className="text-lg font-black">{meta.displayIcon}</span>
          : Icon
            ? <Icon size={28} />
            : <span className="text-lg font-black">{skill.name.slice(0, 2).toUpperCase()}</span>
        }
      </div>

      <p className="text-white font-semibold text-sm text-center">{skill.name}</p>

      <div className="w-full">
        <div className="flex justify-between mb-1">
          <span className="text-xs text-gray-500">Proficiency</span>
          <span className="text-xs font-mono" style={{ color: skill.color }}>{skill.level}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-dark-border overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.04 + 0.3, ease: 'easeOut' }}
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}99)` }}
          />
        </div>
      </div>

      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getLevelStyle(skill.level)}`}>
        {getLevelLabel(skill.level)}
      </span>
    </motion.div>
  )
}

/* ─── Main component ─────────────────────────────────── */
const Skills = () => {
  const [skills, setSkills]       = useState([])
  const [loading, setLoading]     = useState(true)
  const [activeFilter, setFilter] = useState('all')

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const { data } = await skillsAPI.getAll()
        setSkills(data.data.length > 0 ? data.data : FALLBACK_SKILLS)
      } catch {
        setSkills(FALLBACK_SKILLS)
      } finally {
        setLoading(false)
      }
    }
    fetchSkills()
  }, [])

  const displayed = activeFilter === 'all'
    ? skills
    : skills.filter(s => s.category === activeFilter)

  return (
    <SectionWrapper id="skills" className="bg-dark-card/30">
      <SectionHeading
        title="Technical Skills"
        subtitle="A collection of technologies and tools I work with, built through projects and continuous learning."
      />

      {/* Filter tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {FILTER_TABS.map(({ label, key }) => (
          <motion.button key={key} onClick={() => setFilter(key)}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
              ${activeFilter === key
                ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/30'
                : 'glass-card text-gray-400 hover:text-white hover:border-primary/40'
              }`}>
            {label}
          </motion.button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => <SkillSkeleton key={i} />)}
        </div>
      ) : (
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {displayed.map((skill, i) => (
            <SkillCard key={skill._id} skill={skill} index={i} />
          ))}
        </motion.div>
      )}

      {/* Summary strip */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 glass-card rounded-2xl p-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center"
        >
          {[
            { value: skills.length, label: 'Technologies' },
            { value: skills.filter(s => s.level >= 85).length, label: 'Expert Level' },
            { value: skills.filter(s => s.level >= 70).length, label: 'Proficient' },
            { value: 5, label: 'Categories' },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl font-black gradient-text">{value}+</p>
              <p className="text-gray-500 text-sm mt-1">{label}</p>
            </div>
          ))}
        </motion.div>
      )}
    </SectionWrapper>
  )
}

export default Skills
