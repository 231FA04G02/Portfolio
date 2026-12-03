import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaPaperPlane, FaEnvelope, FaGithub, FaLinkedin,
  FaPhone, FaMapMarkerAlt, FaCheckCircle, FaTimesCircle,
} from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeading from '../components/SectionHeading'
import { contactAPI } from '../services/api'
import { isValidEmail } from '../utils/helpers'

/* ─── Contact info tiles ─────────────────────────────── */
const CONTACT_INFO = [
  {
    icon: FaEnvelope,
    label: 'Email',
    value: 'ayushsingh@email.com',
    href: 'mailto:ayushsingh@email.com',
    gradient: 'from-purple-500 to-indigo-600',
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    value: 'github.com/ayushsingh',
    href: 'https://github.com/ayushsingh',
    gradient: 'from-gray-600 to-gray-800',
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/ayushsingh',
    href: 'https://linkedin.com/in/ayushsingh',
    gradient: 'from-blue-500 to-blue-700',
  },
  {
    icon: FaMapMarkerAlt,
    label: 'Location',
    value: 'India',
    href: null,
    gradient: 'from-green-500 to-teal-600',
  },
]

/* ─── Form field component ───────────────────────────── */
const FormField = ({ label, error, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-medium text-gray-300">{label}</label>
    {children}
    <AnimatePresence>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="text-red-400 text-xs flex items-center gap-1"
        >
          <FaTimesCircle size={10} /> {error}
        </motion.p>
      )}
    </AnimatePresence>
  </div>
)

/* ─── Initial form state ─────────────────────────────── */
const INIT = { name: '', email: '', subject: '', message: '' }
const INIT_ERRORS = { name: '', email: '', subject: '', message: '' }

