import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import {
  FaGithub, FaLinkedin, FaEnvelope,
  FaDownload, FaEye, FaPaperPlane,
  FaCode, FaServer, FaDatabase,
} from 'react-icons/fa'
import { scrollToSection } from '../utils/helpers'

/* ─── Social links ────────────────────────────────────── */
const SOCIALS = [
  {
    icon: FaGithub,
    href: 'https://github.com/ayushsingh',
    label: 'GitHub',
    color: 'hover:text-white',
  },
  {
    icon: FaLinkedin,
    href: 'https://linkedin.com/in/ayushsingh',
    label: 'LinkedIn',
    color: 'hover:text-blue-400',
  },
  {
    icon: FaEnvelope,
    href: 'mailto:ayushsingh@email.com',
    label: 'Email',
    color: 'hover:text-purple-400',
  },
]

/* ─── Floating tech icons (decorative) ───────────────── */
const TECH_ICONS = [
  { icon: FaCode,     label: 'Frontend', top: '15%', left: '8%',  delay: 0 },
  { icon: FaServer,   label: 'Backend',  top: '20%', right: '8%', delay: 0.4 },
  { icon: FaDatabase, label: 'Database', top: '65%', left: '5%',  delay: 0.8 },
]

/* ─── Stagger variants ────────────────────────────────── */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* ── Background orbs ── */}
      <div className="orb orb-purple w-96 h-96 top-10 -left-20"  />
      <div className="orb orb-blue  w-80 h-80 bottom-20 -right-16" />
      <div className="orb orb-purple w-64 h-64 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10" />

      {/* ── Grid texture overlay ── */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(124,58,237,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(124,58,237,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* ── Floating tech badges (desktop) ── */}
      {TECH_ICONS.map(({ icon: Icon, label, top, left, right, delay }) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: delay + 1, duration: 0.5 }}
          style={{ top, left, right }}
          className="absolute hidden lg:flex items-center gap-2 glass-card px-4 py-2 animate-float"
        >
          <Icon className="text-primary-light" size={16} />
          <span className="text-xs font-medium text-gray-300">{label}</span>
        </motion.div>
      ))}

      {/* ── Main content ── */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">

        {/* Left — text */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex-1 text-center lg:text-left"
        >
          {/* Badge */}
          <motion.div variants={item} className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-gray-300 font-medium">Available for opportunities</span>
          </motion.div>

          {/* Greeting */}
          <motion.p variants={item} className="text-gray-400 font-mono text-sm mb-2">
            Hi there, I&apos;m
          </motion.p>

          {/* Name */}
          <motion.h1 variants={item} className="text-5xl sm:text-6xl lg:text-7xl font-black mb-3 leading-tight">
            <span className="gradient-text text-shadow-glow">Ayush</span>
            <br />
            <span className="text-white">Singh</span>
          </motion.h1>

          {/* Animated typing subtitle */}
          <motion.div variants={item} className="text-xl sm:text-2xl font-semibold text-gray-300 mb-6 h-8">
            <TypeAnimation
              sequence={[
                'MERN Stack Developer',  2000,
                'Python Programmer',     2000,
                'Problem Solver',        2000,
                'Software Developer',    2000,
                'CSE Student',           2000,
              ]}
              wrapper="span"
              speed={50}
              deletionSpeed={70}
              repeat={Infinity}
              className="text-primary-light"
            />
          </motion.div>

          {/* Short intro */}
          <motion.p variants={item} className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
            A passionate Computer Science Engineering student at{' '}
            <span className="text-white font-medium">Vignan University</span> building
            full-stack web applications and solving real-world problems with clean,
            scalable code.
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={item} className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
            <a
              href="/resume.pdf"
              download
              className="btn-primary"
            >
              <FaDownload size={14} />
              Download Resume
            </a>

            <button
              onClick={() => scrollToSection('projects')}
              className="btn-outline"
            >
              <FaEye size={14} />
              View Projects
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="btn-outline"
            >
              <FaPaperPlane size={14} />
              Contact Me
            </button>
          </motion.div>

          {/* Social links */}
          <motion.div variants={item} className="flex items-center gap-4 justify-center lg:justify-start">
            <span className="text-xs text-gray-500 font-mono">FIND ME ON</span>
            <div className="w-8 h-px bg-dark-border" />
            {SOCIALS.map(({ icon: Icon, href, label, color }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.2, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className={`text-gray-500 ${color} transition-colors duration-200`}
              >
                <Icon size={22} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="flex-shrink-0"
        >
          <div className="relative">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-accent blur-2xl opacity-30 scale-110 animate-glow" />

            {/* Purple rotating border */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-primary/40"
            />

            {/* Avatar container */}
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden
                            border-4 border-dark-border bg-gradient-to-br from-dark-card to-dark">
              {/* Placeholder avatar — replace with actual photo */}
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-4xl font-black text-white mb-2">
                  AS
                </div>
                <span className="text-xs text-gray-500 font-mono">profile photo</span>
              </div>
            </div>

            {/* Floating stats badges */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute -right-4 top-10 glass-card px-3 py-2 rounded-xl text-center"
            >
              <p className="text-lg font-bold gradient-text">8.02</p>
              <p className="text-xs text-gray-400">CGPA</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 }}
              className="absolute -left-4 bottom-10 glass-card px-3 py-2 rounded-xl text-center"
            >
              <p className="text-lg font-bold gradient-text">4+</p>
              <p className="text-xs text-gray-400">Projects</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => scrollToSection('about')}
      >
        <span className="text-xs text-gray-500 font-mono">scroll down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-gray-600 flex justify-center pt-1"
        >
          <div className="w-1 h-2 bg-primary-light rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
