/**
 * Scroll smoothly to a section by its ID.
 * @param {string} id - Element ID without '#'
 */
export const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

/**
 * Truncate text to a given length.
 * @param {string} text
 * @param {number} maxLen
 */
export const truncate = (text, maxLen = 120) => {
  if (!text) return ''
  return text.length > maxLen ? text.slice(0, maxLen) + '…' : text
}

/**
 * Format a date string to a readable format.
 * @param {string} dateStr
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Validate an email address.
 * @param {string} email
 */
export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}
