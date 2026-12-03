const router  = require('express').Router()
const { body } = require('express-validator')
const rateLimit = require('express-rate-limit')
const { sendContact, getContacts, markRead, deleteContact } = require('../controllers/contactController')
const { protect, authorize } = require('../middleware/auth')
const validate = require('../middleware/validate')

// Rate limit: 3 messages per 15 minutes from the same IP
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 3,
  message: { success: false, message: 'Too many messages sent. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
})

const contactRules = [
  body('name').notEmpty().withMessage('Name is required.').trim(),
  body('email').isEmail().withMessage('Enter a valid email.').normalizeEmail(),
  body('subject').notEmpty().withMessage('Subject is required.').trim(),
  body('message')
    .notEmpty().withMessage('Message cannot be empty.')
    .isLength({ min: 20, max: 2000 }).withMessage('Message must be 20–2000 characters.')
    .trim(),
]

// Public
router.post('/', contactLimiter, contactRules, validate, sendContact)

// Admin only
router.get(   '/',          protect, authorize('admin'), getContacts)
router.patch( '/:id/read',  protect, authorize('admin'), markRead)
router.delete('/:id',       protect, authorize('admin'), deleteContact)

module.exports = router
