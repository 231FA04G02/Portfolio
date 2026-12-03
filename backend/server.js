const express    = require('express')
const cors       = require('cors')
const helmet     = require('helmet')
const morgan     = require('morgan')
const rateLimit  = require('express-rate-limit')
require('dotenv').config()

const connectDB      = require('./config/db')
const errorHandler   = require('./middleware/errorHandler')

// ── Route imports ─────────────────────────────────────
const authRoutes     = require('./routes/auth')
const projectRoutes  = require('./routes/projects')
const skillRoutes    = require('./routes/skills')
const contactRoutes  = require('./routes/contact')

// ── Connect DB ────────────────────────────────────────
connectDB()

const app = express()

// ── Security & utility middleware ─────────────────────
app.use(helmet())                          // secure HTTP headers
app.use(morgan(process.env.NODE_ENV === 'development' ? 'dev' : 'combined'))

// CORS
const allowedOrigins = [
  process.env.CLIENT_URL || 'http://localhost:5173',
  'http://localhost:5173',
  'http://localhost:3000',
]
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (Postman, curl, etc.)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true)
    } else {
      callback(new Error(`CORS blocked: ${origin}`))
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))

// Global rate limit: 100 requests per 15 min per IP
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, message: 'Too many requests — please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
}))

// Body parsers
app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: true, limit: '10kb' }))

// Trust proxy (needed for express-rate-limit behind nginx/Render)
app.set('trust proxy', 1)

// ── API routes ────────────────────────────────────────
app.use('/api/auth',     authRoutes)
app.use('/api/projects', projectRoutes)
app.use('/api/skills',   skillRoutes)
app.use('/api/contact',  contactRoutes)

// ── Health check ──────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Portfolio API is running.',
    env:     process.env.NODE_ENV,
    time:    new Date().toISOString(),
  })
})

// ── 404 for unknown API routes ────────────────────────
app.use('/api/*', (_req, res) => {
  res.status(404).json({ success: false, message: 'API route not found.' })
})

// ── Global error handler (must be last) ───────────────
app.use(errorHandler)

// ── Start server ──────────────────────────────────────
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT} in ${process.env.NODE_ENV} mode`)
  console.log(`   Health: http://localhost:${PORT}/api/health`)
})

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('💥 Unhandled rejection:', err.message)
  process.exit(1)
})

module.exports = app
