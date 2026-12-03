import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { MdLightMode, MdDarkMode } from 'react-icons/md'
import { useTheme } from '../context/ThemeContext'
import { scrollToSection } from '../utils/helpers'
import useScrollSpy from '../hooks/useScrollSpy'

const NAV_LINKS = [
  { label: 'Home',         id: 'home' },
  { label: 'About',        id: 'about' },
  { label: 'Skills',       id: 'skills' },
  { label: 'Projects',     id: 'projects' },
  { label: 'Education',    id: 'education' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact',      id: 'contact' },
]

const SECTION_IDS = NAV_LINKS.map(l => l.id)

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen]   = useState(false)
  const [scrolled, setScrolled]   = useState(false)
  const activeSection             = useScrollSpy(SECTION_IDS, 100)

  /* shrink navbar on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* close mobile menu on resize */
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleNav = (id) => {
    scrollToSection(id)
    setMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
          ${scrolled
            ? 'bg-dark-nav/95 backdrop-blur-md shadow-lg shadow-black/30 py-3'
            : 'bg-transparent py-5'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Logo */}
          <motion.button
            onClick={() => handleNav('home')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-xl font-black tracking-tight gradient-text focus:outline-none"
          >
            &lt;Ayush /&gt;
          </motion.button>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ label, id }) => (
              <li key={id}>
                <button
                  onClick={() => handleNav(id)}
                  className={`nav-link px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
                    ${activeSection === id
                      ? 'text-white bg-primary/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                  {label}
                  {activeSection === id && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.1, rotate: 20 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200"
              aria-label="Toggle theme"
            >
              {isDark ? <MdLightMode size={20} /> : <MdDarkMode size={20} />}
            </motion.button>

            {/* Mobile hamburger */}
            <motion.button
              onClick={() => setMenuOpen(o => !o)}
              whileTap={{ scale: 0.9 }}
              className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200"
              aria-label="Toggle menu"
            >
              {menuOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-dark-card border-l border-dark-border
                         flex flex-col pt-20 pb-8 px-6 md:hidden"
            >
              {/* Close button */}
              <button
                onClick={() => setMenuOpen(false)}
                className="absolute top-5 right-5 p-2 text-gray-400 hover:text-white"
              >
                <HiX size={24} />
              </button>

              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map(({ label, id }, i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <button
                      onClick={() => handleNav(id)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all duration-200
                        ${activeSection === id
                          ? 'bg-primary/20 text-white border border-primary/30'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                      {label}
                    </button>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto text-center text-xs text-gray-600">
                © {new Date().getFullYear()} Ayush Singh
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
