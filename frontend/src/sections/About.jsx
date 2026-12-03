import { motion } from 'framer-motion'
import {
  FaGraduationCap, FaCode, FaLightbulb, FaRocket,
  FaGithub, FaLinkedin, FaEnvelope,
} from 'react-icons/fa'
import { HiOutlineLocationMarker } from 'react-icons/hi'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeading from '../components/SectionHeading'

/* ─── Stats ───────────────────────────────────────────── */
const STATS = [
  { value: '8.02',  label: 'CGPA',          suffix: '' },
  { value: '4',     label: 'Projects Built', suffix: '+' },
  { value: '10',    label: 'Technologies',   suffix: '+' },
  { value: '2027',  label: 'Graduating',     suffix: '' },
]

/* ─── Info cards ─────────────────────────────────────── */
const INFO_CARDS = [
  {
    icon: FaGraduationCap,
    color: 'from-purple-500 to-purple-700',
    title: 'Education',
    text: 'B.Tech CSE at Vignan University (2023–2027). Currently in 3rd year with 8.02 CGPA.',
  },
  {
    icon: FaCode,
    color: 'from-blue-500 to-blue-700',
    title: 'Technical Expertise',
    text: 'Full stack development using MERN stack. Proficient in Python, Java, C/C++ and multiple frameworks.',
  },
  {
    icon: FaLightbulb,
    color: 'from-yellow-500 to-orange-600',
    title: 'Problem Solver',
    text: 'Passionate about data structures, algorithms, and building efficient solutions to complex real-world challenges.',
  },
  {
    icon: FaRocket,
    color: 'from-green-500 to-teal-600',
    title: 'Career Goal',
    text: 'Aspiring to join a growth-oriented company as a Full Stack Developer and contribute to impactful software products.',
  },
]

const SOCIALS = [
  { icon: FaGithub,   href: 'https://github.com/ayushsingh',      label: 'GitHub',   color: 'hover:bg-gray-700' },
  { icon: FaLinkedin, href: 'https://linkedin.com/in/ayushsingh', label: 'LinkedIn', color: 'hover:bg-blue-600' },
  { icon: FaEnvelope, href: 'mailto:ayushsingh@email.com',         label: 'Email',    color: 'hover:bg-purple-600' },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show:   (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
  }),
}

const About = () => {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        title="About Me"
        subtitle="Passionate about crafting elegant solutions and turning ideas into reality through code."
      />

      <div className="grid lg:grid-cols-2 gap-12 items-center">

        {/* ── Left column: profile card ── */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center lg:items-start"
        >
          {/* Profile image card */}
          <div className="relative mb-8">
            <div className="w-64 h-64 rounded-2xl overflow-hidden border-2 border-dark-border glass-card
                            flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
              <div className="flex flex-col items-center gap-3">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent
                                flex items-center justify-center text-3xl font-black text-white">
                  AS
                </div>
                <div className="text-center">
                  <p className="text-white font-bold text-lg">Ayush Singh</p>
                  <p className="text-gray-400 text-sm">Full Stack Developer</p>
                </div>
              </div>
            </div>

            {/* Decorative corner accents */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary rounded-tl-xl" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-accent rounded-tr-xl" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-accent rounded-bl-xl" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary rounded-br-xl" />
          </div>

          {/* Quick info */}
          <div className="glass-card p-5 rounded-2xl w-full max-w-sm space-y-3">
            <InfoRow icon="🎓" label="University" value="Vignan University" />
            <InfoRow icon="📚" label="Degree"     value="B.Tech CSE" />
            <InfoRow icon="📅" label="Batch"      value="2023 – 2027" />
            <InfoRow icon="⭐" label="CGPA"       value="8.02 / 10.0" />
            <InfoRow
              icon={<HiOutlineLocationMarker className="text-primary-light" />}
              label="Location"
              value="India"
            />
          </div>

          {/* Social links */}
          <div className="flex gap-3 mt-6">
            {SOCIALS.map(({ icon: Icon, href, label, color }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className={`w-10 h-10 rounded-xl bg-white/5 border border-dark-border
                            flex items-center justify-center text-gray-400 hover:text-white
                            ${color} transition-all duration-200`}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* ── Right column: description + stats + cards ── */}
        <div className="space-y-8">

          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              A developer who loves building things that matter
            </h3>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I&apos;m <span className="text-white font-medium">Ayush Singh</span>, a third-year
                Computer Science Engineering student at Vignan University with a strong passion for
                software development and problem-solving. I specialize in the{' '}
                <span className="text-primary-light font-medium">MERN stack</span> and love building
                full-stack web applications that solve real-world problems.
              </p>
              <p>
                My journey in tech started with C programming and evolved through Python, Java, and
                eventually web development. I believe in writing{' '}
                <span className="text-white font-medium">clean, readable, and maintainable code</span>{' '}
                backed by solid engineering fundamentals.
              </p>
              <p>
                When I&apos;m not coding, I participate in hackathons, contribute to open-source, and
                explore new technologies to stay current in this ever-evolving field.
              </p>
            </div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-4 gap-3"
          >
            {STATS.map(({ value, label, suffix }) => (
              <div key={label} className="glass-card p-3 rounded-xl text-center">
                <p className="text-xl font-black gradient-text">
                  {value}<span className="text-primary-light">{suffix}</span>
                </p>
                <p className="text-xs text-gray-500 mt-1 leading-tight">{label}</p>
              </div>
            ))}
          </motion.div>

          {/* Info cards grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {INFO_CARDS.map((card, i) => (
              <motion.div
                key={card.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="glass-card p-5 rounded-2xl group cursor-default"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color}
                                 flex items-center justify-center mb-3
                                 group-hover:scale-110 transition-transform duration-200`}>
                  <card.icon className="text-white" size={18} />
                </div>
                <h4 className="text-white font-semibold mb-2">{card.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{card.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

/* Small helper row for quick-info table */
const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-center gap-3">
    <span className="text-base">{icon}</span>
    <span className="text-gray-500 text-sm w-24 flex-shrink-0">{label}</span>
    <span className="text-white text-sm font-medium">{value}</span>
  </div>
)

export default About
