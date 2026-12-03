const jwt  = require('jsonwebtoken')
const User = require('../models/User')

/**
 * Protects routes — requires a valid JWT in the Authorization header.
 * Sets req.user = { id, email, role } on success.
 */
const protect = async (req, res, next) => {
  let token

  // Accept Bearer token from header
  const authHeader = req.headers.authorization
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1]
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized — no token provided.' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    // Attach user (without password) to request
    req.user = await User.findById(decoded.id).select('-password')
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User not found.' })
    }
    next()
  } catch (err) {
    const message = err.name === 'TokenExpiredError'
      ? 'Token expired — please log in again.'
      : 'Invalid token.'
    return res.status(401).json({ success: false, message })
  }
}

/**
 * Restricts routes to specific roles.
 * Usage: router.delete('/:id', protect, authorize('admin'), handler)
 */
const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: `Role '${req.user.role}' is not authorized for this route.`,
    })
  }
  next()
}

module.exports = { protect, authorize }
