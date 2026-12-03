const Contact = require('../models/Contact')
const { sendEmail, contactNotificationTemplate, contactAckTemplate } = require('../utils/sendEmail')

/**
 * POST /api/contact — public
 * Saves message, emails admin, sends ack to sender.
 */
const sendContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body

    // Capture IP for basic spam tracking
    const ipAddress = req.ip || req.headers['x-forwarded-for'] || ''

    const contact = await Contact.create({ name, email, subject, message, ipAddress })

    // Fire emails in parallel — don't block response if they fail
    Promise.all([
      sendEmail({
        to:      process.env.EMAIL_TO,
        subject: `[Portfolio] New message: ${subject}`,
        html:    contactNotificationTemplate({ name, email, subject, message }),
      }),
      sendEmail({
        to:      email,
        subject: 'Got your message! — Ayush Singh',
        html:    contactAckTemplate({ name }),
      }),
    ]).catch(err => console.error('⚠️  Email error (non-critical):', err.message))

    res.status(201).json({
      success: true,
      message: 'Message received! I\'ll get back to you within 24 hours.',
      data: { id: contact._id },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * GET /api/contact — admin only
 * Supports pagination: ?page=1&limit=10
 */
const getContacts = async (req, res, next) => {
  try {
    const page  = Math.max(1, parseInt(req.query.page)  || 1)
    const limit = Math.min(50, parseInt(req.query.limit) || 20)
    const skip  = (page - 1) * limit

    const [contacts, total] = await Promise.all([
      Contact.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      Contact.countDocuments(),
    ])

    res.status(200).json({
      success: true,
      data:    contacts,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * PATCH /api/contact/:id/read — admin only
 */
const markRead = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    )
    if (!contact) return res.status(404).json({ success: false, message: 'Message not found.' })
    res.status(200).json({ success: true, data: contact })
  } catch (err) {
    next(err)
  }
}

/**
 * DELETE /api/contact/:id — admin only
 */
const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id)
    if (!contact) return res.status(404).json({ success: false, message: 'Message not found.' })
    res.status(200).json({ success: true, message: 'Message deleted.' })
  } catch (err) {
    next(err)
  }
}

module.exports = { sendContact, getContacts, markRead, deleteContact }