/* ─── Main component ─────────────────────────────────── */
const Contact = () => {
  const [form, setForm]       = useState(INIT)
  const [errors, setErrors]   = useState(INIT_ERRORS)
  const [status, setStatus]   = useState('idle') // idle | loading | success | error
  const [serverMsg, setServerMsg] = useState('')

  /* ── Validation ── */
  const validate = () => {
    const e = { ...INIT_ERRORS }
    if (!form.name.trim())                       e.name    = 'Full name is required.'
    if (!form.email.trim())                      e.email   = 'Email address is required.'
    else if (!isValidEmail(form.email))          e.email   = 'Enter a valid email address.'
    if (!form.subject.trim())                    e.subject = 'Subject is required.'
    if (!form.message.trim())                    e.message = 'Message cannot be empty.'
    else if (form.message.trim().length < 20)    e.message = 'Message must be at least 20 characters.'
    setErrors(e)
    return Object.values(e).every(v => v === '')
  }

  /* ── Handle input change ── */
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    // Clear field error on edit
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  /* ── Submit ── */
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('loading')
    try {
      await contactAPI.send(form)
      setStatus('success')
      setServerMsg('Your message was sent successfully! I\'ll get back to you soon.')
      setForm(INIT)
    } catch (err) {
      setStatus('error')
      setServerMsg(
        err.response?.data?.message ||
        'Something went wrong. Please try emailing me directly.'
      )
    }
  }

  const resetStatus = () => { setStatus('idle'); setServerMsg('') }

  return (
    <SectionWrapper id="contact">
      <SectionHeading
        title="Get In Touch"
        subtitle="Have a project in mind or want to collaborate? I'd love to hear from you."
      />

      <div className="grid lg:grid-cols-5 gap-10">

        {/* ── Left: info + social ── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 flex flex-col gap-6"
        >
          {/* Intro card */}
          <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 pointer-events-none" />
            <HiSparkles className="text-yellow-400 text-2xl mb-3" />
            <h3 className="text-white font-bold text-lg mb-2">Let&apos;s build something together</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              I&apos;m currently open to internship opportunities, freelance projects, and
              full-time roles. If you have an opportunity that aligns with my skills,
              feel free to reach out.
            </p>

            {/* Availability indicator */}
            <div className="flex items-center gap-2 mt-4 p-3 rounded-xl bg-green-500/10 border border-green-500/20">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-sm font-medium">Available for opportunities</span>
            </div>
          </div>

          {/* Contact tiles */}
          <div className="grid grid-cols-2 gap-3">
            {CONTACT_INFO.map(({ icon: Icon, label, value, href, gradient }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 + 0.2 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card rounded-2xl p-4 flex flex-col gap-3 group hover:border-primary/40 transition-all duration-200 block"
                  >
                    <ContactTileInner Icon={Icon} gradient={gradient} label={label} value={value} />
                  </a>
                ) : (
                  <div className="glass-card rounded-2xl p-4 flex flex-col gap-3">
                    <ContactTileInner Icon={Icon} gradient={gradient} label={label} value={value} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Response time note */}
          <p className="text-gray-500 text-xs text-center">
            ⚡ Typical response time: within 24 hours
          </p>
        </motion.div>

        {/* ── Right: form ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-3"
        >
          <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
            {/* Subtle gradient bg */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

            <h3 className="text-xl font-bold text-white mb-6">Send a Message</h3>

            {/* Success / Error feedback */}
            <AnimatePresence>
              {(status === 'success' || status === 'error') && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className={`mb-6 p-4 rounded-xl flex items-start gap-3 text-sm
                    ${status === 'success'
                      ? 'bg-green-500/15 border border-green-500/30 text-green-300'
                      : 'bg-red-500/15 border border-red-500/30 text-red-300'
                    }`}
                >
                  {status === 'success'
                    ? <FaCheckCircle className="mt-0.5 flex-shrink-0 text-green-400" size={16} />
                    : <FaTimesCircle className="mt-0.5 flex-shrink-0 text-red-400" size={16} />
                  }
                  <div className="flex-1">
                    <p>{serverMsg}</p>
                  </div>
                  <button
                    onClick={resetStatus}
                    className="text-gray-400 hover:text-white ml-2 flex-shrink-0"
                  >
                    ✕
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Row 1: name + email */}
              <div className="grid sm:grid-cols-2 gap-5">
                <FormField label="Full Name *" error={errors.name}>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Ayush Singh"
                    className={`form-input ${errors.name ? 'border-red-500/60 focus:border-red-500' : ''}`}
                  />
                </FormField>

                <FormField label="Email Address *" error={errors.email}>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`form-input ${errors.email ? 'border-red-500/60 focus:border-red-500' : ''}`}
                  />
                </FormField>
              </div>

              {/* Subject */}
              <FormField label="Subject *" error={errors.subject}>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project Collaboration / Job Opportunity / General"
                  className={`form-input ${errors.subject ? 'border-red-500/60 focus:border-red-500' : ''}`}
                />
              </FormField>

              {/* Message */}
              <FormField label="Message *" error={errors.message}>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Tell me about your project, role, or just say hi!"
                  className={`form-input resize-none ${errors.message ? 'border-red-500/60 focus:border-red-500' : ''}`}
                />
                <span className={`text-xs self-end -mt-1 ${
                  form.message.length > 500 ? 'text-red-400' : 'text-gray-600'
                }`}>
                  {form.message.length} / 500
                </span>
              </FormField>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={status === 'loading'}
                whileHover={status !== 'loading' ? { scale: 1.02 } : {}}
                whileTap={status !== 'loading' ? { scale: 0.98 } : {}}
                className={`w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-semibold text-white transition-all duration-300
                  ${status === 'loading'
                    ? 'bg-primary/50 cursor-not-allowed'
                    : 'bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/30'
                  }`}
              >
                {status === 'loading' ? (
                  <>
                    <Spinner />
                    Sending…
                  </>
                ) : (
                  <>
                    <FaPaperPlane size={15} />
                    Send Message
                  </>
                )}
              </motion.button>

              <p className="text-gray-600 text-xs text-center">
                Your data is never shared with third parties.
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

/* ── Helpers ── */
const ContactTileInner = ({ Icon, gradient, label, value }) => (
  <>
    <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center`}>
      <Icon className="text-white" size={15} />
    </div>
    <div>
      <p className="text-gray-500 text-xs">{label}</p>
      <p className="text-white text-xs font-medium break-all leading-tight mt-0.5">{value}</p>
    </div>
  </>
)

const Spinner = () => (
  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
  </svg>
)

export default Contact
