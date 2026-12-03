const router = require('express').Router()
const { body } = require('express-validator')
const { login, logout, getMe } = require('../controllers/authController')
const { protect }  = require('../middleware/auth')
const validate     = require('../middleware/validate')

// POST /api/auth/login
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Enter a valid email address.').normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required.'),
  ],
  validate,
  login
)

// POST /api/auth/logout
router.post('/logout', logout)

// GET  /api/auth/me  (protected)
router.get('/me', protect, getMe)

module.exports = router
