const nodemailer = require('nodemailer')

/**
 * Sends an email via Nodemailer (SMTP / Gmail).
 *
 * @param {Object} options
 * @param {string} options.to       - Recipient address
 * @param {string} options.subject  - Email subject
 * @param {string} options.html     - HTML body
 * @param {string} [options.text]   - Plain-text fallback
 */
const sendEmail = async ({ to, subject, html, text }) => {
  const transporter = nodemailer.createTransport({
    host:   process.env.EMAIL_HOST,
    port:   Number(process.env.EMAIL_PORT) || 587,
    secure: Number(process.env.EMAIL_PORT) === 465, // true for 465, false for others
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })

  const mailOptions = {
    from:    process.env.EMAIL_FROM,
    to,
    subject,
    html,
    text: text || html.replace(/<[^>]*>/g, ''), // strip tags for plain-text fallback
  }

  const info = await transporter.sendMail(mailOptions)
  console.log(`📧 Email sent: ${info.messageId}`)
  return info
}

/* ── Email templates ─────────────────────────────── */

/**
 * Template for the portfolio owner — notification of new contact message.
 */
const contactNotificationTemplate = ({ name, email, subject, message }) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background: #0F0F1A; color: #E5E7EB; margin: 0; padding: 20px; }
    .container { max-width: 600px; margin: 0 auto; background: #1A1A2E; border-radius: 12px; overflow: hidden; }
    .header { background: linear-gradient(135deg, #7C3AED, #3B82F6); padding: 24px; text-align: center; }
    .header h1 { color: #fff; margin: 0; font-size: 20px; }
    .body { padding: 28px; }
    .field { margin-bottom: 20px; }
    .label { font-size: 11px; text-transform: uppercase; color: #9CA3AF; letter-spacing: 1px; margin-bottom: 6px; }
    .value { background: #0F0F1A; border-radius: 8px; padding: 12px 16px; color: #F9FAFB; font-size: 15px; }
    .message-box { white-space: pre-wrap; line-height: 1.6; }
    .footer { padding: 16px 28px; border-top: 1px solid #2D2D4E; font-size: 12px; color: #6B7280; text-align: center; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>📬 New Portfolio Contact Message</h1>
    </div>
    <div class="body">
      <div class="field">
        <div class="label">From</div>
        <div class="value">${name} &lt;${email}&gt;</div>
      </div>
      <div class="field">
        <div class="label">Subject</div>
        <div class="value">${subject}</div>
      </div>
      <div class="field">
        <div class="label">Message</div>
        <div class="value message-box">${message}</div>
      </div>
    </div>
    <div class="footer">Reply directly to this email to respond to ${name}.</div>
  </div>
</body>
</html>
`

/**
 * Template for the sender — acknowledgement of their message.
 */
const contactAckTemplate = ({ name }) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background: #0F0F1A; color: #E5E7EB; margin: 0; padding: 20px; }
    .container { max-width: 600px; margin: 0 auto; background: #1A1A2E; border-radius: 12px; overflow: hidden; }
    .header { background: linear-gradient(135deg, #7C3AED, #3B82F6); padding: 32px; text-align: center; }
    .header h1 { color: #fff; margin: 0; font-size: 22px; }
    .body { padding: 28px; line-height: 1.7; color: #D1D5DB; }
    .footer { padding: 16px 28px; border-top: 1px solid #2D2D4E; font-size: 12px; color: #6B7280; text-align: center; }
    .sig { margin-top: 24px; font-weight: bold; color: #A78BFA; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Message Received ✅</h1>
    </div>
    <div class="body">
      <p>Hi <strong>${name}</strong>,</p>
      <p>Thank you for reaching out through my portfolio! I've received your message and will get back to you within <strong>24 hours</strong>.</p>
      <p>In the meantime, feel free to explore my work on GitHub or connect with me on LinkedIn.</p>
      <p class="sig">— Ayush Singh<br/><span style="font-weight:normal;color:#9CA3AF">Full Stack Developer | CSE Student</span></p>
    </div>
    <div class="footer">This is an automated acknowledgement. Please do not reply to this email.</div>
  </div>
</body>
</html>
`

module.exports = { sendEmail, contactNotificationTemplate, contactAckTemplate }
