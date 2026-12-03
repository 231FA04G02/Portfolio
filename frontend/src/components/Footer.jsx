import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart, FaArrowUp } from 'react-icons/fa'
import { scrollToSection } from '../utils/helpers'

const NAV_LINKS = [
  { label: 'Home',         id: 'home' },
  { label: 'About',        id: 'about' },
  { label: 'Skills',       id: 'skills' },
  { label: 'Projects',     id: 'projects' },
  { label: 'Education',    id: 'education' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact',      id: 'contact' },
]

const SOCIALS = [
  { icon: FaGithub,   href: 'https://github.com/ayushsingh',      label: 'GitHub',   hoverColor: 'hover:bg-gray-700' },
  { icon: FaLinkedin, href: 'https://linkedin.com/in/ayushsingh', label: 'LinkedIn', hoverColor: 'hover:bg-blue-600' },
  { icon: FaEnvelope, href: 'mailto:ayushsingh@email.com',         label: 'Email',    hoverColor: 'hover:bg-purple-600' },
]

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-dark-border bg-dark-nav overflow-hidden">
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      {/* Background orbs */}
      <div className="absolute bottom-0 left-1/4 w-64 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-32 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">

        {/* Main footer grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">

          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <button
              onClick={() => scrollToSection('home')}
              className="text-2xl font-black gradient-text mb-3 block"
            >
              &lt;Ayush /&gt;
            </button>
            <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-xs">
              A passionate Full Stack Developer and CSE student crafting modern,
              scalable web applications with the MERN stack.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {SOCIALS.map(({ icon: Icon, href, label, hoverColor }) => (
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
                              ${hoverColor} transition-all duration-200`}
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick nav */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {NAV_LINKS.map(({ label, id }) => (
                <li key={id}>
                  <button
                    onClick={() => scrollToSection(id)}
                    className="text-gray-400 text-sm hover:text-primary-light transition-colors duration-200
                               hover:translate-x-1 transform inline-block"
                  >
                    → {label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Contact
            </h4>
            <div className="space-y-3 text-sm">
              <ContactItem icon={FaEnvelope} text="ayushsingh@email.com" />
              <ContactItem icon={FaGithub}   text="github.com/ayushsingh" />
              <ContactItem icon={FaLinkedin} text="linkedin.com/in/ayushsingh" />
            </div>

            {/* Open to work badge */}
            <div className="mt-5 inline-flex items-center gap-2 px-3 py-2 rounded-xl
                            bg-green-500/10 border border-green-500/20">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-xs font-medium">Open to Opportunities</span>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-dark-border my-6" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-500 text-sm text-center"
          >
            © {year} Ayush Singh. Built with{' '}
            <FaHeart className="inline text-red-500 mx-0.5" size={12} />
            using React &amp; Tailwind CSS.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-600 text-xs font-mono"
          >
            MERN Stack · Full Stack Developer
          </motion.p>
        </div>
      </div>

      {/* Scroll to top button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.1, y: -3 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-xl
                   bg-gradient-to-br from-primary to-accent text-white
                   flex items-center justify-center shadow-lg shadow-primary/30
                   hover:shadow-primary/50 transition-shadow duration-300"
        aria-label="Scroll to top"
      >
        <FaArrowUp size={15} />
      </motion.button>
    </footer>
  )
}

const ContactItem = ({ icon: Icon, text }) => (
  <div className="flex items-center gap-2.5 text-gray-400">
    <Icon size={13} className="text-primary-light flex-shrink-0" />
    <span className="break-all">{text}</span>
  </div>
)

export default Footer
