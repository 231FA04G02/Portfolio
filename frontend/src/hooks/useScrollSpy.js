import { useState, useEffect } from 'react'

/**
 * Tracks which section is currently in the viewport.
 * @param {string[]} sectionIds - Array of section element IDs
 * @param {number} offset - Offset in px from top (default 80 for navbar height)
 */
const useScrollSpy = (sectionIds, offset = 80) => {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        if (el) {
          const top = el.getBoundingClientRect().top
          if (top <= offset + 10) {
            setActiveSection(sectionIds[i])
            return
          }
        }
      }
      setActiveSection(sectionIds[0] || '')
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // run once on mount
    return () => window.removeEventListener('scroll', handleScroll)
  }, [sectionIds, offset])

  return activeSection
}

export default useScrollSpy
